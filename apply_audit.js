// Run from the repo root: node apply_audit.js   (safe to re-run)
// Applies the stance corrections found by the audit review (8 stances in 5 ideologies) to data.js and ideology_scores.json.
const fs = require("fs");
const CORRECTIONS = {
 "Clerical Monarchism": {
  "semi_constitutional": -0.3
 },
 "Classical Kemalism": {
  "individualism": 0.1,
  "pluralism": 0.1
 },
 "Agorist Minarchism": {
  "laissez_faire": 0.9,
  "Voluntaryism": 0.9
 },
 "Anarcho-Syndicalism": {
  "individualism": 0.1
 },
 "Neo-Bolshevism": {
  "totalism": 0.9,
  "hypercentralism": 0.9
 }
};
let d = fs.readFileSync("data.js", "utf8");
const stamp = Date.now();
fs.copyFileSync("data.js", "data.js.backup-audit-" + stamp);
let j = null;
try { j = JSON.parse(fs.readFileSync("ideology_scores.json", "utf8")); fs.copyFileSync("ideology_scores.json", "ideology_scores.json.backup-audit-" + stamp); } catch (e) {}
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
let changed = 0;
for (const [label, fixes] of Object.entries(CORRECTIONS)) {
  const re = new RegExp('(\\n\\s*"' + esc(label) + '": ")((?:[A-Za-z0-9_]+:-?[0-9.]+\\|?)+)(")');
  const m = d.match(re);
  if (!m) { console.log("Skipped (not found): " + label); continue; }
  let parts = m[2].split("|").filter(Boolean);
  for (const [value, score] of Object.entries(fixes)) {
    const i = parts.findIndex(p => p.slice(0, p.lastIndexOf(":")) === value);
    if (i < 0) { console.log("Skipped (no such stance): " + label + " / " + value); continue; }
    if (score === null) parts.splice(i, 1); else parts[i] = value + ":" + score;
    changed++;
  }
  const joined = parts.join("|");
  d = d.replace(re, (a, b, c, e) => b + joined + e);
  if (j && j[label]) j[label].s = joined;
}
fs.writeFileSync("data.js", d);
if (j) fs.writeFileSync("ideology_scores.json", JSON.stringify(j, null, 2) + "\n");
console.log("Corrected " + changed + " stances.");
