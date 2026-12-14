// The markdown file is the only source of content. Edit it and push to update the site.
const SOURCE = 'MAKAUT BCA Java (BCAC502) – Predicted questions and model answers.md';

const $ = (id) => document.getElementById(id);
const content = $('content');
const MARKS = /^(.*?)\s*\(([^()]*\bmarks?\b[^()]*)\)\s*[:.]?\s*(.*)$/s;

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function card(title, marks, answer, className = '') {
  const summary = el('summary', {}, el('h3', {}, ...[title].flat()));
  if (marks) summary.append(el('span', { className: 'marks', textContent: marks }));
  return el('details', { className: `item ${className}` }, summary, el('div', { className: 'answer' }, ...answer));
}

// "### Question (5 marks)" and everything below it becomes one card.
function cardFromHeading(h3) {
  const answer = [];
  while (h3.nextElementSibling && h3.nextElementSibling.tagName !== 'H3') {
    answer.push(h3.nextElementSibling);
    h3.nextElementSibling.remove();
  }
  const m = h3.textContent.match(MARKS);
  h3.replaceWith(card(m ? m[1] : [...h3.childNodes], m?.[2], answer));
}

// "- **Question (5 marks):** answer" list items become cards too.
function cardsFromList(ul) {
  const parsed = [...ul.children].map((li) => {
    const strong = li.firstElementChild;
    return strong?.tagName === 'STRONG' && li.firstChild === strong && { li, strong, m: strong.textContent.match(MARKS) };
  });
  if (!parsed.every((p) => p && p.m)) return;
  ul.replaceWith(...parsed.map(({ li, strong, m }) => {
    strong.remove();
    const body = el('p');
    if (m[3]) body.append(el('strong', { textContent: m[3] }));
    body.append(...li.childNodes);
    return card(m[1], m[2], [body]);
  }));
}

// A "Question | Answer" table becomes a set of reveal cards.
function tableToFacts(table) {
  const heads = [...table.querySelectorAll('th')].map((th) => th.textContent.trim().toLowerCase());
  if (heads.join() !== 'question,answer') {
    const wrap = el('div', { className: 'table' });
    table.replaceWith(wrap);
    wrap.append(table);
    return;
  }
  table.replaceWith(...[...table.tBodies[0].rows].map((row) =>
    card([...row.cells[0].childNodes], '', [el('div', {}, ...row.cells[1].childNodes)], 'fact')));
}

function highlightJava(code) {
  const token = /(\/\/[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(abstract|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|extends|final|finally|float|for|if|implements|import|int|interface|long|new|null|package|private|protected|public|return|short|static|super|switch|synchronized|this|throw|throws|true|false|try|void|while)\b|\b(\d+(?:\.\d+)?)\b/g;
  const names = ['com', 'str', 'kw', 'num'];
  const text = code.textContent;
  const out = [];
  let last = 0;
  for (const m of text.matchAll(token)) {
    out.push(text.slice(last, m.index), el('span', { className: names[m.slice(1).findIndex(Boolean)], textContent: m[0] }));
    last = m.index + m[0].length;
  }
  code.replaceChildren(...out, text.slice(last));
}

function render(markdown) {
  content.innerHTML = marked.parse(markdown);
  document.title = content.querySelector('h1')?.textContent ?? document.title;

  content.querySelectorAll('h2').forEach((h2, i) => {
    const section = el('section', { id: `section-${i + 1}` });
    h2.before(section);
    section.append(h2);
    while (section.nextElementSibling && section.nextElementSibling.tagName !== 'H2') section.append(section.nextElementSibling);
    $('nav').append(el('a', { href: `#${section.id}`, textContent: h2.textContent }));
  });

  content.querySelectorAll('code.language-java').forEach(highlightJava);
  content.querySelectorAll('section > ul').forEach(cardsFromList);
  content.querySelectorAll('section > h3').forEach(cardFromHeading);
  content.querySelectorAll('table').forEach(tableToFacts);
}

const items = () => [...content.querySelectorAll('details.item')];

function syncToggle() {
  const visible = items().filter((d) => !d.hidden);
  $('toggle-all').textContent = visible.length && visible.every((d) => d.open) ? 'Hide all answers' : 'Show all answers';
}

function search() {
  const words = $('search').value.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (node) => words.every((w) => node.textContent.toLowerCase().includes(w));
  let count = 0;
  content.querySelectorAll('section').forEach((section) => {
    const titleHit = matches(section.querySelector('h2'));
    let hits = 0;
    for (const block of section.children) {
      if (block.tagName === 'H2') continue;
      block.hidden = !(titleHit || matches(block));
      if (!block.hidden) hits++;
    }
    section.hidden = hits === 0;
    count += hits;
  });
  $('status').textContent = !words.length ? '' : count ? `${count} ${count === 1 ? 'match' : 'matches'}` : 'No matches. Try a shorter word.';
  syncToggle();
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  $('theme').title = label;
  $('theme').setAttribute('aria-label', label);
}

setTheme(document.documentElement.dataset.theme);
$('theme').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('theme', next); } catch { /* storage blocked: theme lasts for this visit */ }
});
$('search').addEventListener('input', search);
$('toggle-all').addEventListener('click', () => {
  const visible = items().filter((d) => !d.hidden);
  const open = !visible.every((d) => d.open);
  visible.forEach((d) => { d.open = open; });
  syncToggle();
});
content.addEventListener('toggle', syncToggle, true);

fetch(encodeURIComponent(SOURCE))
  .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.text(); })
  .then((md) => {
    render(md);
    $('status').textContent = '';
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  })
  .catch((e) => { $('status').textContent = `Could not load the questions (${e.message}). Reload the page to try again.`; });
