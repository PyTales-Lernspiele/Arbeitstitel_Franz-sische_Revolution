/* Figuren, Gespräche, Briefe und Werkstattblätter sind für das Spiel geschrieben. */
const scenes = {
  queue: () => ({
    year: '1789', place: 'September · Vor dem Bäckerladen', title: 'Eine Stunde Brot', art: 10, mode: 'street',
    paragraphs: [
      'Die Schlange reicht schon um die Ecke. Vor dir streicht eine Näherin die Falten aus ihrer Schürze. »Elise, du kommst zu spät«, sagt Margot, die Wäscherin. Sie nimmt ihr den Brotkorb ab.',
      '»Geh schon. Ich halte dir den Platz. Aber schreib mir morgen die Stunde gut.«',
      'Elise nickt und läuft. Gestern hast du in der Druckerei deiner Tante an der neuen Erklärung der Menschen- und Bürgerrechte mitgesetzt. Heute willst du unbedingt diesen einen Satz drucken. Du zückst Zettel und Feder. Margot schaut dir über die Schulter. »Wie heißt du denn? Und wo kann ich das nachher lesen?«'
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
        : 'Margot hat sich die Adresse der Werkstatt auf die Manschette geschrieben. Jetzt steht sie auf der Schwelle und verlangt den versprochenen Abzug.',
      '»' + s.name + ', lies ihr vor«, sagt deine Tante. Seit dem Tod ihres Mannes führt sie die Druckerei. Von ihr hast du gelernt, wie man aus einzelnen Buchstaben eine Zeile setzt. Zwei kleine Absätze hat sie dir für deine erste Meldung zugestanden. Du bist mit einem Satz ausgekommen.',
      '»Die Frauen warten geduldig.« Erst beim Vorlesen hörst du, wie zufrieden das klingt. Margot zieht den Abzug unter deiner Hand weg. »Welche Frauen denn? Wo ist Elise? Wer steht denn morgen für mich an? Beim Waschen fehlt mir jetzt eine Stunde Lohn.«',
      'Sie legt den Auszug aus ihrem Lohnbuch neben den Zettel. Elise hat am Rand bestätigt, dass Margot für sie stehen blieb. Du reichst Margot deinen Stuhl. Sie bleibt stehen, bis du die erste Letter aus der Zeile hebst.'
    ],
    choices: [{label: 'Mit Margots Belegen neu setzen', target: 'compose'}]
  }),

  distribution: s => ({
    year: '1789', place: 'Am nächsten Morgen · Vor der Presse', title: 'Wem gibst du den Stapel?', art: 4, mode: 'workshop', sheet: 'first',
    paragraphs: [
      'Margot ist heute ohne Korb gekommen. »Elise steht für mich an«, sagt sie. »Genau eine Stunde. Zeig her.« Du nimmst »' + s.headline + '« vom Trockenbrett und liest ihr vor.',
      !s.cuts.includes('voice')
        ? 'Sie wartet auf den Satz mit dem »morgen«. Du musst bis zum unteren Rand lesen, ehe sie glaubt, dass er fehlt. »Den weiß ich auch ohne deine Lettern«, sagt sie und nimmt ihr Exemplar.'
        : !s.cuts.includes('ledger')
          ? 'Bei »morgen« fällt sie ein. Es tut gut, euren Satz mit zwei Stimmen zu hören. Das Lohnbuch steckt sie wieder ein. »Was mich das Warten kostet, musst du den Leuten jetzt selber sagen.«'
          : 'Margot fährt erst unter ihren Worten, dann unter der verlorenen Lohnstunde entlang. »Und wer weiß jetzt noch, dass Elise den Korb wirklich dagelassen hat?« Du gibst ihr das Papier mit Elises Bestätigung zurück.',
      '»Das mit heute steht auch noch nirgends«, sagst du. Die Farbe ist kaum trocken, da fehlt dir schon die nächste Zeile.',
      'Ninon verkauft Lieder und Nachrichten auf der Straße. Sie will den Stapel, solange die Leute beim Bäcker stehen. Adèle schreibt für andere Leute Bitten an die Stadt. Sie will den Frauen in ihrer Schreibstube dein Blatt zeigen. Wem gibst du die Abzüge?'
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
      'Rose heizt den Kessel in Margots Waschküche. Ihr Kleingeld reicht gerade noch für Zunder. »Lies es mir vor«, bittet sie dich. Ninon hakt ihren Arm bei dir ein. »Wenn du hier allen vorliest, verdiene ich mit dem Rest heute nichts.«',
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
        ? 'Von der Kiste aus kannst du drei leere Körbe vor der Ladentür sehen. Rose nimmt dir den Bogen ab. »Darf ich den für die Waschküche haben?« Du nickst. Ninon zählt den Erlös. Für dein Vorlesen hat ihr keiner etwas in die Hand gedrückt.'
        : 'Rose steckt dein Exemplar in die Schürze. »Das liest mir heute Abend Margot vor.« Als du mit Ninon von der nächsten Ecke zurückkommst, steht Rose vor drei leeren Körben. »Die gehören nicht alle mir«, sagt sie.',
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
      'Für jeden Brief nimmt Adèle eine Prise Sand aus einem Töpfchen, um die Tinte zu trocknen. Wenn es abends noch voll ist, hat sie schlecht verdient. Heute diktiert ihr Rose, die den Kessel in Margots Waschküche heizt, eine Bitte an die Stadt. Adèle nennt das eine Eingabe.',
      '»Wenn ihr über das Brot beratet, hört zuerst die an, die vor dem Laden warten«, sagt Rose. Adèle liest ihr den Satz vor. Rose macht ein Kreuz darunter. Einen deiner Abzüge schiebt sie zur Eingabe, einen zweiten steckt sie ein.',
      '»Wenn die Eingabe fort ist, wie soll ich den Frauen dann zeigen, was ich verlangt habe?« Rose blickt zur Tür. Draußen warten schon die Nächsten. »Lies es ihnen vor«, flüstert Adèle. »Wenn du hier noch eine Abschrift machst, verliere ich den nächsten Auftrag.«'
    ],
    choices: [
      {label: 'Die Eingabe am Fenster öffentlich zurücklesen', target: 'petitionMeeting', set: {bargain: 'window'}},
      {label: 'Rose eine eigene Abschrift samt Kreuz anfertigen', target: 'petitionMeeting', set: {bargain: 'copy'}}
    ]
  }),

  streetReading: s => ({
    year: '1791', place: 'Herbst · Unter dem Vordach', title: 'Ein Wort, das sich rufen lässt', art: 6, mode: 'street',
    letter: {from: 'Ninon an die Werkstatt', text: 'Liebe ' + s.name + ', seit zwei Jahren fahre ich deinen Brotzettel in meiner Kiste spazieren. Heute hat Rose ihren mitgebracht. Komm unter das Vordach beim Buchhändler. Ninon'},
    paragraphs: [
      s.witness === 'counter'
        ? 'Ninon hat auf den Boden ihres Kastens deinen Bericht von damals geklebt. Die Bäckerin konnte am Fenster die verkauften Laibe zählen. Ob jemand dadurch Lohn verlor, konnte sie von drinnen nicht sehen. Heute, sagt Ninon, schreie sie nur noch Zahlen, für die sie den Namen einer Zeugin habe.'
        : 'Die drei Körbe hast du damals in dein Heft gezeichnet. Einer gehörte einer Kranken. Ein anderer war für zwei Schwestern, die sich beim Nähen und Anstehen ablösten. »Drei Körbe, das kann eine ganze Straße sein«, ruft Ninon inzwischen. Du erkennst deinen kleinen Bericht in ihrem Ruf wieder.',
      s.bargain === 'aloud'
        ? 'Rose hat drei Frauen aus der Waschküche mitgebracht. »Du liest doch wieder vor?« Ninon hat dich schon auf ihre Kiste geschoben. Diesmal lässt sie vorher ihre Mütze herumgehen.'
        : 'Margot hat Rose den ganzen Brotzettel vorgelesen. Jetzt kennt Rose ihn auswendig und trägt ihn unter dem Vordach vor. Ninon verkauft derweil zwei Lieder.',
      'Du liest weiter aus der Erklärung von 1789. Bei »Bürger« fragt ein Mädchen, wie das Wort heißt, wenn seine Mutter gemeint ist. Ninon kramt ein neues Heft von Olympe de Gouges hervor. »Darin steht es. Such mir das Wort heraus. Einen ganzen Artikel kann ich unmöglich über den Markt rufen.«'
    ],
    choices: [{label: 'Die beiden Texte in der Werkstatt nebeneinanderlegen', target: 'compare'}]
  }),

  petitionMeeting: s => ({
    year: '1791', place: 'Herbst · Vor dem Versammlungssaal', title: 'Ein Satz für das Protokoll', art: 2, mode: 'reading',
    letter: {from: 'Adèle an die Werkstatt', text: 'Liebe ' + s.name + ', seit zwei Jahren wartet Rose auf Antwort. Heute will sie ihre Bitte noch einmal vorbringen. Komm zur Versammlung unseres Viertels. Adèle'},
    paragraphs: [
      s.bargain === 'window'
        ? 'Zwei Frauen warten schon mit Rose auf dem Flur. Beide standen damals unter Adèles Fenster. Eine fängt den Satz mit dem Brot an, die andere kann ihn beenden. Rose hat den alten Brotzettel dabei.'
        : 'Rose zieht deine Abschrift aus der Schürze. Darin steckt euer alter Brotzettel. »Die Kundin, die uns damals weggelaufen ist, schreibt jetzt selber Briefe«, sagt Adèle. »Im Haus gegenüber.«',
      'Ein Mann will die Bitte im Saal vortragen. »Die Frauen ersuchen um Brot«, liest er von seinem Zettel. »Um Gehör«, fährt Rose dazwischen. Die Tür geht auf. Er ist schon im Saal.',
      'Adèle schlägt ein Heft von Olympe de Gouges auf. Darin stehen die Rechte der Frau und Bürgerin. »Was für Rechte sind das?«, fragt Rose. »Die Männer, die unsere Gesetze machen, darf ich jedenfalls nicht wählen.« Adèle reicht dir auch die Erklärung von 1789.'
    ],
    choices: [{label: 'Beide Erklärungen für Adèles Abschrift prüfen', target: 'compare'}]
  }),

  afterCompare: s => ({
    year: '1791', place: 'Herbst · Am Lesetisch', title: 'Was unten am Rand steht', art: 11, mode: 'reading', sheet: 'second',
    paragraphs: [
      s.route === 'street'
        ? 'Ninon holt Luft. Du wartest darauf, dass sie ein Wort über den Markt ruft. Dann liest sie dem Mädchen und seiner Mutter die ganze Randzeile vor. Rose hält ihr das Papier gegen den Wind fest.'
        : 'Als du mit dem frischen Druck zurückkommst, ist es fast Abend. Der Mann tritt aus dem Saal. »Und?«, fragt Rose. »Was hast du gesagt?« Er zeigt ihr seinen Zettel. Über »Brot« steht klein »Gehör«. Adèle liest Rose die Änderung und dann eure Randzeile vor.',
      s.reading === 'word'
        ? '»Bürgerin«, wiederholt ' + (s.route === 'street' ? 'die Mutter' : 'Rose') + '. »Da käme ich ja vor.« Eine Frau neben ihr fragt, ob sie jetzt wählen darf. Dir wird heiß. Dass de Gouges das erst fordert, müsst ihr noch dazusagen.'
        : '»Also verlangt sie das erst«, sagt ' + (s.route === 'street' ? 'das Mädchen' : 'Rose') + '. »Wo genau spricht sie von uns?« Du holst die lange Fassung. Bei »Bürgerinnen« hältst du inne und zeigst auf die Stelle im französischen Text.',
      'Rose will das Blatt mit in die Waschküche nehmen. »Wenn ich da Bürgerin sein soll, dann will ich auch etwas zu sagen haben, wenn wir die Zeit verteilen.« Du weißt nicht recht, welche Zeit sie meint. Sie verspricht, dir ihre Rechnung zu zeigen.'
    ],
    choices: [{label: 'Rose um ihre Rechnung bitten', target: s.route === 'street' ? 'streetReturn' : 'petitionReturn'}]
  }),

  streetReturn: s => ({
    year: '1793', place: 'November · Neben dem Brotstand', title: 'Wem gehört die Kiste?', art: 0, mode: 'street',
    letter: {from: 'Rose an ' + s.name + ' · von Ninon aufgeschrieben', text: 'Du wartest seit zwei Jahren auf meine Rechnung. Jetzt gibt es Streit darum. Komm heute zum Brotstand. Ich bringe den Zettel von damals mit. Rose'},
    paragraphs: [
      'Ninon steht auf ihrer Kiste. Zwischen den Liedern ruft sie die Nachrichten aus. Am 30. Oktober hat der Nationalkonvent, das Parlament der Revolution, die Frauenklubs verboten. »Wo sollen wir denn jetzt miteinander reden?«, ruft eine Kundin.',
      'Rose hat ein Blatt in der Faust. Eine Frau nach der anderen nennt ihr eine Zahl. Eine fängt an zu schimpfen. »Ich war auch da! Ich hab genauso lange gewartet!«',
      s.signed
        ? '»Da ist ja ' + s.name + ' von unten auf dem Blatt. Die muss doch wissen, wem die Stunde gehört!« Auf einmal sehen alle zu dir.'
        : '»Wer hat die Stunden verteilt? Du, Ninon?« Dein Blatt trägt keinen Namen. Die Frauen kennen nur die Verkäuferin.',
      '»Ich kann es euch erklären«, sagt Rose und schaut zur Kiste hinauf. Ninon zupft dich am Tuch. »Geh mit ihr in den Hof. Wenn ich jetzt hier aufhöre, kriege ich meine Lieder heute nie mehr los.«'
    ],
    choices: [
      {label: 'Rose um einen Blick unter das gefaltete Blatt bitten', target: 'reader', set: {hearing: 'private'}},
      {label: 'Rose die Kiste für ihren eigenen Bericht anbieten', target: 'reader', set: {hearing: 'public'}}
    ]
  }),

  petitionReturn: s => ({
    year: '1793', place: 'November · Am Tisch der Schreiberin', title: 'Die letzte freie Zeile', art: 5, mode: 'workshop',
    letter: {from: 'Rose an ' + s.name + ' · von Adèle aufgeschrieben', text: 'Zwei Jahre lang ist meine Rechnung aufgegangen. Jetzt streiten wir uns um eine Stunde. Komm heute zu Adèle. Rose'},
    paragraphs: [
      'Zwei Frauen streiten sich in Adèles Stube. »Eine Frau hat selbst vor dem Konvent verlangt, dass sie die Frauenklubs auflösen!«, sagt die eine. »Und hat sie mich gefragt?« Seit dem Verbot vom 30. Oktober fehlt der anderen der Saal, in dem sie jede Woche gesprochen hat.',
      'Beide wollen vor der Versammlung ihres Viertels reden. Adèle schreibt ihre Bitte auf. Rose legt ein gefaltetes Blatt auf den Sandtopf. »Schreib dazu, dass sie die Wartenden selber fragen müssen. Ich kann euch zeigen, was sonst passiert. Es passiert mir jeden Freitag.«',
      s.signed
        ? '»Unten steht ' + s.name + '«, liest Adèle. »Gut, dann kannst du ihnen erklären, was das mit der Stunde auf sich hat.«'
        : '»Seit Wochen kommen Frauen wegen dieser Rechnung zu mir«, sagt Adèle. »Dein Name fehlt. Also denken sie, das sei meine Arbeit.«',
      'Adèle zeigt auf die letzte freie Zeile über den Unterschriften. »Die Frauen wollen jetzt los. Entweder du schreibst Roses Satz gleich hin, oder wir lassen sie mit ihrem eigenen Text gehen.«'
    ],
    choices: [
      {label: 'Rose fragen, was sie jeden Freitag einträgt', target: 'reader', set: {hearing: 'private'}},
      {label: 'Roses Einwand gleich für die neue Eingabe aufnehmen', target: 'reader', set: {hearing: 'petition'}}
    ]
  }),

  reader: s => ({
    year: '1793', place: 'November · Am Waschkessel', title: 'Die andere Seite', art: 5, mode: 'reading', sheet: 'first',
    paragraphs: [
      s.route === 'street'
        ? s.hearing === 'public'
          ? 'Ninon rückt widerwillig zur Seite. »Wer von euch hat diese Woche für eine andere gewartet?«, ruft Rose von der Kiste. Sechs Frauen kommen mit euch in die Waschküche. Von Ninons nächstem Lied hörst du nur noch den Anfang.'
          : 'Du gehst mit Rose durch den Hof. Hinter euch stimmt Ninon ihr nächstes Lied an. Als die Tür der Waschküche zufällt, ist auch die Frau draußen geblieben, die so geschimpft hat.'
        : s.hearing === 'petition'
          ? 'Du liest den beiden Roses Satz vor. »Über meinem Namen?«, fragt eine und zieht ihre Unterschrift zurück. Adèle muss die Seite neu schreiben. Rose macht ihr Kreuz neben den verbliebenen Namen und nimmt dich mit in die Waschküche.'
          : 'Die Frauen nehmen ihre Eingabe mit. Rose sieht der leeren Zeile nach. Dann winkt sie dich in die Waschküche. »Du bist die Erste, die mich nach dem Freitag fragt.«',
      'Rose faltet »' + s.headline + '« auseinander. Auf der Rückseite stehen Namen und Striche. Ein langer Strich für eine Stunde am Brotladen, ein kurzer für eine halbe. Wer für eine andere ansteht, darf beim nächsten Mal weiterarbeiten. Rose hat ein Stundenbuch aus deinem Bericht gemacht.',
      !s.cuts.includes('ledger')
        ? '»Was heißt hier überhaupt eine Stunde?«, hatte die Erste gefragt. Rose zeigt die Abdrücke von drei wieder ausradierten Strichen. Ohne die Lohnzeile im Druck mussten sie selbst aushandeln, wie viel ein Vormittag gelten soll.'
        : !s.cuts.includes('margin')
          ? '»An deinem Blatt sehe ich den Verdienstausfall«, sagt Rose. »Aber wenn zwei Verschiedenes sagen, wem soll ich glauben?« Von Elises Bestätigung, die du damals weggelegt hast, hat sie heute zum ersten Mal gehört.'
          : '»Ich hatte die Lohnzeile und Elises Bestätigung«, sagt Rose. »Also habe ich neben den Namen zwei Spalten gemacht. Dauer und Zeugin. Dass auch eine bloß ihr Wort geben kann, kam mir erst später in den Sinn.«',
      'Neben Elises Namen ist das Papier blank. Sie sagt, sie habe für eine kranke Nachbarin gewartet. Die Kranke kann es nicht bestätigen. »Eine von uns muss gleich wieder los«, sagt Rose. »Elise oder ich.« Sie drückt dir den Stift in die Hand. »Glaubst du ihr?«'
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
        ? s.hearing === 'public'
          ? 'Ninon bringt den Deckel ihrer alten Kiste. »Da. Zum Einbinden.« Sechs Kerben im Holz, eine für jede Frau, die Rose damals mitgenommen hat. »Sechs Kundinnen weniger. Wenn du sie wieder auf meine Kiste lässt, dann frag mich vorher.«'
          : 'Ninon bringt den Deckel ihrer alten Kiste. »Da. Zum Einbinden.« Zwischen den Brettern steckt ein Zettel. Die Frau vom Brotstand hat ihr aufgeschrieben, wie lange sie damals gewartet hat. Ein halbes Jahr hast du gebraucht, um ihre Seite zu hören.'
        : s.hearing === 'petition'
          ? 'Adèle schneidet dir einen Umschlag aus der verworfenen Eingabe. Durch das Papier schimmert die gestrichene Unterschrift. »Für die zweite Abschrift hat mir Rose eine Stunde am Bäckerladen abgenommen«, sagt sie.'
          : 'Adèle hat eine Antwort auf die Eingabe bekommen. Darin steht, man habe die Bitte der beiden Frauen empfangen. Rose sucht vergeblich nach ihrem Namen. Adèle faltet dir aus dem Umschlag eine Hülle für dein Blatt.',
      'Margot legt drei Bögen auf die Bank. Ihren ersten Abzug, Roses Stundenblatt und den Vergleich der beiden Erklärungen. Diesmal nimmt sie den Stuhl, den du ihr vor fünf Jahren angeboten hast.'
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
      s.promise === 'read'
        ? 'Wie damals vor dem Bäckerladen tippt Margot auf deinen Zettel. »Elise ist wirklich gekommen«, sagt sie. »Das gehört noch hin.« Du druckst ihre Nachschrift auf schmale Streifen. Margot klebt den ersten selbst an den Rand.'
        : 'Margot krempelt sich den Ärmel hoch. »Hier hatte ich eure Adresse stehen. Weißt du noch?« Diesmal setzt du dich neben sie, bevor du den ersten Buchstaben greifst. Ihr druckt ihre Nachschrift auf schmale Streifen und klebt den ersten an den Rand.',
      s.route === 'street'
        ? 'Ninon liest die Nachschrift an der Ecke vor. Sie kommt mit dem halben Stapel Lieder zurück. Für ihren eigenen Ruf ist der beste Augenblick vorbei. Die letzte Zuhörerin hilft ihr, den Korb nach Hause zu tragen.'
        : 'Adèle legt ihrer nächsten Abschrift den Streifen bei und trägt ihn selbst vor die Tür des Saals. Für die Zeit schuldet ihr niemand Schreibgeld. Diesmal lässt sie auf der Rechnung die Stunde stehen.',
      'Wenn du »' + s.headline + '« glattstreichst, bleibt der angeklebte Streifen ein wenig aufgerichtet. Dort fasst du das Blatt an, um es ins Heft zu legen.'
    ],
    letter: {from: 'Margots Nachschrift', printed: true, text: !s.cuts.includes('voice')
      ? 'Ich habe Elise gebeten, mir die Stunde zurückzugeben. Sie hat Wort gehalten. Am nächsten Tag stand sie mit meinem Korb vor dem Laden. Margot'
      : !s.cuts.includes('ledger')
        ? 'Fürs Warten verlor ich eine Stunde Lohn. Am nächsten Tag stand Elise für mich an. Diesmal kam ich pünktlich zur Arbeit. Margot'
        : 'Die Näherin hieß Elise. Sie hat mir den Tausch schriftlich bestätigt. Am nächsten Tag hat sie selbst meinen Korb getragen. Margot'},
    choices: []
  }),

  ledgerEnd: s => ({
    year: '1794', place: 'In der Waschküche', title: 'Ein Blatt voller Stunden', art: 9, mode: 'reading', ending: 'Das Stundenbuch', keep: 'first',
    paragraphs: [
      'Rose bläst den Sand von der letzten Zeile. »Vorn ist es deins. Hinten gehört es uns. Heb es so auf, dass man es wenden kann.« Ihr nehmt es mit in die Waschküche. Jede, die einen Strich gemacht hat, darf ihn erklären, bevor das Blatt in deinen Umschlag kommt.',
      s.lise === 'credit'
        ? 'Elise zeigt, wo deine Hand ihr die Stunde gutgeschrieben hat. Rose zeigt den kleinen Brandfleck, an dem sie das Blatt mit den nassen Händen der nächsten Heizerin gab. Sie musste ja an Elises Stelle nach dem Brot sehen.'
        : 'Elise sagt ihren Satz über die Kranke noch einmal. Das zweite Warten hat sie einen weiteren Morgen gekostet. Ihr Finger verdeckt dabei die gedruckte Überschrift. Alle schauen auf ihre Hand.',
      'Du nähst »' + s.headline + '« nur an einer Kante ein. So lässt sich das Blatt wenden. Rose zeigt auf die letzte freie Zeile. »Wer war heute beim Bäcker, während wir hier sitzen?« Margot schaut auf die Uhr. »Deine Tante.«'
    ],
    letter: {from: 'Am unteren Rand · Sommer 1794', text: 'Eine Stunde für die Witwe Morel. Morgen stehe ich für sie an. ' + s.name},
    choices: []
  }),

  lettersEnd: s => ({
    year: '1794', place: 'Am offenen Fenster', title: 'Der Brief in der Falte', art: 13, mode: 'reading', ending: 'Der aufgehobene Brief', keep: 'second',
    paragraphs: [
      'Du faltest das Blatt von 1791 um ein leeres Stück Papier. Rose fragt, für wen der Brief ist. »Für die Nächste, die hier am Kasten steht.«',
      'Margot schreibt den Anfang. Vor der Stelle mit der verlorenen Stunde stockt sie und schiebt dir die Feder zu. »Jetzt du. Wer hat damals die Geduld erfunden?« Du schreibst es hin, mit deinem Namen darunter.',
      s.route === 'street'
        ? 'Ninon ist längst hinaus, als du fertig bist. Sie hat einen Nachmittag auf einen neuen Text gewartet und geht mit leeren Händen. Margot liest den Brief am Fenster, allein. Du schiebst ihn unter die Zeile, die ihr 1791 markiert habt.'
        : 'Adèle fragt, ob sie den Brief abschreiben soll. Du faltest ihn zu. In ihrer nächsten Eingabe fehlt Margots Stimme. Im Rechteblatt kann später eine andere Setzerin eure beiden Handschriften finden.'
    ],
    letter: {from: 'Unversandter Brief im Blatt von 1791', text: (s.reading === 'word'
      ? 'Wenn du »Bürgerin« setzt, frag, welche Frau du meinst. Ich stand für Elise am Laden. Tags darauf stand sie für mich. Margot'
      : 'Wenn du »sollen« setzt, frag, wer das Versprechen einlöst. Elise hat mir meine Stunde zurückgegeben. Margot')
      + ' — Ich hatte zuerst geschrieben, dass die Frauen geduldig warten. Den Satz habe ich erfunden. ' + s.name},
    choices: []
  })
};
