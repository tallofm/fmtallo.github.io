// The index is usable before GitHub responds, including on a local file preview.
const projects = [
  {
    id: 'geothermal',
    name: 'Geothermal Prospecting',
    category: 'Data science',
    tools: 'PostgreSQL, Jupyter, K-Means',
    summary: 'Mapping areas that resemble known geothermal sites.',
    notes: [
      'A renewable energy company wanted to know where to explore next. I led the team that tackled this question for our MS in Data Science capstone at the Asian Institute of Management.',
      'I used PostgreSQL and Jupyter to prepare the spatial data, then applied K-Means clustering to compare areas with known geothermal sites at 10-meter resolution.',
      'Our geospatial similarity analysis reached 99.2% test precision when we combined geology, geochemistry, and geophysics. With two of the three, test precision was 89.8%.',
      'I also led the work on supervised learning models and an interactive map that let the exploration team review candidate areas before heading into the field.'
    ],
    footnote: 'The cover is an illustration. It contains no field data or drilling locations.'
  },
  {
    id: 'still-on-shift',
    name: 'Still on Shift',
    category: 'Games',
    tools: 'TypeScript, Three.js, WebGL 2',
    demo: 'https://still-on-shift.vercel.app/',
    summary: 'A first-person horror game where sound is part of the puzzle.',
    notes: [
      'You’re on the night shift at an offshore station. Three notes travel through the pipes. Do you tap back?',
      'In First Night, you can tap on the tank glass or ring the bell and listen for an answer. The station keeps a log of the evidence you find along the way.'
    ],
    footnote: 'The demo runs in a WebGL 2 browser. Headphones recommended. Contains gore and optional lightning effects.'
  },
  {
    id: 'tabby',
    name: 'Tabby',
    category: 'Apps',
    tools: 'Next.js, TypeScript, Prisma, SQLite',
    summary: 'A personal finance app for forecasting cash flow and splitting shared bills.',
    notes: [
      'A check can clear a day before payday. Tabby plots scheduled checks and automatic debits on a timeline and flags the day an account could dip below its minimum balance.',
      'I also built a way to split a restaurant bill by item. You can assign each dish to the people who ordered it. Tabby flags any split that adds up to more than the bill.'
    ]
  },
  {
    id: 'foxthread',
    name: 'FoxThread',
    category: 'Apps',
    tools: 'React, Node.js, Swift, Electron',
    summary: 'A coding workspace for switching AI models midway through a project.',
    notes: [
      'I built FoxThread for Mac and Windows so I could pick up a task with a different model without explaining the project all over again.',
      'The workspace keeps a local archive of earlier decisions. I can choose which files and notes to share with the next model, preview the request, and review proposed edits line by line.'
    ]
  },
  {
    id: 'creditpass',
    name: 'CreditPass',
    category: 'Data science',
    tools: 'Credit scoring, psychometrics',
    summary: 'An alternative credit scoring proposal for people without a banking history.',
    notes: [
      'A borrower who has never held a bank loan has little repayment history for a lender to review. I co-designed CreditPass to explore whether alternative data and psychometric assessments could help fill that gap in Southeast Asia.',
      'I represented the Asian Institute of Management at the 2025 APRU × Google Tech Policy Hackathon in Bangkok. Our proposal was a Top 6 finalist in a field of 299 students from 40 universities.'
    ]
  },
  {
    id: 'crop-disease',
    name: 'Crop Disease Detection',
    category: 'Data science',
    tools: 'PyTorch, Amazon EMR',
    summary: 'Detecting Northern Leaf Blight in aerial images of maize fields.',
    notes: [
      'A drone can photograph a field much faster than someone can review each image. I trained object detection models in PyTorch to locate signs of Northern Leaf Blight in maize.',
      'I deployed the inference pipeline on Amazon EMR to process batches of aerial images.'
    ]
  },
  {
    id: 'retail-sites',
    name: 'Retail Site Selection',
    category: 'Data science',
    tools: 'Geospatial similarity analysis',
    summary: 'Comparing potential store locations using foot traffic and neighborhood data.',
    notes: [
      'I studied potential expansion sites for a laundry chain in Metro Manila and a Philippine bakeshop brand. I used spatial patterns and foot traffic to compare candidate areas with existing branches.',
      'The analysis helped narrow the search. A similar neighborhood alone cannot establish that a new branch will be profitable.'
    ]
  },
  {
    id: 'pii-masking',
    name: 'Personal Data Masking',
    category: 'Data science',
    tools: 'LLMs, LoRA, PEFT',
    summary: 'Finding personally identifiable information in enterprise text.',
    notes: [
      'Pattern matching works well for a consistently formatted identifier. Names and other personal details can depend on the words around them.',
      'I fine-tuned open-source language models using LoRA and compared their ability to detect personal information with a pattern-matching baseline.'
    ]
  },
  {
    id: 'retail-recommendations',
    name: 'Retail Recommendations',
    category: 'Data science',
    tools: 'Clustering, recommender systems',
    summary: 'Using supermarket purchase histories to identify cross-selling opportunities.',
    notes: [
      'I grouped customers by purchasing patterns and applied recommender models to supermarket transaction data. The goal was to identify which products a customer might add to a future basket.'
    ]
  },
  {
    id: 'pokemon',
    name: 'Pokémon Web App',
    category: 'Apps',
    tools: 'Python, Flask, PokéAPI',
    repo: 'pokemon-web-app',
    summary: 'Searchable reference for moves, abilities, and type matchups.',
    notes: [
      'Pick a combination of types to check weaknesses, resistances, and immunities. You can also look up a move and find which Pokémon can learn it.',
      'The Flask app keeps PokéAPI responses in memory and on disk so repeated searches can reuse the same data.'
    ]
  }
];

const select = selector => document.querySelector(selector);
const list = select('#list');
const search = select('#search');
const filters = select('.filters');
const dialog = select('dialog');
const menu = select('.menu');
const nav = select('#navigation');

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function linkWithArrow(url, text, className) {
  const link = element('a', text, className);
  link.href = url;
  const icon = select('.contact svg').cloneNode(true);
  link.append(icon);
  return link;
}

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== menu) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

// Search treats spaces, hyphens and underscores alike and ignores accents.
const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-_]+/g, ' ');

function renderIndex() {
  const category = filters.querySelector('[aria-pressed="true"]').textContent;
  const terms = normalize(search.value).trim().split(/\s+/);
  let count = 0;
  for (const project of projects) {
    // Keep the same links mounted when a filter changes.
    if (!project.row) {
      project.row = linkWithArrow('#project/' + project.id, '', 'entry');
      project.row.prepend(element('h3', project.name), element('p', project.summary));
      project.searchText = normalize([project.name, project.repo, project.category, project.tools, project.summary, ...project.notes].join(' '));
      list.append(project.row);
    }
    const inCategory = category === 'All' || project.category === category || (category === 'Public GitHub' && project.repo);
    project.row.hidden = !inCategory || !terms.every(word => project.searchText.includes(word));
    if (!project.row.hidden) count++;
  }
  select('#status').textContent = count + (count === 1 ? ' project' : ' projects');
  select('#empty').hidden = count > 0;
}

function setFilter(button) {
  for (const option of filters.children) option.setAttribute('aria-pressed', String(option === button));
  renderIndex();
}

filters.addEventListener('click', event => {
  if (event.target.matches('button')) setFilter(event.target);
});
search.addEventListener('input', renderIndex);
select('#empty button').addEventListener('click', () => {
  search.value = '';
  setFilter(filters.firstElementChild);
  search.focus();
});

// A public feed cannot verify local ownership. Only enrich existing entries.
async function loadRepositories() {
  try {
    const response = await fetch('https://api.github.com/users/tallofm/repos?per_page=100&sort=updated', {credentials: 'omit'});
    if (!response.ok) return;
    const repos = await response.json();
    for (const repo of repos) {
      if (repo.private || repo.fork || !repo.size || !repo.name) continue;
      const project = projects.find(item => item.repo === repo.name);
      if (!project || project.demo || !/^https?:\/\//i.test(repo.homepage)) continue;
      project.demo = repo.homepage;
      if (dialog.open && location.hash === '#project/' + project.id) {
        dialog.querySelector('.actions').prepend(linkWithArrow(project.demo, 'Open project', 'button primary'));
      }
    }
  } catch {
    // Offline and rate-limited visits still have the local project list.
  }
}

function showProject() {
  const project = projects.find(item => location.hash === '#project/' + item.id);
  if (!project) {
    if (dialog.open) dialog.close();
    return;
  }
  const body = select('.project-body');
  const cover = Array.from(document.querySelectorAll('.feature a')).find(link => link.hash === location.hash);
  body.replaceChildren();
  if (cover) body.append(cover.querySelector('img').cloneNode());
  const note = element('div', '', 'note');
  const title = element('h2', project.name);
  title.id = 'project-name';
  note.append(element('span', project.tools, 'mono'), title);
  for (const paragraph of project.notes) note.append(element('p', paragraph));
  if (project.footnote) note.append(element('small', project.footnote));
  const actions = element('div', '', 'actions');
  if (project.demo) {
    const label = project.id === 'still-on-shift' ? 'Play First Night' : 'Open project';
    actions.append(linkWithArrow(project.demo, label, 'button primary'));
  }
  if (project.repo) {
    actions.append(linkWithArrow('https://github.com/tallofm/' + encodeURIComponent(project.repo), 'View repository', 'button primary'));
  }
  if (actions.childElementCount) note.append(actions);
  body.append(note);
  dialog.showModal();
  dialog.scrollTop = 0;
}

// Links have shareable fragments. Closing a direct visit keeps the visitor here.
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#project/"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState({fromPortfolio: true}, '', link.hash);
  showProject();
});
window.addEventListener('hashchange', showProject);
select('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  if (!location.hash.startsWith('#project/')) return;
  if (history.state?.fromPortfolio) history.back();
  else history.replaceState(null, '', location.href.split('#')[0]);
});

renderIndex();
showProject();
loadRepositories();
