// The index is usable before GitHub responds, including on a local file preview.
const projects = [
  {
    id: 'geothermal',
    name: 'Geothermal Prospecting',
    category: 'Data science',
    tools: 'PostgreSQL, Jupyter, K-Means',
    summary: 'Mapping areas that resemble known geothermal sites.',
    notes: [
      'A renewable energy company needed to prioritize areas for exploration. I led the team that took on that question for our MS in Data Science capstone at the Asian Institute of Management.',
      'I prepared spatial features in PostgreSQL and Jupyter, then used K-Means to group locations by their geology, geochemistry, and geophysics. We compared those groups with known geothermal sites at a resolution of 10 meters.',
      'I also coordinated work on the supervised models and the interactive map. The map gave the exploration team a way to review candidate areas before committing resources to fieldwork.'
    ],
    footnote: 'The cover is an illustration. It contains no field data or drilling locations.'
  },
  {
    id: 'harmonic-lab',
    name: 'Harmonic Lab',
    category: 'Apps',
    tools: 'Python, Web Audio, MIDI',
    repo: 'harmonic-lab',
    summary: 'A browser synthesizer for exploring chord progressions and overtones.',
    notes: [
      'Why do some notes sound rough together? Harmonic Lab calculates the overtones of each note and estimates how much the frequencies interfere with each other.',
      'The browser plays the notes through Web Audio. I wrote a Python encoder that turns a progression into a MIDI file you can open in a music editor.',
      'Try the example progression from the project. It moves from Cmaj7 through Am7 and Dm7 to G7.'
    ]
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
      'I built Tabby to see how much cash would be left after upcoming payments. Its timeline flags the day a scheduled check or automatic debit could bring an account below its minimum balance.',
      'For a shared meal, you can assign each item on the receipt to the people who ordered it. Tabby flags any split that adds up to more than the bill.'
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
    id: 'sonica-studio',
    name: 'Sonica Studio',
    category: 'Apps',
    tools: 'Python, JavaScript, Web Audio, MIDI',
    summary: 'A browser music studio that builds arrangements from a genre, mood, and era.',
    notes: [
      'I wanted to hear how the same musical idea might sound in different styles. Sonica Studio builds separate parts for vocals, lead melody, chords, bass, and drums.',
      'You can inspect the waveform and frequency spectrum as the track plays. Export a stereo WAV to share the mix or a multitrack MIDI file to edit individual parts.'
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
    id: 'matcha-pos',
    name: 'Ame Matcha POS',
    category: 'Apps',
    tools: 'Flask, SQLite, DuckDB',
    summary: 'Connecting a café’s orders to ingredient inventory and sales reports.',
    notes: [
      'A switch from dairy to oat milk changes which ingredient the shop needs to replenish. The point-of-sale app tracks the recipe and the changes a customer makes to it.',
      'SQLite records orders. DuckDB handles reporting so the shop can check hourly sales and gross margins.'
    ]
  },
  {
    id: 'retro-arcade',
    name: 'Retro Arcade',
    category: 'Games',
    tools: 'Python, Flask, JavaScript, Canvas, Web Audio',
    summary: 'A browser arcade with 4 games, synthesized sound effects, and a shared leaderboard.',
    notes: [
      'I used Canvas to draw each game and Web Audio to generate the sounds as you play. A Flask app tracks high scores for each game and runs a Hall of Fame across the arcade.',
      'Guests can enter 3 initials after a game. Registered players can keep scores on their profiles and trade strategies on the discussion board.'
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
  },
  {
    id: 'ml-pipeline',
    name: 'ML Pipeline Example',
    category: 'Data science',
    tools: 'Python, pandas, scikit-learn',
    repo: 'ml-pipeline-example',
    summary: 'A small example of how to separate preprocessing, training, and evaluation.',
    notes: [
      'This example uses 100 synthetic rows to show how data moves through a classification pipeline. A single script splits the data, trains a random forest, and reports accuracy on the held-out rows.'
    ]
  },
  {
    id: 'eigendecomposition',
    name: 'Markov Chains',
    category: 'Data science',
    tools: 'Jupyter Notebook, linear algebra',
    repo: 'LT2_MDS_HWSW',
    summary: 'A group notebook on eigenvalues, diagonalization, and Markov chains.',
    notes: [
      'How does a system evolve after many transitions? This team exercise explores that question through eigenvalues and matrix diagonalization.'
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

// Match a repository slug such as retro_arcade to its display name.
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

// Play the four chords in the Harmonic Lab README, using gentle sine envelopes.
let audio;
function stopPreview() {
  if (audio) audio.close();
  audio = null;
}

function addPreview(actions) {
  if (!window.AudioContext) return;
  const button = element('button', 'Play chords', 'button');
  button.type = 'button';
  button.addEventListener('click', () => {
    if (audio) {
      stopPreview();
      button.textContent = 'Play chords';
      return;
    }
    const context = new AudioContext();
    audio = context;
    button.textContent = 'Stop chords';
    const chords = [[60,64,67,71], [57,60,64,67], [62,65,69,72], [55,59,62,65]];
    const start = context.currentTime;
    chords.forEach((chord, index) => {
      const time = start + index * 1.15;
      const gain = context.createGain();
      gain.connect(context.destination);
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(.048, time + .04);
      gain.gain.exponentialRampToValueAtTime(.0001, time + 1.45);
      for (const pitch of chord) {
        const tone = context.createOscillator();
        tone.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
        tone.connect(gain);
        tone.start(time);
        tone.stop(time + 1.5);
      }
    });
    setTimeout(() => {
      if (audio === context) {
        stopPreview();
        button.textContent = 'Play chords';
      }
    }, 5000);
  });
  actions.append(button);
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
  if (project.id === 'harmonic-lab') addPreview(actions);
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
  stopPreview();
  if (!location.hash.startsWith('#project/')) return;
  if (history.state?.fromPortfolio) history.back();
  else history.replaceState(null, '', location.href.split('#')[0]);
});
window.addEventListener('pagehide', stopPreview);

renderIndex();
showProject();
loadRepositories();
