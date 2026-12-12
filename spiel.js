'use strict';

const main = document.querySelector('#main');
const dialog = document.querySelector('#panel');
const dialogBody = dialog.querySelector('.dialog-body');
const autoKey = 'pytales:setzerin:3';
const bookmarkKey = autoKey + ':lesezeichen';
const chapterYears = ['1789', '1791', '1793', '1794'];
const captions = [
  'Ein Gespräch auf dem Markt', 'Die Setzerin vor der Presse', 'Vor dem Versammlungssaal', 'Ein Anschlag an der Mauer',
  'Setzkasten und Winkelhaken', 'Adèle liest Rose vor', 'Unter dem Vordach', 'Ninon ruft die Blätter aus',
  'Drei Körbe vor der Bäckerei', 'In der Waschküche', 'Margot und Elise in der Brotschlange',
  'Zwei Leserinnen vor einem Aushang', 'Suppe für das Viertel', 'Heft und Faden am Werkstattfenster'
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
  const page = el('aside', letter.printed ? 'letter correction' : 'letter');
  const credit = letter.printed ? 'Druck · Spieltext' : 'Handschrift · Spieltext';
  page.append(el('p', 'source-label', letter.from), el('p', '', letter.text), el('small', 'hand-note', credit));
  return page;
}

function hoursBook() {
  const back = el('article', 'hours');
  back.append(el('p', 'sheet-kicker', 'Waschküche · November 1793'),
    el('h3', '', 'Roses Stundenbuch'));
  const witnesses = state.cuts.includes('margin');
  const table = el('table');
  const headings = table.createTHead().insertRow();
  for (const text of ['Name', 'Dauer', ...(witnesses ? ['Zeugin'] : [])]) {
    const th = el('th', '', text);
    th.scope = 'col';
    headings.append(th);
  }
  const body = table.createTBody();
  const rows = [
    ['Margot', '1 Stunde', 'Elise'],
    ['Rose', '½ Stunde', 'Margot'],
    ['Elise', state.lise === 'credit' ? '1 Stunde' : '', '']
  ];
  for (const [name, duration, witness] of rows) {
    const row = body.insertRow();
    const th = el('th', '', name);
    th.scope = 'row';
    row.append(th);
    const time = row.insertCell();
    if (duration) {
      const stroke = el('span', duration === '½ Stunde' ? 'tally half' : 'tally');
      stroke.setAttribute('aria-hidden', 'true');
      time.append(stroke, duration);
    } else {
      time.setAttribute('aria-label', 'Noch keine Stunde eingetragen');
    }
    if (witnesses) row.insertCell().textContent = witness;
  }
  let note = 'Der Platz neben Elises Namen ist noch frei.';
  if (state.lise === 'credit') note = 'Von ' + state.name + ' eingetragen. Die nächste Stunde vor dem Brotladen hat Rose übernommen.';
  if (state.lise === 'record') note = 'Elise · »Ich stand für eine Kranke.« Am Freitag stand sie noch einmal an.';
  back.append(table, el('p', 'margin-note', note), el('small', 'hand-note', 'Handschrift auf »' + state.headline + '« · Spieltext'));
  return back;
}

function roseCopy(startOnBack = false) {
  const wrap = el('div', 'rose-copy');
  const front = renderSheet(state, 'first');
  const back = hoursBook();
  const toggle = button('', 'turn-page', () => show(!front.hidden));
  function show(reverse) {
    front.hidden = reverse;
    back.hidden = !reverse;
    toggle.textContent = reverse ? 'Blatt wenden · Zum Druck von 1789' : 'Blatt wenden · Zu Roses Einträgen';
  }
  const sides = el('div', 'leaf');
  sides.setAttribute('aria-live', 'polite');
  sides.append(front, back);
  wrap.append(toggle, sides);
  show(startOnBack);
  return wrap;
}

function preservedSheet(scene) {
  const item = el('div', 'preserved');
  const page = state.scene === 'ledgerEnd' ? roseCopy(true) : renderSheet(state, scene.keep);
  item.append(page, letterCard(scene.letter));
  return item;
}

// Die Papierfassung zeigt Vorder- und Rückseite, auch wenn die Mappe zugeklappt ist.
function printEdition() {
  const pages = el('div', 'edition-print');
  const current = scenes[state.scene]?.(state);
  function page(content, art, label) {
    const section = el('section');
    const head = el('header');
    head.append(illustration(art, ''), el('h2', '', 'Die Setzerin von Paris'), el('span', '', label));
    section.append(head, content);
    pages.append(section);
    return section;
  }
  const first = page(renderSheet(state, 'first'), 10, 'Das Blatt aus der Brotschlange');
  if (current?.letter?.printed) first.append(letterCard(current.letter));
  if (state.lise || state.scene === 'reader') {
    const back = page(hoursBook(), 9, 'Rückseite von Roses Exemplar');
    if (state.scene === 'ledgerEnd') back.append(letterCard(current.letter));
  }
  if (state.secondPrinted) {
    const second = page(renderSheet(state, 'second'), 11, 'Das Rechteblatt');
    if (current?.keep === 'second') second.append(letterCard(current.letter));
    for (const doc of documents) second.append(el('p', 'citation', doc.citation));
  }
  return pages;
}

window.addEventListener('beforeprint', () => {
  if (state.firstPrinted && dialog.open && dialogBody.querySelector('.archive-stack') && !document.querySelector('.edition-print')) {
    document.body.append(printEdition());
  }
});
window.addEventListener('afterprint', () => document.querySelector('.edition-print')?.remove());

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
    const rose = state.scene === 'reader' || Boolean(state.lise);
    if (state.firstPrinted) items.push([state.headline + ' · 1789' + (rose ? ' · Roses Exemplar' : ''), 'first']);
    items.push(['Der erste Entwurf · 1789', 'proof']);
    items.forEach(([label, kind], index) => {
      const fold = el('details');
      fold.open = !current?.keep && index === 0;
      fold.append(el('summary', '', label), rose && kind === 'first' ? roseCopy() : renderSheet(state, kind));
      list.append(fold);
    });
    const letters = [...journey().map(step => step.at), state]
      .map(s => scenes[s.scene]?.(s))
      .filter(scene => scene?.letter && !scene.keep);
    if (letters.length) {
      list.append(button('Briefe nachlesen', 'quiet', () => {
        openPanel('Briefe an ' + state.name, ...letters.map(scene => letterCard(scene.letter)),
          button('Zurück zur Druckmappe', 'quiet', archive));
      }));
    }
    if (state.firstPrinted) list.append(button('Blätter ausdrucken', 'quiet', () => window.print()));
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

// Der Weg ergibt sich aus den schon gespeicherten Wahlen, auch bei älteren Spielständen.
function journey() {
  const steps = [];
  let at = {...fresh(), name: state.name};
  while (at.scene !== state.scene) {
    if (at.scene === 'compose') {
      const {headline, cuts, signed} = state;
      at = {...at, headline, cuts, signed};
      steps.push({at, art: 4, label: '»' + headline + '«' + (signed ? ' · Gesetzt von ' + at.name : ' · Ohne Namenszug')});
      at = {...at, scene: 'distribution', firstPrinted: true};
    } else if (at.scene === 'compare') {
      const {reading, marks} = state;
      at = {...at, reading, marks};
      steps.push({at, art: 11, label: reading === 'word' ? 'Wer steht im Satz?' : 'Wer macht das Gesetz?'});
      at = {...at, scene: 'afterCompare', secondPrinted: true};
    } else {
      const scene = scenes[at.scene](at);
      const chosen = scene.choices.find(choice =>
        Object.entries(choice.set || {}).every(([key, value]) => state[key] === value)
      ) || scene.choices[0];
      if (!chosen) break;
      if (scene.choices.length > 1 || scene.letter) {
        steps.push({at, art: at.scene === 'reader' ? 9 : scene.art, label: chosen.label});
      }
      at = {...at, ...chosen.set, scene: chosen.target};
    }
  }
  return steps;
}

function showJourney() {
  const list = el('div', 'journey');
  for (const {at, art, label} of journey().reverse()) {
    const item = button('', 'journey-step', () => {
      const resume = button('Ab hier neu spielen', 'primary', () => {
        state = at;
        closePanel();
        go(at.scene);
      });
      openPanel('Zurück zu dieser Stelle?', el('h3', '', locationOf(at)),
        el('p', '', 'Du kannst hier neu entscheiden. Die späteren Entscheidungen im automatischen Spielstand entfallen.'),
        resume, button('Zurück zum Spielweg', 'quiet', showJourney));
    });
    const text = el('span');
    text.append(el('strong', '', locationOf(at)), el('span', '', label));
    item.append(illustration(art, ''), text);
    list.append(item);
  }
  openPanel('Dein Spielweg', el('p', 'current-place', 'Jetzt geöffnet · ' + locationOf(state)),
    el('p', '', 'Wähle eine frühere Stelle, um von dort aus einen anderen Weg zu spielen.'), list);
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
  const chapter = 'Kapitel ' + (index + 1) + ' von 4';
  row.append(el('span', '', 'Paris · ' + year));
  if (state.scene === 'queue' || document.body.dataset.mode === 'press') {
    row.append(el('span', '', chapter));
  } else {
    row.append(button(chapter + ' · Spielweg', 'waypoint', showJourney));
  }
  return row;
}

function illustration(index, alt = captions[index]) {
  const img = el('img');
  img.src = 'bilder/szene-' + index + '.webp';
  img.width = img.height = 619;
  img.alt = alt;
  return img;
}

function picture(index) {
  const figure = el('figure', 'scene-art');
  const img = illustration(index);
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
      button('Eine frühere Entscheidung ändern', 'choice', showJourney),
      button('Von vorn beginnen', 'quiet', confirmRestart));
  }
  controls.append(choices);
  const record = scholarship.find(source => source.scenes?.includes(state.scene));
  if (record) {
    const showRecord = () => openPanel('Zur Geschichte', sourceCard(record, false),
      button('Alle Quellen', 'quiet', () => showSources()));
    controls.append(button(record.question, 'source-question', showRecord));
  }
  if (state.scene === 'parcel') {
    controls.append(button('Roses Eintrag nachlesen', 'source-question', () =>
      openPanel('Das Stundenblatt', roseCopy(true))));
  }
  article.append(controls);
  spread.append(article);
  if (scene.keep || scene.sheet) {
    const side = el('aside', 'exhibit');
    side.append(el('h2', 'proof-heading', scene.keep ? 'Dein aufgehobenes Blatt' : 'Dein Druckblatt'));
    if (scene.keep) side.append(preservedSheet(scene));
    else if (state.scene === 'reader') side.append(roseCopy());
    else side.append(renderSheet(state, scene.sheet));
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
    const bench = renderBench(state, {update, print: printPaper, source: showSources});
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
  if (dialog.open) return;
  dialogBody.replaceChildren();
  if (returnFocus?.isConnected) returnFocus.focus({preventScroll: true});
});
render();
