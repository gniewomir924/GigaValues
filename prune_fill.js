#!/usr/bin/env node
/*
 * Keeps as many of the new stances (additions_new.json) as the 3-strongest-stances check allows. Run from the project root:
 *   node prune_fill.js            (needs additions_new.json next to it)
 * It first removes the new stances, measures the check "its 3 strongest stances as answers: its own ideology is in the first 3"
 * on what is left, and then finds by bisection how many of the new stances (sparse ideologies first, strongest first) can be put
 * back while the result stays at TARGET or above. data.js and ideology_scores.json are backed up first (*.backup-prune-<time>).
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const TARGET = parseFloat(process.env.TARGET || "0.91");     // tools/check_scoring.js needs 0.90; a little margin
const dataPath = path.join(process.cwd(), "data.js");
const scoresPath = path.join(process.cwd(), "ideology_scores.json");
const scoringPath = path.join(process.cwd(), "scoring.js");
for (const f of [dataPath, scoresPath, scoringPath]) if (!fs.existsSync(f)) { console.error("Not found: " + f + " (run from the project root)"); process.exit(1); }
const additions = JSON.parse(fs.readFileSync(path.join(__dirname, "additions_new.json"), "utf8"));
function findDeclaration(source, name) {
  const match = new RegExp("\\bconst\\s+" + name + "\\s*=").exec(source);
  if (!match) throw new Error('Could not find "const ' + name + ' =" in data.js');
  const exprStart = source.indexOf("=", match.index) + 1;
  let quote = null, escaped = false, lineComment = false, blockComment = false, depth = 0, end = -1;
  for (let i = exprStart; i < source.length; i++) {
    const c = source[i], n = source[i + 1];
    if (lineComment) { if (c === "\n") lineComment = false; continue; }
    if (blockComment) { if (c === "*" && n === "/") { blockComment = false; i++; } continue; }
    if (quote) { if (escaped) escaped = false; else if (c === "\\") escaped = true; else if (c === quote) quote = null; continue; }
    if (c === "/" && n === "/") { lineComment = true; i++; continue; }
    if (c === "/" && n === "*") { blockComment = true; i++; continue; }
    if (c === "'" || c === '"' || c === "`") { quote = c; continue; }
    if (c === "{" || c === "[" || c === "(") depth++;
    else if (c === "}" || c === "]" || c === ")") depth--;
    else if (c === ";" && depth === 0) { end = i + 1; break; }
  }
  if (end < 0) throw new Error('Could not find the end of "' + name + '"');
  return { start: match.index, end, value: vm.runInNewContext("(" + source.slice(exprStart, end - 1).trim() + ")") };
}

const parse = s => String(s || "").split("|").filter(Boolean);
const valueOf = p => p.slice(0, p.lastIndexOf(":"));
const scoringSource = fs.readFileSync(scoringPath, "utf8");
const baseSource = fs.readFileSync(dataPath, "utf8");
const current = findDeclaration(baseSource, "ideologyScores");
const scores = current.value;

// the candidate stances: the new ones that are in the data right now, exactly as added
const candidates = [];
const without = {};
for (const label of Object.keys(scores)) {
  const adds = new Set(parse(additions[label] || ""));
  const have = parse(scores[label]);
  without[label] = have.filter(p => !adds.has(p));
  have.filter(p => adds.has(p)).forEach(p => candidates.push({ label, p, size: without[label].length, strength: Math.abs(parseFloat(p.slice(p.lastIndexOf(":") + 1))) }));
}
candidates.sort((a, b) => a.size - b.size || b.strength - a.strength);
console.log("New stances in the data: " + candidates.length);

function build(k) {
  const map = {};
  Object.keys(without).forEach(l => { map[l] = without[l].slice(); });
  candidates.slice(0, k).forEach(c => map[c.label].push(c.p));
  const out = {};
  Object.keys(map).forEach(l => { out[l] = map[l].join("|"); });
  return out;
}
function top3(map) {
  const text = baseSource.slice(0, current.start) + "const ideologyScores = " + JSON.stringify(map) + ";" + baseSource.slice(current.end);
  const ctx = { localStorage: { getItem() { return null; }, setItem() {} }, console: { log() {}, warn() {}, error() {} }, atob: t => Buffer.from(t, "base64").toString("binary") };
  vm.createContext(ctx);
  vm.runInContext(text.replace(/^const /gm, "var "), ctx);
  vm.runInContext(scoringSource.replace(/^const /gm, "var "), ctx);
  const HV = ctx.HV, categoryOf = HV.categoryOf, labels = [];
  Object.keys(ctx.labelMapping).forEach(key => { if (!labels.includes(ctx.labelMapping[key])) labels.push(ctx.labelMapping[key]); });
  let hit = 0, n = 0;
  for (const label of labels) {
    const st = {};
    parse(map[label]).forEach(p => { const v = valueOf(p), x = parseFloat(p.slice(p.lastIndexOf(":") + 1)); if (v in categoryOf && x >= -1 && x <= 1 && x !== 0) st[v] = x; });
    const entries = Object.keys(st).sort((a, b) => Math.abs(st[b]) - Math.abs(st[a]) || (a < b ? -1 : 1)).slice(0, 3);
    if (!entries.length) continue;
    const answers = {};
    entries.forEach(v => { (answers[categoryOf[v]] = answers[categoryOf[v]] || []).push({ value: v, agree: st[v] }); });
    const pos = HV.rankIdeologies(answers).findIndex(it => it.label === label);
    n++; if (pos < 3) hit++;
  }
  return hit / n;
}

const base = top3(build(0));
console.log("Without any new stance: " + (100 * base).toFixed(1) + "%");
if (base < TARGET) {
  console.log("The check is already below " + (100 * TARGET) + "% without the new stances: the cause is elsewhere (other tools' stances). No stances were changed.");
  process.exit(0);
}
let lo = 0, hi = candidates.length;
while (lo < hi) {
  const mid = Math.ceil((lo + hi) / 2);
  if (top3(build(mid)) >= TARGET) lo = mid; else hi = mid - 1;
}
const final = build(lo);
console.log("Keeping " + lo + " of " + candidates.length + " new stances: check " + (100 * top3(final)).toFixed(1) + "%");

let source = baseSource.slice(0, current.start) + "const ideologyScores = " + JSON.stringify(final, null, 4) + ";" + baseSource.slice(current.end);
const json = JSON.parse(fs.readFileSync(scoresPath, "utf8"));
for (const l of Object.keys(final)) if (json[l]) json[l].s = final[l];
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
fs.copyFileSync(dataPath, dataPath + ".backup-prune-" + stamp);
fs.copyFileSync(scoresPath, scoresPath + ".backup-prune-" + stamp);
fs.writeFileSync(dataPath, source, "utf8");
fs.writeFileSync(scoresPath, JSON.stringify(json, null, 2) + "\n", "utf8");
