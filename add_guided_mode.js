// node add_guided_mode.js   (run from the repo root, next to guided.html and guided.js)
// Adds a second way to take the test: "Guided Path" (classic NeoValues, one value per category, in order).
// The existing flow is renamed "Multi Choice". Idempotent; backups: *.backup-guided-<time>.
const fs = require('fs');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
function edit(file, fn) {
    const before = fs.readFileSync(file, 'utf8');
    const after = fn(before);
    if (after === before) { console.log('unchanged ', file); return; }
    fs.writeFileSync(`${file}.backup-guided-${stamp}`, before);
    fs.writeFileSync(file, after);
    console.log('updated   ', file);
}
for (const f of ['guided.html', 'guided.js', 'guided_results.html']) if (!fs.existsSync(f)) throw new Error(f + ' is missing: put it in the repo root first');

edit('index.html', t => {
    if (t.includes("Instruction.html?mode=guided")) return t;
    t = t.replace(/<button onclick="location\.href='Instruction\.html'; localStorage\.removeItem\('hvResultMode'\)">Start<\/button>/,
        `<button onclick="location.href='Instruction.html'; localStorage.removeItem('hvResultMode')">Multi Choice</button>\n            <button onclick="location.href='Instruction.html?mode=guided'">Guided Path</button>`);
    // the page had Custom Results twice: keep the first
    const btn = /\n\s*<button onclick="location\.href='Instruction\.html\?mode=custom'">Custom Results<\/button>/g;
    let n = 0;
    return t.replace(btn, m => (++n > 1 ? '' : m));
});

edit('Instruction.html', t => {
    if (t.includes('guidedMode')) return t;
    const add = `
        // Guided Path: one question tree per category, one value each, then the results
        const guidedMode = new URLSearchParams(location.search).get('mode') === 'guided';
        if (guidedMode) {
            document.getElementById('question').innerText = 'You will go through every category in order and answer its questions with your opinion. Each category ends on one value that matches you. At the end you see your closest ideologies, and you can still add more values or change how much each one matches you.';
            const startPlain = startQuiz;
            startQuiz = function () {
                startPlain();
                try { localStorage.setItem('hvResultMode', 'guided'); } catch (e) { /* no storage */ }
                location.href = 'guided.html';
            };
        }
    </script>
</body>`;
    return t.replace(/\n\s*<\/script>\s*<\/body>/, add);
});

// same dark neon skin as the rest of the site: make sure every page that loads style.css also loads neon.css
if (fs.existsSync('neon.css')) {
    for (const f of fs.readdirSync('.').filter(n => n.endsWith('.html'))) edit(f, t =>
        (t.includes('neon.css') || !/href="style\.css"/.test(t)) ? t
            : t.replace(/(<link[^>]*href="style\.css"[^>]*>)/, '$1\n    <link rel="stylesheet" href="neon.css">'));
} else {
    console.log('NOTE: neon.css is not in the repo root, so the pages will use the plain style');
}
for (const f of ['charts.js', 'share_image.js']) if (!fs.existsSync(f)) console.log('NOTE: ' + f + ' is not in the repo root, so the graphs / image download will not work until you add it');
