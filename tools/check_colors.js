#!/usr/bin/env node
/* Ideology colours:  node tools/check_colors.js
   Fails when an ideology has no colour, an invalid colour string (for example stance text glued onto it, like "#4B92DB|abortionism:0.75",
   which browsers ignore so the bubble loses its colour), or a colour too dark to read on the dark page. Identical colours are only reported. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { console, localStorage: { getItem() { return null }, setItem() {} }, atob: t => t };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const PAGE = [0x18, 0x18, 0x1b], MIN_CONTRAST = 2.0;
const lum = ([r, g, b]) => { const f = x => (x /= 255) <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const contrast = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
const HEX = /^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/;
const names = Object.keys(ctx.ideologyScores), bad = [], same = {};
for (const n of names) {
    const c = ctx.labelColors[n];
    if (c === undefined) { bad.push(n + ': no colour'); continue; }
    if (!HEX.test(c)) { bad.push(n + ': invalid colour ' + JSON.stringify(c)); continue; }
    const rgb = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    const k = contrast(rgb, PAGE);
    if (k < MIN_CONTRAST) bad.push(n + ': ' + c + ' is too dark on the page (contrast ' + k.toFixed(2) + ', needs ' + MIN_CONTRAST + ')');
    (same[c.slice(0, 7).toLowerCase()] = same[c.slice(0, 7).toLowerCase()] || []).push(n);
}
const dup = Object.entries(same).filter(([, v]) => v.length > 1);
console.log(names.length + ' ideologies checked');
bad.forEach(m => console.log('FAIL  ' + m));
if (dup.length) console.log('note  ' + dup.length + ' colours are shared by 2+ ideologies (not a failure): ' + dup.slice(0, 4).map(([c, v]) => c + ' = ' + v.join(', ')).join(' | '));
console.log(bad.length ? bad.length + ' problem(s)' : 'all colours valid and readable');
process.exit(bad.length ? 1 : 0);
