// Fixes two failures of tools/check_scoring.js:
//  1. "every stance is a known value with a score from -1 to +1, not 0": removes the stances written as 0 (a 0 means "no stance")
//  2. "every value the quiz can end on is held by an ideology": gives Negotiated Transition to the ideologies that fit it
// and copies the result into ideology_scores.json (keeping its indentation and its "d" fields).
// Run from the repo root:  node tools/fix_check_failures.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const VALUE = 'negotiated_transition';
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const q = s => JSON.stringify(s);
// chosen stances (positive: settle power change by pacts and bargaining; negative: refuse to bargain with the incumbents)
const CHOSEN = {
    'Social Democracy': .7, 'Christian Democracy': .7, 'Nordic Model': .7, 'Eurocommunism': .7, 'Third Way': .6, 'Democratic Socialism': .6,
    'Social Liberalism': .6, 'Liberal Atlanticism': .5, 'Radicalism': .5, 'Labour Atlanticism': .5, 'Fabian Socialism': .5, 'Gandhian Socialism': .5, 'Reform Gaullism': .5,
    'Insurrectionary Anarchism': -.7, 'Bordigism': -.6, 'Italian Left Communism': -.6, 'Sorelianism': -.6, 'Unconditional Accelerationism': -.6,
    'Guevarism': -.6, 'Luxemburgism': -.5, 'Anarcho-Communism': -.5, 'Mao Zedong Thought': -.5, 'Marxism-Leninism': -.4
};

const dataPath = path.join(root, 'data.js');
let src = fs.readFileSync(dataPath, 'utf8');
const s0 = src.indexOf('const ideologyScores = {');
const s1 = src.indexOf('\n};', s0);
if (s0 < 0) throw new Error('cannot find ideologyScores');
let block = src.slice(s0, s1);
const ctx = { localStorage: { getItem() { return null; }, setItem() {} }, console };
vm.createContext(ctx);
vm.runInContext(src.replace(/^const /gm, 'var '), ctx);
if (!Object.keys(ctx.resultsMapping).some(c => VALUE in ctx.resultsMapping[c])) throw new Error('this data.js has no value called ' + VALUE);
const lead0 = (block.match(/:0\./g) || []).length > (block.match(/:-?\.\d/g) || []).length;
const fmt = x => (x < 0 ? '-' : '') + (lead0 ? String(Math.abs(x)) : String(Math.abs(x)).replace(/^0\./, '.'));
const parse = text => (text || '').split('|').filter(Boolean).map(p => { const i = p.lastIndexOf(':'); return [p.slice(0, i), Number(p.slice(i + 1))]; });

// 1. zeros out, 2. the new stances in
let zeros = 0, zeroLabels = 0, added = 0, derivedPlus = 0, derivedMinus = 0;
const changed = new Set();
block = block.replace(/^(    "[^"\n]+": ")([^"\n]*)(")/gm, (all, a, text, c) => {
    const label = JSON.parse(a.replace(/: "$/, ''));
    const parts = text.split('|');
    const keep = [];
    let n = 0;
    parts.forEach(p => {
        const at = p.lastIndexOf(':');
        if (at > 0 && Number(p.slice(at + 1)) === 0 && p.slice(at + 1).trim() !== '') n++; else keep.push(p);
    });
    if (n) { zeros += n; zeroLabels++; changed.add(label); }
    const st = Object.fromEntries(parse(keep.join('|')));
    if (!(VALUE in st)) {
        let score = CHOSEN[label];
        if (score === undefined) {
            if (st.electoralism >= .6 && st.reformism >= .5) { score = .4; derivedPlus++; }
            else if (st.revolutionism >= .8 && st.insurrectionism >= .6) { score = -.4; derivedMinus++; }
        }
        if (score !== undefined) { keep.push(VALUE + ':' + fmt(score)); added++; changed.add(label); }
    }
    return a + keep.join('|') + c;
});
Object.keys(CHOSEN).forEach(l => { if (!ctx.ideologyScores[l]) console.log('  (no ideology called ' + l + ', skipped)'); });
src = src.slice(0, s0) + block + src.slice(s1);
fs.writeFileSync(dataPath, src);
console.log('data.js updated: ' + zeros + ' zero stances removed from ' + zeroLabels + ' ideologies; ' + VALUE + ' given to ' + added + ' ideologies (' + (added - derivedPlus - derivedMinus) + ' chosen, ' + derivedPlus + ' and ' + derivedMinus + ' worked out from their other stances)');

// 3. ideology_scores.json
const after = { localStorage: { getItem() { return null; }, setItem() {} }, console };
vm.createContext(after);
vm.runInContext(src.replace(/^const /gm, 'var '), after);
const jsonPath = path.join(root, 'ideology_scores.json');
const raw = fs.readFileSync(jsonPath, 'utf8');
const im = raw.match(/^\{\r?\n( +)"/);
const copy = JSON.parse(raw);
let synced = 0;
Object.keys(after.ideologyScores).forEach(label => {
    if (copy[label] && copy[label].s !== after.ideologyScores[label]) { copy[label].s = after.ideologyScores[label]; synced++; }
});
fs.writeFileSync(jsonPath, JSON.stringify(copy, null, im ? im[1].length : 0) + (raw.endsWith('\n') ? '\n' : ''));
console.log('ideology_scores.json updated: ' + synced + ' ideologies');
