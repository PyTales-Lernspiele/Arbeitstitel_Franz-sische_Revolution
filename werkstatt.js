'use strict';

const werkstatt = (() => {
  const belege = [
    {id: 'voice', label: 'Margots Stimme', evidence: 'Vor dem Laden hast du ihre Worte mit der Feder auf deinen Zettel geschrieben. Jetzt geht Margot mit dir Wort für Wort durch.',
      line: '»Geh schon. Ich halte dir den Platz. Aber schreib mir morgen die Stunde gut.«', credit: 'Eine Frau in der Brotschlange'},
    {id: 'ledger', label: 'Der Eintrag im Lohnbuch', evidence: 'Auf der Seite für diesen Tag ist eine Arbeitsstunde abgezogen. Neben der Zahl fehlt ein Vermerk über den Grund.',
      line: 'Im Lohnbuch fehlt an diesem Morgen eine bezahlte Stunde. Der Grund steht nicht dabei.', credit: 'Aus der Lohnrechnung'},
    {id: 'margin', label: 'Elises Randvermerk', evidence: 'Unter dem Eintrag im Lohnbuch hat die Näherin den Platztausch bestätigt. Ob sie die versprochene Stunde später zurückgab, steht dort nicht.',
      line: 'Die Näherin Elise bestätigt, dass die Wäscherin ihren Korb nahm und ihr den Platz hielt.', credit: 'Vom Rand der Lohnrechnung'}
  ];

  const glossen = {
    word: {title: 'Wer steht im Satz?', label: 'Die Bezeichnungen nebeneinandersetzen',
      text: 'Im Beschluss von 1789 stehen die Bürger. Zwei Jahre später setzt Olympe de Gouges die Bürgerinnen ausdrücklich neben sie. Lies die beiden Zeilen einmal laut. Bei welcher hörst du dich selbst mitgenannt?'},
    power: {title: 'Wer macht das Gesetz?', label: 'Beschluss und Forderung unterscheiden',
      text: 'Die Erklärung von 1789 spricht von einem Recht. Olympe de Gouges fordert 1791, dass Bürgerinnen und Bürger an der Gesetzgebung mitwirken sollen. Wer diesen zweiten Satz vorliest, trägt eine Forderung vor. Über ein Wahlrecht für Frauen verfügt sie damit noch nicht.'}
  };

  const stellen = {
    '1789': {
      word: {fr: 'Tous les citoyens', de: 'Alle Bürger',
        note: '„Alle Bürger“ klingt, als wäre Rose mitgemeint. Wer tatsächlich wählen darf, steht in diesem Satz nicht.'},
      power: {fr: 'ont le droit', de: 'haben das Recht',
        note: '„Haben das Recht“ steht in einer von der Nationalversammlung beschlossenen Erklärung. Was macht Olympe de Gouges zwei Jahre später aus diesen drei Wörtern?'}
    },
    '1791': {
      word: {fr: 'toutes les Citoyennes et Citoyens', de: 'Alle Bürgerinnen und Bürger',
        note: 'De Gouges nennt die Bürgerinnen ausdrücklich vor den Bürgern. Lies Rose die beiden Stellen vor. Wo hört sie das Wort „Bürgerinnen“?'},
      power: {fr: 'doivent', de: 'sollen',
        note: '„Sollen“ drückt hier die Forderung von Olympe de Gouges aus. Hat Rose dadurch schon eine Stimme bei der Wahl?'}
    }
  };

  function node(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function control(label, cls, handler) {
    const b = node('button', cls, label);
    b.type = 'button';
    b.addEventListener('click', handler);
    return b;
  }

  function field(legend, hint) {
    const f = node('fieldset', 'bench-step');
    f.append(node('legend', '', legend));
    if (hint) f.append(node('p', 'bench-hint', hint));
    return f;
  }

  const capacity = 10;

  function headline(value) {
    return String(value || '').toLocaleUpperCase('de').replace(/[^A-ZÄÖÜ ]/g, '').slice(0, capacity);
  }

  function sheet(s, kind) {
    const paper = node('article', 'sheet sheet-' + kind);
    const second = kind === 'second';
    const proof = kind === 'proof';
    const title = second ? (glossen[s.reading]?.title || 'Zwei Erklärungen') : proof ? 'BROTMANGEL' : (headline(s.headline).trim() || '…');
    paper.setAttribute('aria-label', (proof ? 'Verworfener Entwurf' : 'Druckblatt') + ' von ' + (second ? '1791' : '1789') + ' · ' + title);
    paper.append(node('p', 'sheet-kicker', second ? 'Paris · 1791' : 'Paris · 1789'), node('h3', 'sheet-title', title));
    const body = node('div', 'sheet-body');
    if (proof) {
      body.append(node('p', 'sheet-line', 'Die Frauen warten geduldig.'));
    } else if (second) {
      if (glossen[s.reading]) {
        documents.forEach(doc => {
          const item = node('section', 'sheet-line');
          const passage = stellen[doc.id][s.reading];
          const words = node('q', 'sheet-original', passage.fr);
          words.lang = 'fr';
          item.append(node('small', 'sheet-credit', doc.id + ' · Historisches Original, Art. VI'), words,
            node('small', 'sheet-credit', 'Eigene deutsche Übersetzung'), node('q', '', passage.de));
          body.append(item);
        });
        body.append(node('small', 'sheet-credit', 'Randglosse der Werkstatt · Spieltext'), node('p', 'sheet-reading', glossen[s.reading].text));
      } else {
        body.append(node('p', 'sheet-empty', 'Die Stelle für deine Randglosse ist noch frei.'));
      }
    } else {
      const selected = belege.filter(b => s.cuts?.includes(b.id));
      selected.forEach(b => {
        const line = node('section', 'sheet-line');
        line.append(node('small', 'sheet-credit', b.credit), node('p', '', b.line));
        body.append(line);
      });
      for (let i = selected.length; i < 2; i++) body.append(node('p', 'sheet-empty', 'Freies Satzfeld'));
    }
    paper.append(body);
    if (!proof && s.signed) paper.append(node('p', 'sheet-sign', 'Gesetzt von ' + s.name));
    paper.append(node('small', 'sheet-origin', second ? 'Fiktives Werkstattblatt · Freier Spieltext mit Quellenzitaten' : 'Fiktives Werkstattblatt · Freier Spieltext'));
    return paper;
  }

  // Ein Tabstopp pro Gruppe. Die tatsächliche Zeilenlänge hängt von der Bildschirmbreite ab.
  function arrowNavigation(group, label) {
    group.setAttribute('role', 'toolbar');
    group.setAttribute('aria-label', label);
    group.addEventListener('focusin', event => {
      for (const key of group.querySelectorAll('button')) key.tabIndex = key === event.target ? 0 : -1;
    });
    group.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const keys = Array.from(group.querySelectorAll('button'));
      const index = keys.indexOf(event.target);
      if (index < 0) return;
      const columns = keys.findIndex(key => key.offsetTop !== keys[0].offsetTop);
      const rowSize = columns < 0 ? keys.length : columns;
      const targets = {
        ArrowLeft: index - 1, ArrowRight: index + 1,
        ArrowUp: index - rowSize, ArrowDown: index + rowSize,
        Home: 0, End: keys.length - 1
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      keys[targets[event.key]]?.focus();
    });
  }

  function typeTools(s, change) {
    const group = field('Die Überschrift setzen', 'Tippe die Fächer an oder schreibe ins Feld. Mit den Pfeiltasten wechselst du das Fach. Zum Tauschen nimm eine gesetzte Letter heraus und wähle eine neue.');
    const label = node('label', 'type-label', 'Überschrift');
    label.htmlFor = 'headline';
    const input = node('input', 'headline-input');
    input.id = 'headline';
    input.type = 'text';
    input.maxLength = capacity;
    input.placeholder = 'z. B. ZEIT';
    input.spellcheck = false;
    input.autocomplete = 'off';
    const stick = node('div', 'stick');
    arrowNavigation(stick, 'Gesetzte Lettern im Winkelhaken');
    const amount = node('span', 'stick-count');
    amount.setAttribute('role', 'status');
    const rack = node('div', 'typecase');
    arrowNavigation(rack, 'Fächer im Setzkasten');

    function sync(value, cursor) {
      input.value = value;
      input.setSelectionRange(cursor, cursor);
      stick.replaceChildren();
      for (let i = 0; i < value.length; i++) {
        const space = value[i] === ' ';
        const tile = control(space ? '·' : value[i], 'sort filled', () => removeAt(i));
        const name = space ? 'Leerraum' : 'Letter ' + value[i];
        tile.setAttribute('aria-label', name + ' an Stelle ' + (i + 1) + ' herausnehmen');
        tile.tabIndex = i === 0 ? 0 : -1;
        stick.append(tile);
      }
      while (stick.childElementCount < capacity) stick.append(node('span', 'sort'));
      const count = value.length + ' / ' + capacity;
      amount.textContent = count + (value.length === capacity ? ' · Der Winkelhaken ist voll.' : ' · Auch ein Leerraum zählt.');
    }

    function set(value, cursor) {
      const clean = headline(value);
      sync(clean, cursor);
      change({headline: clean});
    }

    function removeAt(index) {
      const value = input.value;
      set(value.slice(0, index) + value.slice(index + 1), index);
      const remaining = stick.querySelectorAll('button');
      const next = remaining[index] || remaining[remaining.length - 1] || input;
      next.focus({preventScroll: true});
    }

    function insert(letter) {
      const {value, selectionStart, selectionEnd} = input;
      if (value.length === capacity && selectionStart === selectionEnd) return;
      set(value.slice(0, selectionStart) + letter + value.slice(selectionEnd), selectionStart + 1);
    }

    input.addEventListener('input', () => {
      const prefix = input.value.slice(0, input.selectionStart);
      set(input.value, headline(prefix).length);
    });
    for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ') {
      const key = control(letter, 'type-key', () => insert(letter));
      key.setAttribute('aria-label', 'Letter ' + letter + ' setzen');
      key.tabIndex = rack.childElementCount ? -1 : 0;
      rack.append(key);
    }
    const actions = node('div', 'type-actions');
    actions.append(control('Leerraum', 'quiet', () => insert(' ')),
      control('Letzte Letter herausnehmen', 'quiet', () => {
        const shorter = input.value.slice(0, -1);
        set(shorter, shorter.length);
      }));
    const initial = headline(s.headline);
    sync(initial, initial.length);
    group.append(label, input, stick, amount, rack, actions);
    return group;
  }

  function evidenceTools(s, change) {
    const group = field('Zwei Satzfelder füllen', 'Für zwei Absätze reicht der Bogen. Prüfe alle drei Belege und wähle aus, welche du setzen willst.');
    const note = node('p', 'bench-status');
    note.setAttribute('role', 'status');
    belege.forEach(b => {
      const wrapper = node('label', 'line-choice');
      const input = node('input');
      input.type = 'checkbox';
      input.value = b.id;
      input.checked = s.cuts?.includes(b.id) || false;
      const caption = node('span');
      caption.append(node('strong', '', b.label), node('span', 'evidence-note', b.evidence), node('span', 'setting-copy', b.line));
      input.addEventListener('change', () => {
        const current = s.cuts || [];
        if (input.checked && current.length >= 2) {
          input.checked = false;
          note.textContent = 'Beide Satzfelder sind belegt. Nimm zuerst einen der beiden gesetzten Absätze heraus.';
          return;
        }
        const cuts = input.checked ? [...current, b.id] : current.filter(id => id !== b.id);
        change({cuts});
        note.textContent = cuts.length + ' von 2 Satzfeldern belegt.';
      });
      wrapper.append(input, caption);
      group.append(wrapper);
    });
    note.textContent = (s.cuts?.length || 0) + ' von 2 Satzfeldern belegt.';
    group.append(note);
    return group;
  }

  function signatureTools(s, change) {
    const group = field('Der Namenszug');
    const label = node('label', 'line-choice');
    const box = node('input');
    box.id = 'signed';
    box.type = 'checkbox';
    box.checked = Boolean(s.signed);
    box.addEventListener('change', () => change({signed: box.checked}));
    label.append(box, node('span', '', '„Gesetzt von ' + s.name + '“ unter das Blatt setzen'));
    group.append(label);
    return group;
  }

  function highlight(element, source, words, tag) {
    const start = words ? source.indexOf(words) : -1;
    if (start < 0) element.textContent = source;
    else element.replaceChildren(source.slice(0, start), node(tag, '', words), source.slice(start + words.length));
  }

  function sourceTools(s, api, change) {
    const group = field('Wörter im Original untersuchen', 'Wer ist mit „Bürger“ gemeint? Wähle in beiden Artikeln eine Stelle aus. Die passenden Wörter leuchten auch in der Übersetzung auf.');
    const pair = node('div', 'source-pair');
    documents.forEach(doc => {
      const card = node('section', 'source-card');
      card.dataset.document = doc.id;
      const original = node('blockquote', 'source-quote');
      original.lang = 'fr';
      const translation = node('p', 'source-translation');
      const note = node('p', 'source-note');
      note.setAttribute('aria-live', 'polite');
      const keys = {};

      function show(mode) {
        const passage = stellen[doc.id][mode];
        highlight(original, doc.fr, passage?.fr, 'mark');
        highlight(translation, doc.de, passage?.de, 'strong');
        note.textContent = passage?.note || '';
        Object.entries(keys).forEach(([key, btn]) => btn.setAttribute('aria-pressed', String(mode === key)));
      }

      const controls = node('div', 'mark-tools');
      for (const mode of ['word', 'power']) {
        const words = stellen[doc.id][mode].fr;
        const key = control(words, 'mark-word', () => {
          change({marks: {...s.marks, [doc.id]: mode}});
          show(mode);
        });
        key.lang = 'fr';
        key.dataset.mode = mode;
        keys[mode] = key;
        controls.append(key);
      }
      show(s.marks?.[doc.id]);
      card.append(node('h3', '', doc.title), node('p', 'source-date', doc.id + ' · Art. VI'),
        node('small', 'source-label', 'Historischer Originalwortlaut · Französisch'), original,
        node('small', 'source-label', 'Eigene deutsche Übersetzung'), translation,
        node('small', 'source-label', 'Stelle markieren'), controls, note, control('Ausgabe und Fundstelle', 'quiet', () => api.source(doc.id)));
      pair.append(card);
    });
    group.append(pair);
    return group;
  }

  function readingTools(s, change) {
    const group = field('Eine Randglosse drucken', 'Was sollen deine Leserinnen an den beiden Sätzen untersuchen? Die Wahl bestimmt die Auszüge und den Kommentar auf dem zweiten Blatt.');
    Object.entries(glossen).forEach(([id, g]) => {
      const label = node('label', 'line-choice');
      const radio = node('input');
      radio.type = 'radio';
      radio.name = 'reading';
      radio.value = id;
      radio.checked = s.reading === id;
      radio.addEventListener('change', () => change({reading: id}));
      label.append(radio, node('span', '', g.label));
      group.append(label);
    });
    return group;
  }

  function jumpTo(section) {
    section.tabIndex = -1;
    section.focus({preventScroll: true});
    section.scrollIntoView({block: 'start'});
  }

  function bench(s, api) {
    const second = s.scene === 'compare';
    const kind = second ? 'second' : 'first';
    const panel = node('section', 'bench');
    const grid = node('div', 'bench-grid');
    const tools = node('div', 'bench-tools');
    const preview = node('aside', 'proof');
    const title = node('h2', 'proof-heading', 'Dein Probeabzug');
    title.id = 'proof-heading';
    preview.setAttribute('aria-labelledby', title.id);
    const submit = control(second ? 'Zweites Blatt drucken' : 'Erstes Blatt drucken', 'primary', () => {
      if (!submit.disabled) api.print(second ? 'afterCompare' : 'distribution', {});
    });
    submit.id = 'pull-print';
    const guidance = node('p', 'bench-status');
    guidance.setAttribute('role', 'status');
    const local = {...s};
    const previewPage = node('div', 'proof-page');
    let returnTarget;
    const back = control('Zurück zum Setztisch', 'quiet proof-return', () => jumpTo(returnTarget));
    preview.append(title, previewPage, guidance, submit, back);

    function addStep(step, destination) {
      if (!returnTarget) returnTarget = step;
      const jump = control('Probeabzug ansehen', 'quiet proof-jump', () => {
        returnTarget = step;
        back.textContent = 'Zurück ' + destination;
        jumpTo(title);
      });
      jump.setAttribute('aria-controls', title.id);
      step.append(jump);
      tools.append(step);
    }

    function refresh() {
      previewPage.replaceChildren(sheet(local, kind));
      let missing = '';
      if (second) {
        if (!documents.every(doc => stellen[doc.id][local.marks?.[doc.id]])) missing = 'Markiere in jedem Artikel eine Stelle.';
        else if (!glossen[local.reading]) missing = 'Wähle die Randglosse für dieses Blatt.';
      } else if (!headline(local.headline).trim()) missing = 'Setze eine Überschrift.';
      else if (local.cuts?.length !== 2) missing = 'Belege beide Satzfelder.';
      submit.disabled = Boolean(missing);
      const message = missing || 'Der Satz ist bereit für die Presse.';
      if (guidance.textContent !== message) guidance.textContent = message;
    }

    function change(patch) {
      Object.assign(local, patch);
      api.update(patch);
      refresh();
    }

    const heading = node('header', 'bench-heading');
    heading.append(node('p', 'kicker', 'Druckwerkstatt · ' + (second ? 'Das Wort Bürger' : 'Die verlorene Stunde')),
      node('h1', '', second ? 'Zwei Artikel auf dem Setztisch' : 'Am Setzkasten'));
    panel.append(heading);
    if (second) {
      addStep(sourceTools(local, api, change), 'zu den Artikeln');
      addStep(readingTools(local, change), 'zur Randglosse');
    } else {
      addStep(typeTools(local, change), 'zur Überschrift');
      addStep(evidenceTools(local, change), 'zu den Belegen');
      tools.append(signatureTools(local, change));
    }
    grid.append(tools, preview);
    panel.append(grid);
    refresh();
    return panel;
  }

  return {sheet, bench};
})();

function renderBench(s, api) {
  return werkstatt.bench(s, api);
}

function renderSheet(s, kind) {
  return werkstatt.sheet(s, kind);
}
