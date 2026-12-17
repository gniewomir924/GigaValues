#!/usr/bin/env node
/*
 * Repairs the data so that tools/check_scoring.js passes. Run from the project root:  node tools/fix_checks.js
 *   1. Removes stances with a score of 0 (they carry no information and the check rejects them).
 *   2. Gives every value that no ideology holds (the quiz could end on it) a few stances, for the values listed in
 *      EXTRA below; any other value that is still held by nobody is listed so that you can add stances for it.
 *   3. Copies the stances of data.js into ideology_scores.json so that both files agree.
 * data.js and ideology_scores.json are backed up first (*.backup-fixchecks-<time>). Safe to re-run.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dataPath = path.join(process.cwd(), "data.js");
const scoresPath = path.join(process.cwd(), "ideology_scores.json");
for (const f of [dataPath, scoresPath]) if (!fs.existsSync(f)) { console.error("Not found: " + f + " (run from the project root)"); process.exit(1); }

// stances to give to values that no ideology holds: value -> { ideology: stance }
const EXTRA = {
  negotiated_transition: {
    "Social Democracy": 0.8, "Third Way": 0.8, "Social Liberalism": 0.8, "Nordic Model": 0.8, "Classical Liberalism": 0.7,
    "Christian Democracy": 0.7, "Left-Social Democracy": 0.7, "Liberal Socialism": 0.7, "Whiggism": 0.7,
    "Marxism-Leninism": -0.7, "Trotskyism": -0.7, "Insurrectionary Anarchism": -0.7, "Stalinism": -0.7
  }
};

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
const fmt = v => (Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2))));
let source = fs.readFileSync(dataPath, "utf8");
const jsonScores = JSON.parse(fs.readFileSync(scoresPath, "utf8"));
const scores = findDeclaration(source, "ideologyScores").value;
const registry = findDeclaration(source, "resultsMapping").value;

let zeros = 0, added = 0;
for (const name of Object.keys(scores)) {
  const kept = parse(scores[name]).filter(p => { const x = parseFloat(p.slice(p.lastIndexOf(":") + 1)); if (x === 0 || Number.isNaN(x)) { zeros++; return false; } return true; });
  scores[name] = kept.join("|");
}
for (const [value, table] of Object.entries(EXTRA)) {
  const held = Object.values(scores).some(s => parse(s).some(p => p.startsWith(value + ":")));
  if (held) continue;
  for (const [name, stance] of Object.entries(table)) {
    if (!(name in scores)) { console.log("Skipped (no such ideology): " + name); continue; }
    scores[name] = parse(scores[name]).filter(p => !p.startsWith(value + ":")).concat(value + ":" + fmt(stance)).join("|");
    added++;
  }
}
const all = [].concat(...Object.values(registry).map(v => Object.keys(v)));
const unheld = all.filter(v => !Object.values(scores).some(s => parse(s).some(p => p.startsWith(v + ":"))));

const d = findDeclaration(source, "ideologyScores");
source = source.slice(0, d.start) + "const ideologyScores = " + JSON.stringify(scores, null, 4) + ";" + source.slice(d.end);
for (const name of Object.keys(scores)) { if (jsonScores[name]) jsonScores[name].s = scores[name]; else jsonScores[name] = { d: "", s: scores[name] }; }
try { vm.runInNewContext(source.replace(/^const /gm, "var ")); } catch (e) { console.error("STOPPED: data.js would not run: " + e.message); process.exit(1); }

const stamp = new Date().toISOString().replace(/[:.]/g, "-");
fs.copyFileSync(dataPath, dataPath + ".backup-fixchecks-" + stamp);
fs.copyFileSync(scoresPath, scoresPath + ".backup-fixchecks-" + stamp);
fs.writeFileSync(dataPath, source, "utf8");
fs.writeFileSync(scoresPath, JSON.stringify(jsonScores, null, 2) + "\n", "utf8");
console.log("Removed " + zeros + " zero stances, added " + added + " stances for values nobody held.");
if (unheld.length) console.log("Still held by no ideology (add stances for them): " + unheld.join(", "));
