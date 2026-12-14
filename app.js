// The markdown file is the only source of content. Edit it and push to update the site.
const SOURCE = 'MAKAUT BCA Java (BCAC502) – Predicted questions and model answers.md';

// Filter buttons, in order. Questions without one of these labels go under "others".
const LIKELIHOODS = ['most likely', 'strong chance', 'in syllabus'];
let activeFilter = 'all';

const $ = (id) => document.getElementById(id);
const content = $('content');
const MARKS = /^(.*?)\s*\(([^()]*\bmarks?\b[^()]*)\)$/s;

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function card(title, labels, answer, className = '') {
  const summary = el('summary', {}, el('h3', {}, ...[title].flat()));
  if (labels.length) {
    summary.append(el('span', { className: 'badges' }, ...labels.map((text) =>
      el('span', { className: `badge ${text.replace(/\W+/g, '-')}`, textContent: text }))));
  }
  const item = el('details', { className: `item ${className}` }, summary, el('div', { className: 'answer' }, ...answer));
  item.dataset.likelihood = labels.find((text) => LIKELIHOODS.includes(text)) ?? 'others';
  return item;
}

// "#### Title" inside an answer becomes its own collapsible window within the card.
function windowFromHeading(h4) {
  const body = el('div', { className: 'answer' });
  while (h4.nextElementSibling && !/^H[34]$/.test(h4.nextElementSibling.tagName)) body.append(h4.nextElementSibling);
  const summary = el('summary');
  const box = el('details', { className: 'window' }, summary, body);
  h4.replaceWith(box);
  summary.append(h4);
}

// "### Question (5 marks, most likely)" and everything below it becomes one card.
function cardFromHeading(h3) {
  const answer = [];
  while (h3.nextElementSibling && h3.nextElementSibling.tagName !== 'H3') {
    answer.push(h3.nextElementSibling);
    h3.nextElementSibling.remove();
  }
  const m = h3.textContent.match(MARKS);
  h3.replaceWith(card(m ? m[1] : [...h3.childNodes], m ? m[2].split(/,\s*/) : [], answer));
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
    card([...row.cells[0].childNodes], [], [el('div', {}, ...row.cells[1].childNodes)], 'fact')));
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
  content.querySelectorAll('section > h4').forEach(windowFromHeading);
  content.querySelectorAll('section > h3').forEach(cardFromHeading);
  content.querySelectorAll('table').forEach(tableToFacts);
}

const items = () => [...content.querySelectorAll('details.item')];

function syncToggle() {
  const visible = items().filter((d) => !d.hidden);
  $('toggle-all').textContent = visible.length && visible.every((d) => d.open) ? 'Hide all answers' : 'Show all answers';
}

function buildFilters() {
  const all = items();
  const names = ['all', ...LIKELIHOODS, 'others'];
  $('filters').replaceChildren(...names.map((name) => {
    const count = name === 'all' ? all.length : all.filter((d) => d.dataset.likelihood === name).length;
    const button = el('button', { type: 'button' }, name[0].toUpperCase() + name.slice(1), el('span', { className: 'count', textContent: count }));
    button.setAttribute('aria-pressed', String(name === activeFilter));
    button.addEventListener('click', () => {
      activeFilter = name;
      for (const b of $('filters').children) b.setAttribute('aria-pressed', String(b === button));
      update();
      // If the reader was further down the page, bring them back to the first result.
      const first = content.querySelector('section:not([hidden])');
      if (first && first.getBoundingClientRect().top < 0) first.scrollIntoView();
    });
    return button;
  }));
  // Sit between the page title and the first section.
  content.querySelector('section')?.before($('filters'), $('status'));
  $('filters').hidden = false;
}

// Show only what fits both the search box and the chosen filter, under its group heading.
function update() {
  const words = $('search').value.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (node) => words.every((w) => node.textContent.toLowerCase().includes(w));
  const filtering = activeFilter !== 'all';
  let count = 0;
  content.querySelectorAll('section').forEach((section, i) => {
    const [heading, ...blocks] = section.children;
    const titleHit = matches(heading);
    let hits = 0;
    for (const block of blocks) {
      const inFilter = !filtering || block.dataset.likelihood === activeFilter;
      block.hidden = !(inFilter && (titleHit || matches(block)));
      if (!block.hidden) hits++;
    }
    // Keep the group's intro text whenever the group has results.
    for (const block of blocks) if (block.tagName === 'P') block.hidden = hits === 0;
    section.hidden = hits === 0;
    $('nav').children[i].hidden = section.hidden;
    count += hits;
  });
  const noun = filtering ? ['question', 'questions'] : ['match', 'matches'];
  $('status').textContent = !words.length && !filtering ? ''
    : count ? `${count} ${noun[count === 1 ? 0 : 1]}`
    : `No matches. Try a shorter word${filtering ? ' or another filter' : ''}.`;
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
$('search').addEventListener('input', update);
$('toggle-all').addEventListener('click', () => {
  const visible = items().filter((d) => !d.hidden);
  const open = !visible.every((d) => d.open);
  visible.forEach((d) => [d, ...d.querySelectorAll('details')].forEach((x) => { x.open = open; }));
  syncToggle();
});
content.addEventListener('toggle', syncToggle, true);

// no-cache: always check for a newer file, so edits show up as soon as they are deployed.
fetch(encodeURIComponent(SOURCE), { cache: 'no-cache' })
  .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.text(); })
  .then((md) => {
    render(md);
    buildFilters();
    update();
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  })
  .catch((e) => { $('status').textContent = `Could not load the questions (${e.message}). Reload the page to try again.`; });
