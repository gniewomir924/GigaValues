#!/usr/bin/env node
// Renames the site to GigaValues: every "HyperValues" / "HyperValuesReWorked" (any capitalisation) that is used as the
// site's name in text becomes "GigaValues".
//   node tools/rename_site.js            shows what would change and what is kept (writes nothing)
//   node tools/rename_site.js --apply    makes the change
//   node tools/rename_site.js --name=Foo uses another name than GigaValues
// Not changed, and listed as "kept": web addresses (https://github.com/.../Hypervalues), the license file, the name inside a
// file name, an identifier or a localStorage key (renaming those could break the site or reset saved answers), and
// the folders archive, icons, tools and .git, backup files and patches.
// NeoValues, the original project, is never touched, so the attribution in the README stays correct.
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const apply = args.includes('--apply');
const nameArg = args.find(a => a.startsWith('--name='));
const NEW = nameArg ? nameArg.slice(7) : 'GigaValues';
const root = path.join(__dirname, '..');

const SKIP_DIRS = new Set(['.git', 'node_modules', 'archive', 'icons', 'tools']);
const SKIP_FILE = /^(LICENSE|LICENCE|COPYING)/i;
const BACKUP = /\.(bak|backup|orig|patch)(\.|$|-)|\.backup|before[-_]|backup-/i;
const TEXT = /\.(html?|js|css|md|txt|json|webmanifest|xml)$/i;
const LOOSE = /hyper[ ]?values(?:[ ]?re[ ]?worked)?/gi;
const NAME = /(?<![A-Za-z0-9_\-\/.])hyper[ ]?values(?:[ ]?re[ ]?worked)?(?![A-Za-z0-9_\-\/]|\.[A-Za-z0-9])/gi;

function walk(dir, out) {
    fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) { if (!SKIP_DIRS.has(entry.name)) walk(full, out); }
        else if (TEXT.test(entry.name) && !SKIP_FILE.test(entry.name) && !BACKUP.test(entry.name)) out.push(full);
    });
    return out;
}

const changes = [], kept = [];
let filesChanged = 0;
walk(root, []).forEach(file => {
    const rel = path.relative(root, file).replace(/\\/g, '/');
    const raw = fs.readFileSync(file, 'utf8');
    if (!/hyper[ ]?values/i.test(raw)) return;
    const crlf = raw.includes('\r\n');
    const text = crlf ? raw.replace(/\r\n/g, '\n') : raw;
    const lines = text.split('\n');
    let touched = false;
    const out = lines.map((line, i) => {
        if (!/hyper[ ]?values/i.test(line)) return line;
        // URL spans and storage lines are never changed
        const urls = []; line.replace(/https?:\/\/[^\s"'<>)\]]+/gi, (m, at) => { urls.push([at, at + m.length]); return m; });
        const storage = /localStorage|sessionStorage|indexedDB/.test(line);
        const inUrl = at => urls.some(([a, b]) => at >= a && at < b);
        const okAt = new Set();
        line.replace(NAME, (m, at) => { if (!inUrl(at) && !storage) okAt.add(at); return m; });
        let result = '', last = 0;
        line.replace(LOOSE, (m, at) => {
            if (okAt.has(at)) {
                result += line.slice(last, at) + NEW; last = at + m.length;
                changes.push({ rel, n: i + 1, before: m, line: line.trim() });
            } else if (!storage && !inUrl(at) && /download/i.test(line) && /^[-_.][A-Za-z]/.test(line.slice(at + m.length))) {
                // the name of a file the visitor downloads (for example the share image) is only a label: renamed in lower case
                result += line.slice(last, at) + NEW.toLowerCase(); last = at + m.length;
                changes.push({ rel, n: i + 1, before: m, line: line.trim() });
            } else {
                const why = inUrl(at) ? 'web address' : (storage ? 'storage key' : 'part of a file name, identifier or path');
                kept.push({ rel, n: i + 1, text: m, why, line: line.trim() });
            }
            return m;
        });
        if (!result && last === 0) return line;
        result += line.slice(last);
        if (result !== line) touched = true;
        return result;
    });
    if (touched) {
        filesChanged++;
        if (apply) fs.writeFileSync(file, (crlf ? out.join('\n').replace(/\n/g, '\r\n') : out.join('\n')));
    }
});

const clip = s => s.length > 110 ? s.slice(0, 107) + '...' : s;
console.log((apply ? 'CHANGED' : 'WOULD CHANGE') + ': ' + changes.length + ' places in ' + filesChanged + ' files -> "' + NEW + '"');
changes.forEach(c => console.log('  ' + c.rel + ':' + c.n + '  ' + c.before + ' -> ' + NEW + '    | ' + clip(c.line)));
if (kept.length) {
    console.log('\nKEPT (' + kept.length + '), not changed on purpose:');
    kept.forEach(k => console.log('  ' + k.rel + ':' + k.n + '  [' + k.why + ']  | ' + clip(k.line)));
}
if (!apply) console.log('\nNothing was written. Run again with --apply to make the change.');
