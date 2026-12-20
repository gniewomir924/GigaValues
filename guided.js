// Guided Path: the classic NeoValues flow. One question tree per category, in order; each tree ends on one
// value, which is saved as a full match (+1). After the last category you land on guided_results.html (the classic result
// layout); "Refine in Multi Choice" there opens results.html with the same answers.
const answers = {};
let tree = {};
let order = [];
let catIndex = 0;
let currentQuestions = {};
let currentNodeId = null;
let nodeStack = [];                 // questions answered in this category
let doneStack = [];                 // finished categories, for the back button across categories

function showError(message) {
  document.getElementById('question').innerText = message;
  const box = document.getElementById('buttons');
  box.innerHTML = '';
  box.appendChild(makeButton('Back', () => { window.location.href = 'Instruction.html?mode=guided'; }));
}

function makeButton(text, onClick) {
  const btn = document.createElement('button');
  btn.innerText = text;
  btn.onclick = onClick;
  return btn;
}

fetch('questions_tree.json')
  .then(res => { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
  .then(data => {
    tree = data;
    // the order of the categories on the results page, then any the tree has beyond it
    const wanted = (typeof categoryTitles !== 'undefined') ? Object.keys(categoryTitles) : [];
    order = wanted.filter(c => Object.prototype.hasOwnProperty.call(tree, c) && tree[c].length);
    Object.keys(tree).forEach(c => { if (!order.includes(c) && tree[c].length) order.push(c); });
    if (!order.length) throw new Error('no categories');
    startCategory(0);
  })
  .catch(() => showError('Could not load the questions. Check your connection and try again.'));

function startCategory(i) {
  catIndex = i;
  currentQuestions = {};
  nodeStack = [];
  tree[order[i]].forEach(q => currentQuestions[q.id] = q);
  renderNode(currentQuestions[tree[order[i]][0].id]);
}

function renderNode(node) {
  currentNodeId = node.id;
  const box = document.getElementById('buttons');
  box.innerHTML = '';
  const cat = order[catIndex];
  document.getElementById('progress').innerText =
    `${(typeof categoryTitles !== 'undefined' && categoryTitles[cat]) || cat} · ${catIndex + 1} / ${order.length}`;
  document.getElementById('question').innerText = node.text || '';
  box.classList.toggle('multi-column', !!(node.options && node.options.length > 3));
  (node.options || []).forEach(opt => {
    const btn = makeButton(opt.text, () => selectOption(opt.next));
    if (opt.color) btn.style.backgroundColor = opt.color;
    box.appendChild(btn);
  });
  box.appendChild(makeButton(nodeStack.length || catIndex ? 'Previous Question' : 'Back', previousQuestion));
}

function selectOption(nextId) {
  const node = currentQuestions[nextId];
  if (!node) { showError('This question is missing. Please go back.'); return; }
  nodeStack.push(currentNodeId);
  if (node.options) { renderNode(node); return; }
  // reached a value: keep it and move to the next category
  answers[order[catIndex]] = [{ value: node.id, agree: 1 }];
  doneStack.push(catIndex);
  if (catIndex + 1 < order.length) {
    startCategory(catIndex + 1);
  } else {
    HV.saveAnswers(answers);
    let customGuided = false;
    try { customGuided = localStorage.getItem('hvResultMode') === 'guided-custom'; } catch (e) { /* no storage */ }
    try { localStorage.setItem('hvResultMode', customGuided ? 'custom' : 'guided'); } catch (e) { /* no storage */ }
    window.location.href = customGuided ? 'results.html' : 'guided_results.html';
  }
}

function previousQuestion() {
  if (nodeStack.length) {
    renderNode(currentQuestions[nodeStack.pop()]);
  } else if (catIndex > 0) {
    // back to the start of the previous category
    delete answers[order[catIndex - 1]];
    startCategory(catIndex - 1);
  } else {
    window.location.href = 'Instruction.html?mode=guided';
  }
}
