// node apply_match_percent.js   (repo root; needs the new scoring.js first). Shows "match %" instead of the tiny probability.
const fs = require('fs');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const swaps = {
    'results.html': [
        ['HV.percent(best.probability)', 'HV.matchPercent(best)'],
        ['HV.percent(match.probability)', 'HV.matchPercent(match)'],
        ['`Probability ${HV.matchPercent(best)}`', '`Match ${HV.matchPercent(best)}`'],
        ['`Probability ${HV.matchPercent(match)}`', '`Match ${HV.matchPercent(match)}`'],
    ],
    'share_image.js': [
        ['HV.percent(best.probability)', 'HV.matchPercent(best)'],
        ['HV.percent(match.probability)', 'HV.matchPercent(match)'],
    ],
    'charts.js': [
        ['const max = Math.max(...rows.map(r => r.probability)) || 1;', 'const max = Math.max(...rows.map(r => r.match)) || 1;'],
        ["(W - left - right) * r.probability / max", "(W - left - right) * r.match / max"],
        ['p.textContent = HV.percent(r.probability);', 'p.textContent = HV.matchPercent(r);'],
        ["bindTip(bar, r.label + ' (' + HV.percent(r.probability) + ')');", "bindTip(bar, r.label + ' (' + HV.matchPercent(r) + ' match)');"],
    ],
};
if (!fs.existsSync('scoring.js') || !fs.readFileSync('scoring.js', 'utf8').includes('matchPercent')) throw new Error('put the new scoring.js in the repo root first');
for (const [file, list] of Object.entries(swaps)) {
    if (!fs.existsSync(file)) { console.log('missing   ', file); continue; }
    const before = fs.readFileSync(file, 'utf8');
    let after = before, n = 0;
    for (const [a, b] of list) if (after.includes(a)) { after = after.split(a).join(b); n++; }
    if (after === before) { console.log('unchanged ', file); continue; }
    fs.writeFileSync(`${file}.backup-match-${stamp}`, before);
    fs.writeFileSync(file, after);
    console.log('updated   ', file, `(${n} edits)`);
}
