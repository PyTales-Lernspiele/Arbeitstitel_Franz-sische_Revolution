'use strict';

const main = document.querySelector('#main');
const dialog = document.querySelector('#panel');
const dialogBody = dialog.querySelector('.dialog-body');
const autoKey = 'pytales:setzerin:3';
const bookmarkKey = autoKey + ':lesezeichen';
const chapterYears = ['1789', '1791', '1793', '1794'];
const captions = [
  'Stimmen auf dem Markt', 'An der hölzernen Druckerpresse', 'Im Versammlungssaal', 'Ein Anschlag an der Mauer',
  'Die Hand am Setzkasten', 'Beim Lesen einer Druckfahne', 'Das Vorlesen am Fenster', 'Am Brotstand',
  'Zwischen den Marktständen', 'In der Waschküche', 'Zwei Frauen zählen ihr Geld vor dem Brotkauf',
  'Zwei Leserinnen vergleichen ihre Bögen', 'Am großen Kessel', 'Letzte Arbeiten in der Druckerei'
];
let timer;
let returnFocus;
let storageAvailable = true;

function fresh() {
  return {version: 3, scene: 'queue', name: 'Lucile', headline: '', cuts: [], signed: false,
    marks: {}, reading: '', firstPrinted: false, secondPrinted: false};
}

function readSlot(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (!saved || saved.version !== 3) return null;
    if (!Object.hasOwn(scenes, saved.scene) && !['compose', 'compare'].includes(saved.scene)) return null;
    const s = {...fresh(), ...saved};
    if (typeof s.name !== 'string' || typeof s.headline !== 'string' || !Array.isArray(s.cuts)) return null;
    if (!s.cuts.every(id => ['voice','ledger','margin'].includes(id)) || new Set(s.cuts).size !== s.cuts.length || s.cuts.length > 2) return null;
    if ((s.firstPrinted && (!s.headline.trim() || s.cuts.length !== 2)) ||
        (s.secondPrinted && (!s.firstPrinted || !['word','power'].includes(s.reading)))) return null;
    if (!s.marks || typeof s.marks !== 'object') return null;
    return s;
  } catch {
    return null;
  }
}

let state = readSlot(autoKey) || fresh();

function writeSlot(key) {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  return storageAvailable;
}

function el(tag, cls, value) {
  const item = document.createElement(tag);
  if (cls) item.className = cls;
  if (value !== undefined) item.textContent = value;
  return item;
}

function button(label, cls, action) {
  const item = el('button', cls, label);
  item.type = 'button';
  item.addEventListener('click', action);
  return item;
}

function link(label, url) {
  const item = el('a', '', label);
  item.href = url;
  item.target = '_blank';
  item.rel = 'noopener noreferrer';
  return item;
}

function update(patch) {
  Object.assign(state, patch);
  writeSlot(autoKey);
}

function go(target, patch = {}) {
  clearTimeout(timer);
  update({...patch, scene: target});
  render(true);
}

function openPanel(title, ...nodes) {
  if (!dialog.open) returnFocus = document.activeElement;
  document.querySelector('#panel-heading').textContent = title;
  dialogBody.replaceChildren(...nodes);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.querySelector('#close').focus({preventScroll: true});
}

function closePanel() {
  if (dialog.open) dialog.close();
}

function sourceCard(entry, primary) {
  const card = el('section', 'record');
  card.append(el('h3', '', entry.title), el('p', 'citation', entry.citation));
  if (primary) {
    const original = el('blockquote', '', entry.fr);
    original.lang = 'fr';
    card.append(el('p', 'source-label', 'Historischer Originalwortlaut · Französisch'), original,
      el('p', 'source-label', 'Eigene deutsche Übersetzung'), el('p', '', entry.de));
  }
  card.append(el('p', '', entry.context));
  const links = el('p', 'record-links');
  links.append(link(entry.linkLabel || 'Zur Fundstelle ↗', entry.url));
  if (entry.altUrl) links.append(link(entry.altLabel || 'Weitere Ansicht ↗', entry.altUrl));
  card.append(links);
  return card;
}

function showSources(id) {
  if (id) {
    const doc = documents.find(entry => entry.id === id);
    if (doc) {
      openPanel('Ausgabe und Fundstelle', sourceCard(doc, true), button('Alle Quellen', 'quiet', () => showSources()));
      return;
    }
  }
  const details = el('div', 'source-directory');
  const list = [...documents.map(entry => [entry, true]), ...scholarship.map(entry => [entry, false])];
  for (const [entry, primary] of list) {
    const fold = el('details');
    fold.append(el('summary', '', entry.title), sourceCard(entry, primary));
    details.append(fold);
  }
  openPanel('Quellen und Spielwelt',
    el('p', '', 'Die Setzerin, ihre Gefährtinnen, ihre Gespräche, Briefe und Werkstattblätter sind erfunden. Die Szenenbilder sind Spielillustrationen. In der Werkstatt stehen französische Quellenwörter neben einer eigens für das Spiel angefertigten deutschen Übersetzung.'),
    details);
}

function letterCard(letter) {
  const page = el('aside', 'letter');
  page.append(el('p', 'source-label', letter.from), el('p', '', letter.text), el('small', 'hand-note', 'Handschrift · Spieltext'));
  return page;
}

function preservedSheet(scene) {
  const item = el('div', 'preserved');
  item.append(renderSheet(state, scene.keep), letterCard(scene.letter));
  return item;
}

function archive() {
  const list = el('div', 'archive-stack');
  if (state.scene === 'queue') list.append(el('p', '', 'Deine Druckmappe ist noch leer. Hier sammelst du den ersten Entwurf und deine gedruckten Blätter.'));
  else {
    const current = scenes[state.scene]?.(state);
    if (current?.keep) {
      list.append(el('h3', 'archive-label', 'Im Sommer 1794 aufgehoben'), preservedSheet(current));
    }
    const items = [];
    if (state.secondPrinted) items.push(['Dein Rechteblatt · 1791', 'second']);
    if (state.firstPrinted) items.push([state.headline + ' · 1789', 'first']);
    items.push(['Der erste Entwurf · 1789', 'proof']);
    items.forEach(([label, kind], index) => {
      const fold = el('details');
      fold.open = !current?.keep && index === 0;
      fold.append(el('summary', '', label), renderSheet(state, kind));
      list.append(fold);
    });
  }
  openPanel('Deine Druckmappe', list);
}

function restart() {
  state = fresh();
  closePanel();
  go('queue');
}

function confirmRestart() {
  openPanel('Wieder in der Brotschlange beginnen?',
    el('p', '', 'Beim Neubeginn wird der automatische Spielstand ersetzt. Ein gesetztes Lesezeichen kannst du später wieder aufschlagen.'),
    button('Neu beginnen', 'primary', restart), button('Zurück zum Spielstand', 'quiet', () => saveMenu()));
}

function locationOf(s) {
  const scene = scenes[s.scene]?.(s);
  if (scene) return scene.year + ' · ' + scene.title;
  return s.scene === 'compose' ? '1789 · Am Setzkasten' : '1791 · Zwei Artikel auf dem Setztisch';
}

function saveMenu(message) {
  const copy = storageAvailable ? 'Dein Fortschritt wird in diesem Browser nach jeder Änderung gespeichert.' :
    'Dieser Browser kann gerade keinen Spielstand speichern. Du kannst im geöffneten Fenster weiterspielen.';
  const marked = readSlot(bookmarkKey);
  const stack = el('div', 'save-actions');
  stack.append(el('p', '', copy), el('p', 'current-place', 'Jetzt geöffnet · ' + locationOf(state)));
  if (message) {
    const note = el('p', 'save-notice', message);
    note.setAttribute('role','status');
    stack.append(note);
  }
  stack.append(button(marked ? 'Lesezeichen hierher versetzen' : 'Hier ein Lesezeichen setzen', 'choice', () => {
    const success = writeSlot(bookmarkKey);
    saveMenu(success ? 'Lesezeichen gesetzt.' : 'Das Lesezeichen konnte nicht gespeichert werden.');
  }));
  if (marked) stack.append(button('Lesezeichen laden · ' + (marked.name || 'Lucile') + ' · ' + locationOf(marked), 'choice', () => {
    state = marked;
    closePanel();
    go(marked.scene);
  }));
  stack.append(button('Geschichte neu beginnen', 'quiet', confirmRestart));
  openPanel('Dein Spielstand', stack);
}

function folio(year) {
  const row = el('div', 'folio');
  const index = chapterYears.indexOf(year);
  row.append(el('span', '', 'Paris · ' + year), el('span', '', 'Kapitel ' + (index + 1) + ' von 4'));
  return row;
}

function picture(index) {
  const figure = el('figure', 'scene-art');
  const img = el('img');
  img.src = 'bilder/szene-' + index + '.webp';
  img.alt = captions[index];
  const caption = el('figcaption');
  caption.append(el('strong', '', captions[index]), el('span', '', 'Spielillustration'));
  figure.append(img, caption);
  return figure;
}

function nameField() {
  const group = el('div', 'name-field');
  const label = el('label', '', 'Wie heißt die Setzerin?');
  label.htmlFor = 'name';
  const input = el('input');
  input.id = 'name';
  input.name = 'setzerin';
  input.type = 'text';
  input.maxLength = 36;
  input.autocomplete = 'off';
  input.value = state.name;
  input.placeholder = 'Lucile';
  input.addEventListener('input', () => update({name: input.value}));
  group.append(label, input);
  return group;
}

function renderStory(scene) {
  const spread = el('div', 'spread');
  const article = el('article', 'copy');
  const title = el('h1', '', scene.title);
  article.append(el('p', 'kicker', scene.ending ? 'Epilog · ' + scene.ending : scene.place), title);
  if (scene.letter && !scene.keep) article.append(letterCard(scene.letter));
  const paragraphs = el('div', 'paragraphs');
  scene.paragraphs.forEach((value, i) => {
    const tag = state.scene === 'queue' && i === 1 ? 'blockquote' : 'p';
    paragraphs.append(el(tag, '', value));
  });
  article.append(paragraphs);
  const controls = el('div', 'controls');
  if (state.scene === 'queue') controls.append(nameField());
  const choices = el('div','choices');
  for (const choice of scene.choices) {
    choices.append(button(choice.label, 'choice', () => go(choice.target, {
      ...choice.set, name: state.name.trim() || 'Lucile'
    })));
  }
  if (scene.ending) {
    choices.append(button('Die Druckmappe aufschlagen', 'primary', archive),
      button('Einen anderen Weg spielen', 'choice', confirmRestart));
  }
  controls.append(choices);
  article.append(controls);
  spread.append(article);
  if (scene.keep || scene.sheet) {
    const side = el('aside', 'exhibit');
    side.append(el('h2', 'proof-heading', scene.keep ? 'Dein aufgehobenes Blatt' : 'Dein Druckblatt'));
    side.append(scene.keep ? preservedSheet(scene) : renderSheet(state, scene.sheet));
    spread.append(side);
  } else spread.append(picture(scene.art));
  main.append(folio(scene.year), spread);
}

function printPaper(next, patch) {
  if (timer) clearTimeout(timer);
  const second = next === 'afterCompare';
  const finish = () => {
    clearTimeout(timer);
    timer = undefined;
    document.querySelectorAll('.tools button').forEach(item => { item.disabled = false; });
    go(next, {...patch, [second ? 'secondPrinted' : 'firstPrinted']: true, headline: state.headline.trim()});
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
    return;
  }
  document.body.dataset.mode = 'press';
  document.querySelectorAll('.tools button').forEach(item => { item.disabled = true; });
  const view = el('section', 'press-scene');
  const illustration = el('div', 'press-machine');
  illustration.setAttribute('aria-hidden', 'true');
  view.append(el('p', 'kicker', 'Druckwerkstatt'), el('h1', '', 'Der Abzug'), illustration,
    button('Druckanimation überspringen', 'primary', finish));
  main.replaceChildren(folio(second ? '1791' : '1789'), view);
  focusTitle();
  timer = setTimeout(finish, 1850);
}

function focusTitle() {
  const title = main.querySelector('h1');
  if (title) {
    title.tabIndex = -1;
    title.focus({preventScroll: true});
  }
  window.scrollTo(0, 0);
}

function render(focus = false) {
  const key = state.scene;
  const workshop = ['compose','compare'].includes(key);
  main.replaceChildren();
  document.body.dataset.scene = key;
  if (workshop) {
    const year = key === 'compose' ? '1789' : '1791';
    document.body.dataset.mode = 'workshop';
    const bench = renderBench(state, {el, update, go, print: printPaper, source: showSources});
    main.append(folio(year), bench);
  } else {
    const scene = scenes[key](state);
    document.body.dataset.mode = scene.ending ? 'end' : scene.mode;
    renderStory(scene);
  }
  if (focus) focusTitle();
}

document.querySelector('#archive').addEventListener('click', archive);
document.querySelector('#sources').addEventListener('click', () => showSources());
document.querySelector('#save').addEventListener('click', () => saveMenu());
document.querySelector('#close').addEventListener('click', closePanel);
dialog.addEventListener('close', () => {
  if (!dialog.open && returnFocus?.isConnected) returnFocus.focus({preventScroll: true});
});
render();
