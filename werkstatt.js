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
      word: [/tous les citoyens/i, 'Der Satz nennt die Bürger. Am Wort allein ist noch nicht abzulesen, wer tatsächlich wählen darf.'],
      power: [/ont le droit/i, '„Haben das Recht“ steht in einer von der Nationalversammlung beschlossenen Erklärung. Die Bedingungen für das Wahlrecht muss man an anderer Stelle nachlesen.']
    },
    '1791': {
      word: [/toutes les citoyennes et citoyens/i, 'Hier stehen die Bürgerinnen ausdrücklich vor den Bürgern. De Gouges greift den älteren Artikel bis in den Satzbau hinein auf.'],
      power: [/doivent/i, '„Sollen“ steht hier in der veröffentlichten Forderung von Olympe de Gouges. Ob die Angesprochenen dieses Recht ausüben können, steht auf einem anderen Blatt.']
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

  function headline(value) {
    return String(value || '').toLocaleUpperCase('de').replace(/[^A-ZÄÖÜ ]/g, '').slice(0, 10);
  }

  function excerpt(doc, mode) {
    return doc.fr.match(stellen[doc.id][mode][0])?.[0] || doc.fr;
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
          const words = node('q', 'sheet-original', excerpt(doc, s.reading));
          words.lang = 'fr';
          item.append(node('small', 'sheet-credit', doc.id + ' · Historisches Original, Art. VI'), words);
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

  function typeTools(s, change) {
    const group = field('Die Überschrift setzen', 'Zehn Lettern passen in den Winkelhaken. Tippe auf die Fächer oder schreibe direkt ins Feld. Auch ein Leerraum braucht Platz.');
    const label = node('label', 'type-label', 'Überschrift');
    label.htmlFor = 'headline';
    const input = node('input', 'headline-input');
    input.id = 'headline';
    input.type = 'text';
    input.maxLength = 10;
    input.placeholder = 'z. B. ZEIT';
    input.spellcheck = false;
    input.autocomplete = 'off';
    const stick = node('div', 'stick');
    stick.setAttribute('aria-hidden', 'true');
    const amount = node('span', 'stick-count');
    const rack = node('div', 'typecase');
    rack.setAttribute('role', 'group');
    rack.setAttribute('aria-label', 'Fächer im Setzkasten');

    function sync(value) {
      input.value = value;
      stick.replaceChildren();
      for (let j = 0; j < 10; j++) stick.append(node('span', j < value.length ? 'sort filled' : 'sort', value[j] || ''));
      amount.textContent = value.length + ' / 10 Lettern';
    }

    function set(value) {
      const clean = headline(value);
      const cursor = input.selectionStart;
      sync(clean);
      if (document.activeElement === input && cursor !== null) input.setSelectionRange(cursor, cursor);
      change({headline: clean});
    }

    input.addEventListener('input', () => set(input.value));
    for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ') {
      const key = control(letter, 'type-key', () => set(input.value + letter));
      key.setAttribute('aria-label', 'Letter ' + letter + ' setzen');
      rack.append(key);
    }
    const actions = node('div', 'type-actions');
    actions.append(control('Leerraum', 'quiet', () => set(input.value + ' ')), control('Letzte Letter herausnehmen', 'quiet', () => set(input.value.slice(0, -1))));
    sync(headline(s.headline));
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

  function sourceTools(s, api, change) {
    const group = field('Wörter im Original untersuchen', 'Welche Wörter bezeichnen Personen? Welche beschreiben, was ihnen zusteht? Markiere in beiden Artikeln eine Stelle. Du kannst jede Markierung wechseln.');
    const pair = node('div', 'source-pair');
    documents.forEach(doc => {
      const card = node('section', 'source-card');
      card.dataset.document = doc.id;
      const original = node('blockquote', 'source-quote');
      original.lang = 'fr';
      const note = node('p', 'source-note');
      note.setAttribute('aria-live', 'polite');
      const keys = {};

      function show(mode) {
        original.replaceChildren();
        if (mode && stellen[doc.id][mode]) {
          const words = excerpt(doc, mode);
          const at = doc.fr.indexOf(words);
          original.append(doc.fr.slice(0, at), node('mark', '', words), doc.fr.slice(at + words.length));
          note.textContent = stellen[doc.id][mode][1];
        } else {
          original.textContent = doc.fr;
          note.textContent = '';
        }
        Object.entries(keys).forEach(([key, btn]) => btn.setAttribute('aria-pressed', String(mode === key)));
      }

      const controls = node('div', 'mark-tools');
      for (const mode of ['word', 'power']) {
        const words = excerpt(doc, mode);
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
        node('small', 'source-label', 'Eigene deutsche Übersetzung'), node('p', 'source-translation', doc.de),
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

  function bench(s, api) {
    const second = s.scene === 'compare';
    const kind = second ? 'second' : 'first';
    const panel = node('section', 'bench');
    const grid = node('div', 'bench-grid');
    const tools = node('div', 'bench-tools');
    const preview = node('aside', 'proof');
    const title = node('h3', 'proof-heading', 'Dein Probeabzug');
    const submit = control(second ? 'Zweites Blatt drucken' : 'Erstes Blatt drucken', 'primary', () => {
      if (!submit.disabled) api.print(second ? 'afterCompare' : 'distribution', {});
    });
    submit.id = 'pull-print';
    const guidance = node('p', 'bench-status');
    guidance.setAttribute('role', 'status');
    const local = {...s};
    const previewPage = node('div', 'proof-page');
    preview.append(title, previewPage, guidance, submit);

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
    if (second) tools.append(sourceTools(local, api, change), readingTools(local, change));
    else tools.append(typeTools(local, change), evidenceTools(local, change), signatureTools(local, change));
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
