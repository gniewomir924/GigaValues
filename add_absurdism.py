#!/usr/bin/env python3
"""Adds the "Absurdism" value (Culture) to Hypervalues.
Put this file in the repo root and run:  python3 add_absurdism.py
Edits questions_tree.json, data.js and ideology_scores.json and creates icons/culture/absurdism.svg.
Each file is handled on its own and skipped if it already has Absurdism, so it is safe to run again.
Nothing is written unless every edit succeeds. Then check with:  node tools/check_scoring.js"""
import os, re, sys, json

R = os.path.dirname(os.path.abspath(__file__)) + os.sep
def read(f): return open(R + f, encoding='utf-8').read()
def fail(msg): sys.exit('ERROR (nothing was changed): ' + msg)

ICON = '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n<svg width="1000" height="1000" viewBox="0 0 264.58333 264.58333" version="1.1" xml:space="preserve" xmlns="http://www.w3.org/2000/svg">\n<title>Absurdism</title>\n<defs><clipPath id="disc"><circle cx="132.29167" cy="132.29167" r="125.37917"/></clipPath></defs>\n<circle cx="132.29167" cy="132.29167" r="125.37917" fill="#f2a62b"/>\n<g clip-path="url(#disc)" fill="#000000"><path fill-rule="evenodd" d="M24.45 223.13 C24.26 223.01 26.49 221.83 29.40 220.50 C56.00 208.40 59.23 206.80 57.81 206.51 C54.87 205.90 53.37 204.05 53.37 201.06 C53.37 199.18 53.66 198.70 62.41 186.19 C64.56 183.12 66.46 180.37 66.64 180.07 C66.81 179.77 67.51 175.44 68.20 170.45 C69.41 161.52 69.42 161.34 68.72 160.34 C68.32 159.78 67.81 158.47 67.57 157.44 C67.14 155.58 67.20 155.35 71.66 141.90 C74.16 134.39 76.55 127.71 76.99 127.05 C79.63 123.01 85.55 122.66 88.98 126.33 L90.13 127.56L96.87 127.79 L103.61 128.02L108.73 120.39 C113.62 113.11 114.72 111.89 116.38 111.89 C116.82 111.89 116.92 111.65 116.74 111.02 C114.70 103.61 114.19 93.57 115.49 86.48 C120.58 58.64 146.10 39.04 174.09 41.47 C195.93 43.36 214.43 57.98 221.40 78.84 C228.91 101.31 220.69 126.73 201.48 140.43 C199.95 141.52 198.96 142.32 199.28 142.20 C199.60 142.08 209.09 137.73 220.36 132.52 C231.64 127.31 240.95 123.05 241.06 123.05 C241.16 123.05 241.25 145.57 241.25 173.10 L241.25 223.15L135.66 223.17 C77.59 223.18 28.89 223.23 27.44 223.27 C25.99 223.31 24.64 223.25 24.45 223.13 Z M80.59 196.93 C90.29 192.46 98.65 188.58 99.17 188.31 L100.13 187.81L98.58 187.39 C96.79 186.91 95.07 185.29 94.62 183.66 C94.44 183.02 94.58 178.29 94.95 172.72 C95.30 167.32 95.57 162.87 95.55 162.85 C95.54 162.82 92.11 162.72 87.93 162.64 L80.34 162.49L80.15 163.46 C80.04 164.00 79.43 168.34 78.79 173.10 C77.31 184.11 77.51 183.52 73.23 189.66 C66.31 199.57 62.59 205.06 62.77 205.06 C62.87 205.06 70.89 201.40 80.59 196.93 Z M129.79 174.27 C142.71 168.31 160.29 160.20 168.87 156.26 C177.44 152.32 184.60 148.97 184.78 148.83 C184.96 148.68 183.78 148.87 182.17 149.25 C158.17 154.97 133.34 143.92 121.39 122.20 L119.33 118.45L114.04 126.15 C107.17 136.15 108.13 135.60 97.78 135.43 L90.03 135.31L87.34 143.37 L84.65 151.44L87.54 151.68 C89.14 151.82 92.45 151.93 94.91 151.93 C101.59 151.94 104.76 153.80 106.18 158.56 C106.87 160.83 105.37 183.38 104.45 184.79 C104.09 185.33 103.80 185.87 103.80 185.99 C103.80 186.28 103.27 186.52 129.79 174.27 Z M91.27 123.52 C87.96 121.68 86.73 119.77 86.73 116.51 C86.73 110.39 93.24 106.60 98.48 109.68 C105.38 113.72 102.50 124.25 94.50 124.19 C93.31 124.18 91.95 123.90 91.27 123.52 Z"/><rect x="24.11" y="221.77" width="217.14" height="60"/><polygon points="240.67,123.23 395.06,51.90 395.06,360.98 240.67,360.98"/></g>\n<circle cx="132.29167" cy="132.29167" r="125.37917" fill="none" stroke="#000000" stroke-width="5.29167"/>\n</svg>\n'
OPTION_TEXT = 'Accepting that life has no built-in meaning, and answering with lucid revolt and freedom instead of new grand narratives'
VALDEF = ('A philosophical outlook that holds that the human search for meaning meets a silent, meaningless universe, and answers it '
          'with neither false hope nor despair but with lucid revolt, freedom and passion for life in spite of it.')
ADD = {'Post-Anarchism': '.6', 'Post-left': '.5', 'Insurrectionary Anarchism': '.4', 'Anarcho-Syndicalism': '.3',
       'Ego-Mutualism': '.3', 'Theocratic Distributism': '-.4', 'Developmental Theocracy': '-.4', 'Gileadism': '-.4'}
SENT = {
 'Post-Anarchism': 'Life has no inherent meaning to be found in history or nature, so that resistance is lived as lucid revolt without the promise of final victory (Absurdism). ',
 'Post-left': 'No cosmic plan or revolutionary destiny gives life its meaning, because freedom is found in defiant living in spite of the silence of the universe (Absurdism). ',
}
AFTER = '(Postmodernism). '
warnings, writes = [], {}

def dump_like(original_text, new_obj, name):
    """Serialise new_obj in the same style as original_text (compact / indented, ascii or not)."""
    body = original_text.rstrip('\n'); old = json.loads(original_text)
    for ea in (True, False):
        for indent in (None, 1, 2, 3, 4):
            kw = dict(ensure_ascii=ea, indent=indent)
            if json.dumps(old, **kw) == body:
                return json.dumps(new_obj, **kw) + original_text[len(body):]
    warnings.append('%s: could not match its formatting exactly, wrote it with 2-space indentation' % name)
    return json.dumps(new_obj, ensure_ascii=False, indent=2) + '\n'

# ---------- 1. questions_tree.json
def patch_tree():
    raw = read('questions_tree.json'); tree = json.loads(raw)
    culture = tree.get('culture') or fail('no "culture" category in questions_tree.json')
    node = next((n for n in culture if n.get('id') == 'c_reform'), None) or fail('no "c_reform" question in culture')
    opts = node['options']; changed = False
    if not any(o.get('next') == 'absurdism' for o in opts):
        at = next((i for i, o in enumerate(opts) if o.get('next') == 'postmodernism'), None)
        opts.insert(len(opts) if at is None else at + 1, {'text': OPTION_TEXT, 'next': 'absurdism'}); changed = True
    if not any(n.get('id') == 'absurdism' for n in culture):
        culture.append({'id': 'absurdism'}); changed = True
    if changed: writes['questions_tree.json'] = dump_like(raw, tree, 'questions_tree.json')
    else: print('questions_tree.json: already has Absurdism, skipped')

# ---------- 2. data.js
def section(text, name):
    starts = [(m.group(1), m.start()) for m in re.finditer(r'^const (\w+) =', text, re.M)]
    for i, (n, s) in enumerate(starts):
        if n == name: return s, (starts[i+1][1] if i + 1 < len(starts) else len(text))
    fail('data.js has no "const %s"' % name)

def edit_line(sec, label, fn):
    pat = re.compile(r'^(    "%s": ")(.*)(",?)$' % re.escape(label), re.M)
    if len(pat.findall(sec)) != 1: return None
    return pat.sub(lambda m: m.group(1) + fn(m.group(2)) + m.group(3), sec)

def patch_data():
    d = read('data.js')
    if '"absurdism"' in d: print('data.js: already has Absurdism, skipped'); return
    s, e = section(d, 'resultsMapping'); sec = d[s:e]
    m = re.search(r'("culture": \{)(.*?)(\n    \})', sec, re.S) or fail('no "culture" block in resultsMapping')
    inner = m.group(2).rstrip() + ('' if m.group(2).rstrip().endswith(',') else ',') + '\n        "absurdism": "Absurdism"'
    sec = sec[:m.start()] + m.group(1) + inner + m.group(3) + sec[m.end():]
    d = d[:s] + sec + d[e:]
    s, e = section(d, 'ideologyScores'); sec = d[s:e]
    for lab, v in ADD.items():
        out = edit_line(sec, lab, lambda x, v=v: x + '|absurdism:' + v)
        if out is None: warnings.append('data.js ideologyScores: "%s" not found, skipped' % lab)
        else: sec = out
    d = d[:s] + sec + d[e:]
    s, e = section(d, 'descriptions'); sec = d[s:e]
    for lab, sent in SENT.items():
        out = edit_line(sec, lab, lambda x, sent=sent: x.replace(AFTER, AFTER + sent, 1) if AFTER in x else x)
        if out is None: warnings.append('data.js descriptions: "%s" not found, sentence skipped' % lab)
        else: sec = out
    sec = re.sub(r'(const descriptions = \{\n)', lambda m: m.group(1) + '    "absurdism": "%s",\n' % VALDEF, sec, count=1)
    d = d[:s] + sec + d[e:]
    s, e = section(d, 'iconSources'); sec = d[s:e]
    sec = re.sub(r'(const iconSources = \{\n)', lambda m: m.group(1) + '    "absurdism": "",\n', sec, count=1)
    d = d[:s] + sec + d[e:]
    if d.count('"absurdism"') != 3: fail('could not place all data.js entries')
    writes['data.js'] = d

# ---------- 3. ideology_scores.json (works on the parsed data, so its layout does not matter)
def patch_json():
    raw = read('ideology_scores.json'); obj = json.loads(raw)
    todo = [l for l in ADD if isinstance(obj.get(l), dict) and 's' in obj[l] and not re.search(r'(^|\|)absurdism:', obj[l]['s'])]
    for lab in ADD:
        if not isinstance(obj.get(lab), dict) or 's' not in obj[lab]:
            warnings.append('ideology_scores.json: "%s" not found, skipped' % lab)
    if not todo: print('ideology_scores.json: nothing to add, skipped'); return
    # (a) text edit keeps the file's layout exactly (works for the one-entry-per-line layout of the GitHub copy)
    text, ok = raw, True
    for lab in todo:
        pat = re.compile(r'("%s":\{"d":".*?","s":")([^"]*)(")' % re.escape(lab))
        if len(pat.findall(text)) != 1: ok = False; break
        def fix(m, lab=lab):
            dd = m.group(1)
            if lab in SENT and AFTER in dd: dd = dd.replace(AFTER, AFTER + SENT[lab], 1)
            return dd + m.group(2) + '|absurdism:' + ADD[lab] + m.group(3)
        text = pat.sub(fix, text)
    if ok:
        json.loads(text); writes['ideology_scores.json'] = text; return
    # (b) any other layout: edit the parsed data and write it back in the same style
    for lab in todo:
        entry = obj[lab]; entry['s'] += '|absurdism:' + ADD[lab]
        if lab in SENT and isinstance(entry.get('d'), str) and AFTER in entry['d']:
            entry['d'] = entry['d'].replace(AFTER, AFTER + SENT[lab], 1)
    writes['ideology_scores.json'] = dump_like(raw, obj, 'ideology_scores.json')

patch_tree(); patch_data(); patch_json()

# ---------- write everything (all edits succeeded)
os.makedirs(R + 'icons/culture', exist_ok=True)
open(R + 'icons/culture/absurdism.svg', 'w', encoding='utf-8').write(ICON)
for f, text in writes.items(): open(R + f, 'w', encoding='utf-8').write(text)
print('Done. Written:', ', '.join(list(writes) + ['icons/culture/absurdism.svg']))
for w in warnings: print('WARNING:', w)
