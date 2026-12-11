/* Figuren, Gespräche, Briefe und Werkstattblätter sind für das Spiel geschrieben. */
const scenes = {
  queue: () => ({
    year: '1789', place: 'September · Vor dem Bäckerladen', title: 'Eine Stunde Brot', art: 10, mode: 'street',
    paragraphs: [
      'Der Laden ist noch zu. Vor dir wechselt ein Korb die Hand. Elise, die Näherin, muss an ihren Tisch zurück. Margot, die Wäscherin aus deinem Hof, nimmt ihr den Korb ab.',
      '»Geh schon. Ich halte dir den Platz. Aber schreib mir morgen die Stunde gut.«',
      'Elise nickt und läuft. In deiner Schürze steckt ein Zettel für die Druckerei deiner Tante. Du drehst ihn um. Wenn du heute nur einen Satz setzen dürftest, dann diesen. Margot sieht die Feder. »Und wer bringt mir das nachher zu lesen? Wie heißt du?«'
    ],
    choices: [
      {label: 'Margot den Zettel zum Gegenlesen hinhalten', target: 'evening', set: {promise: 'read'}},
      {label: 'Ihr den ersten Abzug in der Werkstatt versprechen', target: 'evening', set: {promise: 'proof'}}
    ]
  }),

  evening: s => ({
    year: '1789', place: 'Am selben Abend · Bei der Witwe Morel', title: 'Wer wartet geduldig?', art: 1, mode: 'workshop',
    paragraphs: [
      s.promise === 'read'
        ? 'Schon vor dem Laden hat Margot mit dem Nagel auf dein »morgen« getippt. Dieses Wort sei wichtig. Am Abend kommt sie, um es in den Lettern wiederzufinden.'
        : 'Margot hat sich die Adresse mit einem Tintenstrich auf die Manschette geschrieben. Jetzt steht sie auf der Schwelle und verlangt den versprochenen Abzug.',
      '»' + s.name + ', lies ihr vor«, sagt deine Tante. Seit dem Tod ihres Mannes führt sie den Laden. Du hilfst ihr am Setzkasten. Für deine erste eigene Meldung hat sie dir ein Stück von einem Bogen eingeräumt. Deinen Text hast du schon so schön kurz gekriegt.',
      '»Die Frauen warten geduldig.« Beim Vorlesen hörst du zum ersten Mal, wie zufrieden das klingt. Margot zieht den Abzug unter deiner Hand weg. »Wo ist Elise? Wo ist mein Morgen? Beim Waschen schreibt mir keiner die Stunde auf, die ich beim Bäcker stehe.«',
      'Sie legt den Auszug aus ihrem Lohnbuch neben den Zettel. Elise hat am Rand bestätigt, dass Margot für sie stehen blieb. Du reichst Margot deinen Stuhl. Sie bleibt stehen, bis du die erste Letter aus der Zeile hebst.'
    ],
    choices: [{label: 'Mit Margots Belegen neu setzen', target: 'compose'}]
  }),

  distribution: s => ({
    year: '1789', place: 'Am nächsten Morgen · Vor der Presse', title: 'Wem gibst du den Stapel?', art: 4, mode: 'workshop', sheet: 'first',
    paragraphs: [
      'Ein Rest Farbe sitzt in deiner Daumenfalte. Du ziehst »' + s.headline + '« vom Trockenbrett und liest Margot vor.',
      !s.cuts.includes('voice')
        ? 'Sie wartet auf den Satz mit dem »morgen«. Du musst bis zum unteren Rand lesen, ehe sie glaubt, dass er fehlt. »Den weiß ich auch ohne deine Lettern«, sagt sie und nimmt ihr Exemplar.'
        : !s.cuts.includes('ledger')
          ? 'Bei »morgen« fällt sie ein. Es tut gut, euren Satz mit zwei Stimmen zu hören. Das Lohnbuch steckt sie wieder ein. »Was mich das Warten kostet, musst du den Leuten jetzt selber sagen.«'
          : 'Margot fährt erst unter ihren Worten, dann unter der verlorenen Lohnstunde entlang. »Und wer weiß jetzt noch, dass Elise den Korb wirklich dagelassen hat?« Du gibst ihr das Papier mit Elises Bestätigung zurück.',
      'Ninon verkauft Lieder und Nachrichten auf der Straße. Sie will den Stapel unter den Arm nehmen, solange die Leute beim Bäcker stehen. Adèle schreibt gegen Geld Briefe und Eingaben. Sie hat am Fenster der Schreibstube einen Nagel für ein Belegstück freigemacht. Für beide reichen die Abzüge heute kaum.'
    ],
    choices: [
      {label: 'Mit Ninon hinausgehen und selbst berichten', target: 'streetSale', set: {route: 'street'}},
      {label: 'Mit Adèle in der Schreibstube eine Eingabe aufnehmen', target: 'petitionTable', set: {route: 'petition'}}
    ]
  }),

  streetSale: s => ({
    year: '1789', place: 'September · An den Hallen', title: 'Der Ruf der Verkäuferin', art: 7, mode: 'street',
    paragraphs: [
      'Ninon stülpt den Kragen nach außen, damit die Bögen beim Rufen nicht über die nasse Wolle streifen. »' + s.headline + '!« Zwei Jungen rufen das Wort zurück, als wäre es ihr eigenes. Auf einmal hörst du, was deine Zeile draußen taugt.',
      'Rose, die den Waschkessel heizt, will wissen, was unter der großen Schrift steht. Ihr Kleingeld reicht noch für Zunder. »Lies es mir vor.« Ninon hakt ihren Arm bei dir ein. »Wenn du hier allen vorliest, verdiene ich mit dem Rest heute nichts.«',
      'Der Butterhändler neben euch schiebt seine Waage beiseite. Platz für ein offenes Blatt wäre da.'
    ],
    choices: [
      {label: 'Auf die Kiste steigen und Rose das Blatt vorlesen', target: 'streetInquiry', set: {bargain: 'aloud'}},
      {label: 'Rose dein eigenes Exemplar geben und weiterverkaufen', target: 'streetInquiry', set: {bargain: 'gift'}}
    ]
  }),

  streetInquiry: s => ({
    year: '1789', place: 'September · Zwischen Laden und Hof', title: 'Drei Körbe vor der Tür', art: 8, mode: 'street',
    paragraphs: [
      s.bargain === 'aloud'
        ? 'Du steigst von der Kiste. Eine Frau hat im Zuhören den Anfang der Schlange aus den Augen verloren. Rose zeigt ihr den Korb und erbittet das Blatt für die Waschküche. Du gibst ihr das Vorleseexemplar. Ninon zählt unterdessen den Erlös. Für dein Vorlesen hat ihr keiner etwas in die Hand gedrückt.'
        : 'Rose steckt dein Exemplar in die Schürze. Als du mit Ninon von der nächsten Ecke zurückkommst, steht sie vor drei leeren Körben. »Die gehören nicht alle mir«, sagt sie.',
      'Ninon deutet auf die Körbe. »Drei Körbe und drei Frauen, die heute ihren Lohn verlieren. Das versteht jeder!« Du hast selbst erst lernen müssen, was zwischen einem Korb und einer bezahlten Stunde liegt. Noch kannst du eine Frage stellen, bevor die Tür aufgeht.'
    ],
    choices: [
      {label: 'Die Bäckerin fragen, was sie von ihrem Fenster aus zählen kann', target: 'streetReading', set: {witness: 'counter'}},
      {label: 'Mit Rose warten und bei jedem Korb nach der Besitzerin fragen', target: 'streetReading', set: {witness: 'baskets'}}
    ]
  }),

  petitionTable: s => ({
    year: '1789', place: 'September · In der Schreibstube', title: 'Die Stelle für das Kreuz', art: 5, mode: 'workshop',
    paragraphs: [
      'Adèle hat eine Schale mit Sand zum Trocknen der Tinte. Für jeden Brief kommt eine Prise heraus. Wenn der Topf abends noch voll ist, hat sie schlecht verdient. Heute diktiert ihr Rose, die Heizerin aus der Wäscherei, eine Eingabe an die Stadt. Du sollst den Abzug dazulegen.',
      '»Wenn ihr über die Versorgung beratet, hört zuerst die an, die vor dem Laden warten«, sagt Rose. Adèle liest zurück, setzt dann einen Strich für die Namen. Rose macht ein Kreuz. Sie will selbst erzählen, weshalb es da steht.',
      '»Eine Abschrift für Rose kostet mich den nächsten Brief«, sagt Adèle leise zu dir. »Du kannst ihr alles vorlesen. Oder du kannst dich hinsetzen und für sie abschreiben.«'
    ],
    choices: [
      {label: 'Die Eingabe am Fenster öffentlich zurücklesen', target: 'petitionMeeting', set: {bargain: 'window'}},
      {label: 'Rose eine eigene Abschrift samt Kreuz anfertigen', target: 'petitionMeeting', set: {bargain: 'copy'}}
    ]
  }),

  streetReading: s => ({
    year: '1791', place: 'Herbst · Unter dem Vordach', title: 'Ein Wort, das sich rufen lässt', art: 6, mode: 'street',
    letter: {from: 'Ninon an die Werkstatt', text: 'Liebe ' + s.name + ', zwei Herbste habe ich deinen Brotzettel schon im Kasten. Komm mit trockenen Schuhen. Wir lesen heute unter dem Vordach. Ninon'},
    paragraphs: [
      s.witness === 'counter'
        ? 'Ninon hat auf den Boden ihres Kastens deinen Bericht von damals geklebt. Die Bäckerin konnte am Fenster die verkauften Laibe zählen. Ob jemand dadurch Lohn verlor, konnte sie von drinnen nicht sehen. Heute, sagt Ninon, schreie sie nur noch Zahlen, für die sie den Namen einer Zeugin habe.'
        : 'Die drei Körbe hast du damals in dein Heft gezeichnet. Einer gehörte einer Kranken. Ein anderer war für zwei Schwestern, die sich beim Nähen und Anstehen ablösten. »Drei Körbe, das kann eine ganze Straße sein«, ruft Ninon inzwischen. Du erkennst deinen kleinen Bericht in ihrem Ruf wieder.',
      'Ein Mann liest unter dem Vordach aus der Erklärung von 1789. Sobald er Luft holt, ruft Ninon das französische Wort für Bürger in die nächste Gasse. Ein Mädchen fragt, wie es heißt, wenn die Mutter gemeint ist. Der Mann ist schon eine Zeile weiter.',
      'Ninon steigt herunter. In ihrem Kasten liegt ein neuer Text von Olympe de Gouges. »Ein einziges Wort zum Ausrufen«, sagt sie. »Das musst du mir heraussuchen. Eine Erklärung in der Länge einer Predigt hört auf der Straße kein Mensch.«'
    ],
    choices: [{label: 'Die beiden Texte in der Werkstatt nebeneinanderlegen', target: 'compare'}]
  }),

  petitionMeeting: s => ({
    year: '1791', place: 'Herbst · Vor dem Versammlungssaal', title: 'Ein Satz für das Protokoll', art: 2, mode: 'reading',
    letter: {from: 'Adèle an die Werkstatt', text: 'Liebe ' + s.name + ', erinnerst du dich an Roses Kreuz unter der Eingabe? Seit zwei Jahren setzt sie es selbst. Heute will sie wissen, was nach dem Abgeben mit ihrem Namen geschieht. Komm zur Sektion. Adèle'},
    paragraphs: [
      s.bargain === 'window'
        ? 'Rose kann die ganze Eingabe noch aufsagen. So oft hat sie den Satz vom Fenster weitererzählt. In der Falte ihrer Schürze liegt euer Belegblatt. Adèle hatte es ein zweites Mal für sie erbeten.'
        : 'Rose hat deine Abschrift aus der Schürze gezogen. Darin steckt auch der Beleg für ihre Eingabe, euer alter Brotzettel. Das Kreuz ist mit so kurzen Strichen gemacht, dass der Sand in der Tinte hängen blieb.',
      'Auf dem Flur wartet ein Mann, der im Saal für die Eingabe sprechen will. Er liest Rose ihren Satz vor. In seinem Mund klingt er ordentlich und fremd. Bei der Abstimmung hat Rose selbst keine Stimme.',
      'Auf Adèles Knie liegt jetzt noch ein zweites Papier. Olympe de Gouges hat den Rechten von 1789 eine Erklärung der Rechte der Frau und Bürgerin gegenübergestellt. »Gib mir eine Zeile, die ich dem Mann mit hineingeben kann«, bittet Adèle. Rose zieht ihn am Ärmel, ehe die Tür zufällt.'
    ],
    choices: [{label: 'Beide Erklärungen für Adèles Abschrift prüfen', target: 'compare'}]
  }),

  afterCompare: s => ({
    year: '1791', place: 'Herbst · Am Lesetisch', title: 'Was unten am Rand steht', art: 11, mode: 'reading', sheet: 'second',
    paragraphs: [
      s.route === 'street'
        ? 'Ninon liest die neue Randzeile mit dem Finger unter den Wörtern. Unter dem Vordach richtet sie sich so auf wie zum Rufen. Das Mädchen vom Morgen schlüpft unter ihrem Ellbogen hindurch.'
        : 'Adèle bringt das frische Blatt bis vor den Saal. Der Mann mit der Eingabe will es gleich mitnehmen. Adèle fasst das Papier an der anderen Ecke. »Warte, bis Rose es gelesen hat.«',
      s.reading === 'word'
        ? '»Bürgerin«, liest ' + (s.route === 'street' ? 'das Mädchen' : 'Rose') + '. »Da käme ich ja vor.« Die Endung wird mit einem Fingernagel unterstrichen. Ob sie auch mit abstimmen darf, fragt erst die Nächste. Dafür müsst ihr das Blatt noch einmal von oben lesen.'
        : '»Also verlangt sie das erst«, sagt ' + (s.route === 'street' ? 'das Mädchen' : 'Rose') + '. Der Finger wandert vom Datum des einen Textes zum Datum des anderen. Wer die Frau im Wortlaut sucht, muss weiter oben anfangen. Dein Rand hat nur für den einen Hinweis gereicht.',
      'Rose will das Blatt mit in die Waschküche nehmen. »Wenn ich da Bürgerin sein soll, dann will ich auch etwas zu sagen haben, wenn wir die Zeit verteilen.« Du weißt nicht recht, welche Zeit sie meint. Sie verspricht, dir ihre Rechnung zu zeigen.'
    ],
    choices: [{label: 'Rose um ihre Rechnung bitten', target: s.route === 'street' ? 'streetReturn' : 'petitionReturn'}]
  }),

  streetReturn: s => ({
    year: '1793', place: 'November · Neben dem Brotstand', title: 'Ein Blatt, das keiner kaufen kann', art: 8, mode: 'street',
    letter: {from: 'Rose an ' + s.name, text: 'Deine Rechnung liegt bereit, seit die Blätter draußen wieder gelb geworden sind. Frag Ninon nach dem alten Korb. Rose'},
    paragraphs: [
      'Ninons Korb hat jetzt Lederriemen. Sie schnallt ihn zu, als eine Kundin nach dem Blatt mit den Frauenrechten fragt. Seit Ende Oktober hat der Konvent die politischen Frauenklubs verboten. Wenn eine im Gedränge den ganzen Text hören will, gehen sie damit in die Waschküche.',
      'Rose steht neben der Brotschlange. Sie verkauft hier gar nichts. Trotzdem geht jede Zweite zu ihr, sagt eine Zahl, wartet, bis Rose nickt, und geht.',
      s.signed
        ? '»Ist das die ' + s.name + ' von unten auf dem Blatt?« Eine Frau hält dich für diejenige, die die Stunden abrechnet. Ninon will sie schon fortschicken. Du antwortest selbst.'
        : '»Hast du das ausgerechnet, Ninon?« Auf eurem Blatt steht dein Name nicht. Weil sie es verkauft hat, fragen die Frauen die Verkäuferin. Du schiebst dich neben sie.'
    ],
    choices: [{label: 'Rose um einen Blick unter das gefaltete Blatt bitten', target: 'reader'}]
  }),

  petitionReturn: s => ({
    year: '1793', place: 'November · Am Tisch der Schreiberin', title: 'Eingang ohne Nummer', art: 1, mode: 'workshop',
    letter: {from: 'Rose an ' + s.name, text: 'Du hast nach der Rechnung gefragt. Jetzt trägt Adèle mir eine Stunde aus. Ich bringe ihr das alte Papier morgen vorbei. Rose'},
    paragraphs: [
      'Bei Adèle ist kein Platz zum Sitzen. Auf der Bank liegen Abschriften für einzelne Frauen. Seit der Konvent Ende Oktober die politischen Frauenklubs verboten hat, suchen manche hier nach denen, mit denen sie früher im Klub reden konnten. Für eine gemeinsame Sache braucht Adèle inzwischen einen ganzen Nachmittag.',
      'Rose nimmt ihre Schürze ab, setzt sich auf die Tischkante und legt ein klein gefaltetes Blatt auf den Sandtopf. »Meine Eingabe? Die liegt wohl in irgendeinem Schrank. Mit dem Beleg hier habe ich jeden Freitag zu tun.«',
      s.signed
        ? 'Adèle dreht das Päckchen um. »Unten steht ' + s.name + '. Also zu dir, falls sich eine beschweren will?« Du siehst Rose an. Die wartet schon lange darauf, dass du diese Frage stellst.'
        : 'Auf der letzten Falte ist die Stelle leer, an der deine Signatur hätte stehen können. »Die Frauen halten mich für die Verfasserin«, sagt Adèle. Sie schiebt den Sandtopf zu dir herüber.'
    ],
    choices: [{label: 'Rose fragen, was sie jeden Freitag einträgt', target: 'reader'}]
  }),

  reader: s => ({
    year: '1793', place: 'November · Am Waschkessel', title: 'Die andere Seite', art: 5, mode: 'reading', sheet: 'first',
    paragraphs: [
      'Rose faltet »' + s.headline + '« auseinander. Auf der Rückseite stehen Namen und Striche. Ein langer Strich für eine Stunde am Brotladen, ein kurzer für eine halbe. Die Frauen aus der Waschküche und den Höfen ringsum lösen einander ab. Wer schon gewartet hat, kann beim nächsten Mal weiterarbeiten. Du wolltest erzählen, was ein Morgen kosten kann. Rose hat ein Stundenbuch aus deinem Bericht gemacht.',
      !s.cuts.includes('ledger')
        ? '»Was heißt hier überhaupt eine Stunde?«, hatte die Erste gefragt. Rose zeigt die Abdrücke von drei wieder ausradierten Strichen. Ohne die Lohnzeile im Druck mussten sie selbst aushandeln, wie viel ein Vormittag gelten soll.'
        : !s.cuts.includes('margin')
          ? '»An deinem Blatt sehe ich den Verdienstausfall«, sagt Rose. »Aber wenn zwei Verschiedenes sagen, wem soll ich glauben?« Von Elises Bestätigung, die du damals weggelegt hast, hat sie heute zum ersten Mal gehört.'
          : '»Ich hatte die Lohnzeile und Elises Bestätigung«, sagt Rose. »Also habe ich zwei Spalten gemacht. Dauer und Zeugin. Dass auch eine bloß ihr Wort geben kann, kam mir erst später in den Sinn.«',
      'Neben dem Namen der Näherin Elise ist das Papier blank. Damals hatte Margot ihren Korb gehalten. Diesmal hat Elise für eine kranke Nachbarin gewartet. Die Kranke kann es nicht bestätigen. Jetzt soll Elise gleich wieder anstehen. Rose drückt dir den Stift in die Hand. »Würdest du ihr eine Stunde gutschreiben? Unter deinem eigenen Blatt?«'
    ],
    choices: [
      {label: 'Elise die Stunde auf ihr Wort gutschreiben', target: 'parcel', set: {lise: 'credit'}},
      {label: 'Elises eigenen Satz neben die offene Zeile schreiben', target: 'parcel', set: {lise: 'record'}}
    ]
  }),

  parcel: s => ({
    year: '1794', place: 'Im Sommer · Am offenen Werkstattfenster', title: 'Was ins Heft kommt', art: 13, mode: 'workshop',
    letter: {from: 'Margot an ' + s.name, text: 'Liebe ' + s.name + ', Rose hat ein richtiges Heft für die Stunden genäht. Der alte Zettel kann zu dir zurück. Ich komme heute vor Feierabend. Lass diesmal noch Platz. Margot'},
    paragraphs: [
      s.lise === 'credit'
        ? 'Du erkennst deine Handschrift. Für die Stunde, die du Elise gutgeschrieben hast, ist im letzten November Rose selbst eingesprungen. Ihr ist dafür ein Morgen am Kessel entgangen. In ihrem neuen Heft lässt sie die Wartende die Stunden selbst ansagen.'
        : '»Ich stand für eine Kranke«, hast du im November neben die leere Zeile geschrieben. Elise musste noch einmal warten. Aber sie las den Frauen selbst vor, warum neben ihrem Namen ein ganzer Satz stand. Im neuen Heft hat Rose eine Spalte für solche Sätze freigelassen.',
      s.route === 'street'
        ? 'Ninon bringt die alte Kiste von der Straßenecke herein. Die Scharniere sind hin. Du kannst dir aus dem Holz zwei steife Deckel schneiden, um ein Blatt dazwischen aufzuheben.'
        : 'Adèle hat von einem Auftrag ein Stück festen Karton übrig. Sie schneidet dir einen Umschlag. »Den Titel auf dem Rücken«, sagt sie, »den kannst du dir diesmal bis zum Schluss aufsparen.«',
      'Margot legt drei Dinge auf die Bank. Ihren ersten Abzug von 1789. Roses viel benutztes Exemplar. Und den Vergleich der beiden Erklärungen von 1791. Sie setzt sich jetzt auf den Stuhl, den sie beim ersten Mal stehen ließ.'
    ],
    choices: [
      {label: 'Margot eine Berichtigung für ihren Abzug diktieren lassen', target: 'correctionEnd', set: {kept: 'correction'}},
      {label: 'Rose bitten, dir ihr altes Stundenblatt zu überlassen', target: 'ledgerEnd', set: {kept: 'ledger'}},
      {label: 'Einen Brief für später ins Rechteblatt falten', target: 'lettersEnd', set: {kept: 'letter'}}
    ]
  }),

  correctionEnd: s => ({
    year: '1794', place: 'Am Setzkasten', title: 'Margots Nachschrift', art: 4, mode: 'workshop', ending: 'Die Berichtigung', keep: 'first',
    paragraphs: [
      '»Nimm mein Exemplar«, sagt Margot. »Ich will auf die Vorderseite.« Sie schaut dir beim Setzen zu und sagt jedes Wort noch einmal, sobald du es im Winkelhaken hast. Auf einem schmalen Streifen zieht ihr die Berichtigung ab und klebt sie an den alten Rand.',
      s.route === 'street'
        ? 'Ninon liest die Nachschrift an der Ecke vor. Sie kommt mit dem halben Stapel Lieder zurück. Für ihren eigenen Ruf ist der beste Augenblick vorbei. Die letzte Zuhörerin hilft ihr, den Korb nach Hause zu tragen.'
        : 'Adèle legt ihrer nächsten Abschrift den Streifen bei und trägt ihn selbst vor die Tür des Saals. Für die Zeit schuldet ihr niemand Schreibgeld. Diesmal lässt sie auf der Rechnung die Stunde stehen.',
      'In deinem Umschlag liegt nun Margots erster Abzug. Wenn du ihn glattstreichst, bleibt der angeklebte Streifen ein wenig aufgerichtet. Dort fasst du ihn an.'
    ],
    letter: {from: 'Margots Nachschrift auf dem erhaltenen Abzug', text: 'Ich habe Elise den Platz gehalten. Morgen hätte ich auf sie zählen müssen. Fragt sie auch, ob sie kommen konnte. Margot'},
    choices: []
  }),

  ledgerEnd: s => ({
    year: '1794', place: 'In der Waschküche', title: 'Ein Blatt voller Stunden', art: 9, mode: 'reading', ending: 'Das Stundenbuch', keep: 'first',
    paragraphs: [
      'Rose bläst den Sand von der letzten Zeile. »Vorn ist es deins. Hinten gehört es uns. Heb es so auf, dass man es wenden kann.« Ihr nehmt es mit in die Waschküche. Jede, die einen Strich gemacht hat, darf ihn erklären, bevor das Blatt in deinen Umschlag kommt.',
      s.lise === 'credit'
        ? 'Elise zeigt, wo deine Hand ihr die Stunde gutgeschrieben hat. Rose zeigt den kleinen Brandfleck, an dem sie das Blatt mit den nassen Händen der nächsten Heizerin gab. Sie musste ja an Elises Stelle nach dem Brot sehen.'
        : 'Elise sagt ihren Satz über die Kranke noch einmal. Das zweite Warten hat sie einen weiteren Morgen gekostet. Ihr Finger verdeckt dabei die gedruckte Überschrift. Alle schauen auf ihre Hand.',
      'Du nähst das Blatt nur an einer Kante ein. Es lässt sich links und rechts lesen. Am unbekleckten Rand steht in deiner kleinen Schrift das Wort, das auf deinem ersten Entwurf fehlte.'
    ],
    letter: {from: 'Die Rückseite von Roses Exemplar', text: s.lise === 'credit' ? 'Elise | eine Stunde gut. Vertretung übernommen von Rose. Am Rand steht von deiner Hand »morgen«.' : 'Elise | Ich stand für eine Kranke. Zweiter Gang am Freitag. Am Rand steht von deiner Hand »morgen«.'},
    choices: []
  }),

  lettersEnd: s => ({
    year: '1794', place: 'Am offenen Fenster', title: 'Der Brief in der Falte', art: 13, mode: 'reading', ending: 'Der aufgehobene Brief', keep: 'second',
    paragraphs: [
      'Du faltest das Blatt von 1791 um ein leeres Stück Papier. Es hat dieselbe Breite wie Margots erster Zettel. Rose fragt, für wen der Brief ist. »Für das Mädchen, das uns einmal fragt, wer unter der großen Überschrift fehlte.«',
      'Margot diktiert den Anfang. Vor der Stelle mit der verlorenen Stunde stockt sie und schiebt dir die Feder zu. »Jetzt du. Du hast schließlich die Geduld in die Welt gesetzt.« Du schreibst es hin, mit deinem Namen darunter.',
      s.route === 'street'
        ? 'Ninon ist längst hinaus, als du fertig bist. Sie bekommt heute keinen neuen Satz zum Ausrufen. Margot liest den Brief am Fenster, allein. Du schiebst ihn in den Rechtsvergleich, genau unter die Zeile, die ihr 1791 markiert habt.'
        : 'Adèle fragt, ob sie den Brief abschreiben soll. Du faltest ihn zu. In ihrer nächsten Eingabe fehlt Margots Stimme. Das weißt du, als du das Rechteblatt darumlegst. Im Umschlag kann später eine beide Handschriften finden.'
    ],
    letter: {from: 'Unversandter Brief im Blatt von 1791', text: 'Frag, wer am Laden stand, während die andere reden konnte. Margot hat mir den Satz gegeben. Ich habe ihn beim ersten Mal zu kurz gemacht. ' + s.name},
    choices: []
  })
};
