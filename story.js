const story = {
  "title": "Die Setzerin von Paris",
  "subtitle": "Brot, Papier und die Rechte der Frauen",
  "period": "Paris · 1789–1794",
  "role": "Paris · 1789–1794 · Eine spielbare historische Erzählung",
  "intro": "Luciles Mutter schiebt beim Bäcker eine Münze über den Tisch. Gestern reichte sie noch. Heute geht sie mit einem kleineren Laib heim. Lucile will diesen Unterschied öffentlich machen. Ihre Geschichte beginnt in einer Brotschlange und endet mit der Frage, wer sie in eigenen Worten erzählen darf.",
  "images": [
    "Frauen und Brot auf einem Pariser Markt.",
    "Eine Setzerin in einer Druckwerkstatt.",
    "Eine politische Versammlung während der Revolution.",
    "Anschläge auf einer Pariser Straße.",
    "Setzarbeit in einer Pariser Druckerei.",
    "Eine Frau liest eine Druckfahne.",
    "Leserinnen am Fenster einer Buchhandlung.",
    "Ein Brotverkauf im Viertel.",
    "Marktfrauen an einer Lieferung.",
    "Suppe am gemeinsamen Topf.",
    "Lucile und ihre Mutter zählen Münzen für Brot.",
    "Zwei Frauen vergleichen Druckbogen.",
    "Am Markt wird Suppe ausgegeben.",
    "Lucile bindet ihre Hefte."
  ],
  "sources": [
    [
      "Musée Carnavalet",
      "Paris und die Französische Revolution",
      "https://www.carnavalet.paris.fr/",
      ""
    ],
    [
      "Assemblée nationale",
      "Verfassungen, Debatten und Geschichte",
      "https://www.assemblee-nationale.fr/dyn/histoire",
      ""
    ]
  ],
  "scenes": {
    "start-0": {
      "chapter": 1,
      "place": "Das teure Brot",
      "title": "In der Schlange zuhören",
      "art": 0,
      "text": "Die Frau vor dir kennt den alten Preis auf den Heller genau. Der Bäcker legt seine Mehlrechnung daneben.",
      "note": "Vor 1789 belasteten hohe Brotpreise viele Haushalte. In Beschwerdeheften formulierten Menschen ihre Forderungen vor der Einberufung der Generalstände.",
      "choices": [
        {
          "label": "Beide Zahlen abschreiben",
          "result": "Deine Notiz unterscheidet den Preis des Mehls vom Preis des fertigen Brotes.",
          "target": "weg-1"
        },
        {
          "label": "Die Tagesausgaben sammeln",
          "result": "Eine Wäscherin zeigt dir, welcher Teil ihres Lohns nach dem Einkauf übrig bleibt.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start-1": {
      "chapter": 1,
      "place": "Das teure Brot",
      "title": "Den Schreiber aufsuchen",
      "art": 0,
      "text": "Auf seinem Tisch liegt eine Eingabe. Über den Brotpreis steht darin kaum etwas. Dein eigener Name gäbe dir noch kein Stimmrecht.",
      "note": "Vor 1789 belasteten hohe Brotpreise viele Haushalte. In Beschwerdeheften formulierten Menschen ihre Forderungen vor der Einberufung der Generalstände.",
      "choices": [
        {
          "label": "Die Worte der Marktfrauen vorlesen",
          "result": "Er ergänzt einen Absatz über die Kosten des täglichen Lebens.",
          "target": "weg-1"
        },
        {
          "label": "Eine eigene Abschrift machen",
          "result": "Du kannst den Frauen zeigen, was aus ihren Worten geworden ist.",
          "target": "weg-1"
        }
      ],
      "recalls": {}
    },
    "start": {
      "chapter": 1,
      "place": "Paris",
      "title": "Das teure Brot",
      "art": 10,
      "text": "Paris, April 1789. Du heißt Lucile und legst in einer Druckerei frisch bedruckte Bögen zum Trocknen aus. Deine Mutter verkauft Suppe an den Markthallen. Heute reicht dein Lohn für einen Laib weniger. An der Presse wird gerade Platz für einen neuen Auftrag frei.",
      "note": "Vor 1789 belasteten hohe Brotpreise viele Haushalte. In Beschwerdeheften formulierten Menschen ihre Forderungen vor der Einberufung der Generalstände.",
      "choices": [
        {
          "label": "In der Schlange zuhören",
          "result": "",
          "target": "start-0",
          "immediate": true
        },
        {
          "label": "Den Schreiber aufsuchen",
          "result": "",
          "target": "start-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-1-0": {
      "chapter": 2,
      "place": "Die Bittschrift und die Hand",
      "title": "Die Unterzeichnerinnen besuchen",
      "art": 1,
      "text": "Eine Frau kennt den Wortlaut fast auswendig, obwohl sie selbst nicht schreiben kann.",
      "note": "Beschwerdehefte und Eingaben entstanden oft aus Beratung. Die schreibende Hand war nicht zwangsläufig die einzige Urheberin der Gedanken.",
      "choices": [
        {
          "label": "Den Entstehungsweg notieren",
          "result": "Der Setzer kann zwischen Verfassen und Niederschreiben unterscheiden.",
          "target": "weg-2"
        },
        {
          "label": "Die Frau diktieren lassen",
          "result": "Ein zusätzlicher Satz bleibt in ihren eigenen Worten erhalten.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1-1": {
      "chapter": 2,
      "place": "Die Bittschrift und die Hand",
      "title": "Mit dem Schreiber sprechen",
      "art": 1,
      "text": "Er hat den Text geordnet und einige Wiederholungen gekürzt. Dabei wurde aus einer Forderung eine vorsichtige Bitte.",
      "note": "Beschwerdehefte und Eingaben entstanden oft aus Beratung. Die schreibende Hand war nicht zwangsläufig die einzige Urheberin der Gedanken.",
      "choices": [
        {
          "label": "Die frühere Fassung vergleichen",
          "result": "Die Veränderung wird für die Leser der Druckfassung sichtbar.",
          "target": "weg-2"
        },
        {
          "label": "Beide Fassungen vorlesen",
          "result": "Die Beteiligten entscheiden gemeinsam, welche Fassung sie vertreten.",
          "target": "weg-2"
        }
      ],
      "recalls": {}
    },
    "weg-1": {
      "chapter": 2,
      "place": "Paris",
      "title": "Die Bittschrift und die Hand",
      "art": 1,
      "text": "Juni 1789. Auf einem Bogen steht eine Forderung nach erschwinglichem Brot. Unter dem Text haben mehrere Menschen unterschrieben, andere ein Zeichen gesetzt. Der Meister will eine einzige Person als Verfasser nennen.",
      "note": "Beschwerdehefte und Eingaben entstanden oft aus Beratung. Die schreibende Hand war nicht zwangsläufig die einzige Urheberin der Gedanken.",
      "choices": [
        {
          "label": "Die Unterzeichnerinnen besuchen",
          "result": "",
          "target": "weg-1-0",
          "immediate": true
        },
        {
          "label": "Mit dem Schreiber sprechen",
          "result": "",
          "target": "weg-1-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-2-0": {
      "chapter": 3,
      "place": "Der Zettel im Juli",
      "title": "In der Druckerei bleiben",
      "art": 3,
      "text": "Der Setzer hält zwei widersprüchliche Meldungen hoch. Die Presse kann in dieser Stunde nur eine Seite drucken.",
      "note": "Der Sturm auf die Bastille wurde zum Symbol der Revolution. Nachrichten verbreiteten sich durch Flugblätter, Briefe und mündliche Berichte.",
      "choices": [
        {
          "label": "Einen Augenzeugen suchen",
          "result": "Du bleibst für die kommenden Ausgaben bei der Redaktion.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        },
        {
          "label": "Unbestätigtes kennzeichnen",
          "result": "Der Setzer lässt Platz für einen späteren Nachtrag und übergibt dir die Korrekturen.",
          "target": "bogen-0-0",
          "previousTarget": "weg-3"
        }
      ],
      "recalls": {}
    },
    "weg-2-1": {
      "chapter": 3,
      "place": "Der Zettel im Juli",
      "title": "Mit Mutter zum Markt gehen",
      "art": 3,
      "text": "Eine Kundin möchte nach Versailles laufen, um die Versorgung zur Sprache zu bringen. Andere müssen bei Kindern und Stand bleiben.",
      "note": "Der Sturm auf die Bastille wurde zum Symbol der Revolution. Nachrichten verbreiteten sich durch Flugblätter, Briefe und mündliche Berichte.",
      "choices": [
        {
          "label": "Die Preise dokumentieren",
          "result": "Im Herbst kennen dich die Händlerinnen als diejenige mit dem kleinen Heft.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        },
        {
          "label": "Eine Vertretung organisieren",
          "result": "Ihr könnt euch am Stand abwechseln und trotzdem zu Versammlungen gehen.",
          "target": "bogen-1-0",
          "previousTarget": "weg-6"
        }
      ],
      "recalls": {}
    },
    "weg-2": {
      "chapter": 3,
      "place": "Paris",
      "title": "Der Zettel im Juli",
      "art": 3,
      "text": "Nach dem 14. Juli kommen ständig neue Gerüchte aus den Straßen. Vor eurer Druckerei stehen Menschen, die endlich einen verlässlichen Bericht wollen. Mutter bittet dich zugleich, am Markt die Versorgung im Blick zu behalten.",
      "note": "Der Sturm auf die Bastille wurde zum Symbol der Revolution. Nachrichten verbreiteten sich durch Flugblätter, Briefe und mündliche Berichte.",
      "choices": [
        {
          "label": "In der Druckerei bleiben",
          "result": "",
          "target": "weg-2-0",
          "immediate": true
        },
        {
          "label": "Mit Mutter zum Markt gehen",
          "result": "",
          "target": "weg-2-1",
          "immediate": true
        }
      ],
      "recalls": {}
    },
    "weg-3-0": {
      "chapter": 12,
      "place": "Die Erklärung an der Wand",
      "title": "Die Kundin in die Werkstatt holen",
      "art": 1,
      "text": "Zwischen den Lettern liest sie die ersten Artikel langsam vor. Mehrere Lehrlinge bleiben stehen.",
      "note": "Die Erklärung vom 26. August formulierte Freiheits- und Gleichheitsansprüche. Politische Teilhabe blieb begrenzt.",
      "choices": [
        {
          "label": "Eine Frage daneben drucken",
          "result": "Der Rand eures Blattes enthält nun ihre Frage nach den Wählerinnen.",
          "target": "weg-4"
        },
        {
          "label": "Eine Lesestunde anbieten",
          "result": "Abends kann auch jemand teilnehmen, der selbst kaum liest.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3-1": {
      "chapter": 12,
      "place": "Die Erklärung an der Wand",
      "title": "Die nächste Ausgabe setzen",
      "art": 1,
      "text": "Der Meister möchte den ganzen Wortlaut. Das Papier reicht für weniger Exemplare als geplant.",
      "note": "Die Erklärung vom 26. August formulierte Freiheits- und Gleichheitsansprüche. Politische Teilhabe blieb begrenzt.",
      "choices": [
        {
          "label": "In engeren Spalten setzen",
          "result": "Mehr Text passt auf ein Blatt. Die kleinen Lettern sind schwerer zu lesen.",
          "target": "weg-4"
        },
        {
          "label": "Zwei Ausgaben herstellen",
          "result": "Ein vollständiges Blatt bleibt im Laden. Kürzere Auszüge wandern durch die Viertel.",
          "target": "weg-4"
        }
      ],
      "recalls": {}
    },
    "weg-3": {
      "chapter": 12,
      "place": "Paris",
      "title": "Die Erklärung an der Wand",
      "art": 1,
      "text": "Der Bericht über den Wagen hat euch Leserinnen eingebracht. Im August bringen dieselben Frauen eine größere Frage in die Werkstatt. Wer ist mit den Rechten auf dem neuen Bogen gemeint? Eine Kundin möchte den Wortlaut lesen, obwohl sie selbst kaum Zeit in der Werkstatt verbringen kann.",
      "note": "Die Erklärung vom 26. August formulierte Freiheits- und Gleichheitsansprüche. Politische Teilhabe blieb begrenzt.",
      "choices": [
        {
          "label": "Die Kundin in die Werkstatt holen",
          "result": "",
          "target": "weg-3-0",
          "immediate": true
        },
        {
          "label": "Die nächste Ausgabe setzen",
          "result": "",
          "target": "weg-3-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Dein Bogen nennt, wer einen Eingang tatsächlich bestätigt hat.",
        "bogen-0-10:1": "Marktfrauen können berichtigen, was aus der Druckerei anders aussieht als vor der Halle."
      },
      "previousText": "August 1789. Der Meister druckt die Erklärung der Menschen- und Bürgerrechte. Eine Kundin fragt, warum sie ihre Steuern bezahlt, aber bei Entscheidungen so wenig mitzureden hat."
    },
    "weg-4-0": {
      "chapter": 13,
      "place": "Eine Stimme aus Papier",
      "title": "Eine Abschrift anfertigen",
      "art": 1,
      "text": "Der Satz ist teuer. Mit einer Abschrift können wenigstens einige Frauen den Text am selben Abend besprechen.",
      "note": "De Gouges veröffentlichte ihre Erklärung 1791. Über Frauenrechte wurde unter Revolutionären heftig gestritten.",
      "choices": [
        {
          "label": "Die Forderung nach Mitwirkung markieren",
          "result": "Die Diskussion beginnt mit einer konkreten Frage an die Versammlung.",
          "target": "weg-5"
        },
        {
          "label": "Den ganzen ersten Abschnitt kopieren",
          "result": "Der Wortlaut bleibt erhalten, die Abschrift dauert bis zum Abend.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4-1": {
      "chapter": 13,
      "place": "Eine Stimme aus Papier",
      "title": "Eine gemeinsame Lektüre planen",
      "art": 1,
      "text": "Zwei Leserinnen können erst kommen, wenn der Markt schließt. Im Laden reicht das Licht für eine Stunde.",
      "note": "De Gouges veröffentlichte ihre Erklärung 1791. Über Frauenrechte wurde unter Revolutionären heftig gestritten.",
      "choices": [
        {
          "label": "Nach Ladenschluss lesen",
          "result": "Die Händlerinnen hören den Text in ihren eigenen Worten diskutiert.",
          "target": "weg-5"
        },
        {
          "label": "Ein Blatt reihum geben",
          "result": "Auch die Frau mit dem kleinen Kind kann zu Hause mitlesen.",
          "target": "weg-5"
        }
      ],
      "recalls": {}
    },
    "weg-4": {
      "chapter": 13,
      "place": "Paris",
      "title": "Eine Stimme aus Papier",
      "art": 11,
      "text": "Zwei Jahre lang hat Lucile Eingaben gesetzt. Jetzt kommt ein Text, der die Frage der Kundin ausdrücklich aufgreift. Eine Freundin deiner Mutter wartet auf die erste lesbare Abschrift. Am Abend ist die Presse frei, doch deine Freundin kann erst nach Marktschluss kommen. Ihr müsst einen Weg für den Text finden.",
      "note": "De Gouges veröffentlichte ihre Erklärung 1791. Über Frauenrechte wurde unter Revolutionären heftig gestritten.",
      "choices": [
        {
          "label": "Eine Abschrift anfertigen",
          "result": "",
          "target": "weg-4-0",
          "immediate": true
        },
        {
          "label": "Eine gemeinsame Lektüre planen",
          "result": "",
          "target": "weg-4-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "1791. Jemand bringt Olympe de Gouges’ Erklärung der Rechte der Frau und Bürgerin herein. Eine Freundin deiner Mutter möchte sie mit anderen lesen. Der Auftrag für zahlende Kundschaft drängt."
    },
    "weg-5-0": {
      "chapter": 14,
      "place": "Wer bürgt für das Wort?",
      "title": "Nach einem Beleg fragen",
      "art": 1,
      "text": "Der Kunde nennt nur einen Namen, den er am Brunnen gehört hat.",
      "note": "Im September 1792 wurde die Republik ausgerufen. Politische Lager, Krieg und Gewalterfahrung prägten die Auseinandersetzungen.",
      "choices": [
        {
          "label": "Den Namen aus dem Satz nehmen",
          "result": "Der Vorwurf lässt sich keinem Nachbarn mehr eindeutig zuordnen.",
          "target": "weg-9"
        },
        {
          "label": "Den Druck aufschieben",
          "result": "Eine Seite bleibt leer. Für diese Auflage bekommt ihr kein Geld.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5-1": {
      "chapter": 14,
      "place": "Wer bürgt für das Wort?",
      "title": "Mit dem Meister verhandeln",
      "art": 1,
      "text": "Der Meister will seine Leute bezahlen. Du legst einen anderen, kleineren Auftrag auf seinen Tisch.",
      "note": "Im September 1792 wurde die Republik ausgerufen. Politische Lager, Krieg und Gewalterfahrung prägten die Auseinandersetzungen.",
      "choices": [
        {
          "label": "Den kleineren Auftrag vorziehen",
          "result": "Die Presse läuft für eine Lieferanzeige weiter.",
          "target": "weg-9"
        },
        {
          "label": "Eine öffentliche Berichtigung anbieten",
          "result": "Der Meister versteht, welchen Schaden ein falscher Druck auch ihm bringen könnte.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-5": {
      "chapter": 14,
      "place": "Paris",
      "title": "Wer bürgt für das Wort?",
      "art": 1,
      "text": "Du hast gesehen, wie leicht eine Nachricht am Fuhrhof zum Vorwurf werden konnte. Jetzt verlangt ein zahlender Kunde gerade diese Wirkung von eurer Presse. Auf dem Manuskript steht ein einziger Name. Niemand im Laden kann den Vorwurf belegen.",
      "note": "Im September 1792 wurde die Republik ausgerufen. Politische Lager, Krieg und Gewalterfahrung prägten die Auseinandersetzungen.",
      "choices": [
        {
          "label": "Nach einem Beleg fragen",
          "result": "",
          "target": "weg-5-0",
          "immediate": true
        },
        {
          "label": "Mit dem Meister verhandeln",
          "result": "",
          "target": "weg-5-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-3-0:0": "Der Rand eures Blattes enthält nun ihre Frage nach den Wählerinnen.",
        "weg-3-0:1": "Abends kann auch jemand teilnehmen, der selbst kaum liest.",
        "weg-3-1:0": "Mehr Text passt auf ein Blatt. Die kleinen Lettern sind schwerer zu lesen.",
        "weg-3-1:1": "Ein vollständiges Blatt bleibt im Laden. Kürzere Auszüge wandern durch die Viertel."
      },
      "previousText": "Herbst 1792. Die Monarchie ist abgeschafft. Ein Kunde bestellt ein Blatt, das einen Nachbarn ohne Beleg zum Feind erklärt. Eine Ablehnung könnte euch Aufträge kosten."
    },
    "weg-6-0": {
      "chapter": 12,
      "place": "Der Weg nach Versailles",
      "title": "Die Gehenden begleiten",
      "art": 12,
      "text": "Der Regen weicht deine Schuhe auf. Eine ältere Frau trägt ihre Frage nach Brot und Preisen sorgfältig zusammengefaltet.",
      "note": "Am 5. und 6. Oktober zogen vor allem Frauen nach Versailles. Die königliche Familie übersiedelte danach nach Paris.",
      "choices": [
        {
          "label": "Ihre Eingabe trocken halten",
          "result": "Du bringst die Worte der Straße bis zu einer Sprecherin.",
          "target": "weg-7"
        },
        {
          "label": "Den Rückweg organisieren",
          "result": "Eine erschöpfte Frau findet mit dir den Weg zur nächsten Unterkunft.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6-1": {
      "chapter": 12,
      "place": "Der Weg nach Versailles",
      "title": "Den Stand offen halten",
      "art": 0,
      "text": "Hinter dem Suppentopf wollen die Kunden wissen, ob die Stadt bald Brot bekommt. Noch weiß es niemand.",
      "note": "Am 5. und 6. Oktober zogen vor allem Frauen nach Versailles. Die königliche Familie übersiedelte danach nach Paris.",
      "choices": [
        {
          "label": "Eine Reisende selbst berichten lassen",
          "result": "Am Abend hörst du Einzelheiten statt eines erfundenen Versprechens.",
          "target": "weg-7"
        },
        {
          "label": "Suppe für die Rückkehr aufheben",
          "result": "Zwei durchnässte Frauen bekommen nach ihrer Ankunft etwas Warmes.",
          "target": "weg-7"
        }
      ],
      "recalls": {}
    },
    "weg-6": {
      "chapter": 12,
      "place": "Paris",
      "title": "Der Weg nach Versailles",
      "art": 0,
      "text": "In den Wochen am Suppentopf wurde aus einzelnen Klagen eine gemeinsame Rechnung. Im Oktober wollen Frauen aus Paris sie bis vor die Türen in Versailles tragen. Mutter steht im Regen vor dem Suppentopf. Wenn du mitgehst, braucht sie jemanden für die Rückkehrerinnen.",
      "note": "Am 5. und 6. Oktober zogen vor allem Frauen nach Versailles. Die königliche Familie übersiedelte danach nach Paris.",
      "choices": [
        {
          "label": "Die Gehenden begleiten",
          "result": "",
          "target": "weg-6-0",
          "immediate": true
        },
        {
          "label": "Den Stand offen halten",
          "result": "",
          "target": "weg-6-1",
          "immediate": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Wenn die Frauen im Herbst gehen, ist aus deiner Beobachtung eine belegte Forderung geworden.",
        "bogen-1-10:1": "Mutters Geschichte über den Preis hat nun die Stimme derjenigen, die zuletzt in der Schlange stand."
      },
      "previousText": "Oktober 1789. Seit dem Morgen ziehen Frauen aus den Marktvierteln nach Versailles. Mutter kann den Suppentopf kaum allein tragen. Du kannst einen Teil des Weges mitgehen oder am Stand Nachrichten sammeln."
    },
    "weg-7-0": {
      "chapter": 13,
      "place": "Papier für eine Mahlzeit",
      "title": "Den Lieferanten aufsuchen",
      "art": 0,
      "text": "Er akzeptiert den Schein nur für eine größere Bestellung. Allein braucht ihr nicht so viel Gemüse.",
      "note": "Assignaten waren revolutionäres Papiergeld. Vertrauen, Kurs und Kaufkraft veränderten sich im Verlauf der Revolution.",
      "choices": [
        {
          "label": "Mit einer Nachbarin gemeinsam kaufen",
          "result": "Ihr könnt beide kochen und teilt den Einkauf unmittelbar auf.",
          "target": "weg-8"
        },
        {
          "label": "Nur wenig gegen Münze nehmen",
          "result": "Heute gibt es weniger Portionen. Der Schein bleibt in der Lade.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7-1": {
      "chapter": 13,
      "place": "Papier für eine Mahlzeit",
      "title": "Im Viertel tauschen",
      "art": 0,
      "text": "Eine Wäscherin braucht einen warmen Topf für ihre Schicht. Sie könnte euch beim Lieferanten aushelfen.",
      "note": "Assignaten waren revolutionäres Papiergeld. Vertrauen, Kurs und Kaufkraft veränderten sich im Verlauf der Revolution.",
      "choices": [
        {
          "label": "Mahlzeiten vorab vereinbaren",
          "result": "Die Frau bekommt einen Platz am Topf. Ihr habt Kleingeld für Gemüse.",
          "target": "weg-8"
        },
        {
          "label": "Die Annahmebedingungen anschreiben",
          "result": "Die Kundschaft weiß rechtzeitig, welchen Schein ihr wechseln könnt.",
          "target": "weg-8"
        }
      ],
      "recalls": {}
    },
    "weg-7": {
      "chapter": 13,
      "place": "Paris",
      "title": "Papier für eine Mahlzeit",
      "art": 0,
      "text": "Zwei Jahre später füllt Mutter noch denselben Topf. Doch während die Kundschaft mit Papiergeld zahlt, verlangt der Lieferant Münzen. Eure Abrede über Preise gerät ins Wanken. In deiner Schürze liegt ein Assignat, auf der anderen Seite der Theke wartet ein Händler auf Münzen.",
      "note": "Assignaten waren revolutionäres Papiergeld. Vertrauen, Kurs und Kaufkraft veränderten sich im Verlauf der Revolution.",
      "choices": [
        {
          "label": "Den Lieferanten aufsuchen",
          "result": "",
          "target": "weg-7-0",
          "immediate": true
        },
        {
          "label": "Im Viertel tauschen",
          "result": "",
          "target": "weg-7-1",
          "immediate": true
        }
      ],
      "recalls": {},
      "previousText": "1791. Auf dem Markt bezahlt eine Kundin mit einem Assignaten. Der Lieferant deiner Mutter möchte klingende Münze. Der Topf ist fast leer."
    },
    "weg-8-0": {
      "chapter": 14,
      "place": "Die Waage am Stand",
      "title": "Die Menge offen zeigen",
      "art": 0,
      "text": "Du stellst zwei gleiche Schalen auf die Waage. Der Kunde sieht, wie viel jede Portion enthält.",
      "note": "Das Allgemeine Maximum vom September 1793 regelte Preise wichtiger Waren und auch Löhne. Versorgungskonflikte blieben.",
      "choices": [
        {
          "label": "Eine Probe abmessen",
          "result": "Die Wartenden sehen zu und der Streit bleibt auf die Menge beschränkt.",
          "target": "weg-9"
        },
        {
          "label": "Die Einkaufskosten vorlesen",
          "result": "Manche verstehen eure knappe Rechnung. Andere gehen enttäuscht weiter.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8-1": {
      "chapter": 14,
      "place": "Die Waage am Stand",
      "title": "Mit anderen Ständen beraten",
      "art": 0,
      "text": "Auch nebenan fehlen Zutaten. Eine Verkäuferin hat Erbsen, die ihr gut verwenden könnt.",
      "note": "Das Allgemeine Maximum vom September 1793 regelte Preise wichtiger Waren und auch Löhne. Versorgungskonflikte blieben.",
      "choices": [
        {
          "label": "Einen gemeinsamen Eintopf kochen",
          "result": "Aus zwei knappen Vorräten wird eine größere Mahlzeit.",
          "target": "weg-9"
        },
        {
          "label": "Die Schichten versetzen",
          "result": "Die Nachbarschaft bekommt auch nach der frühen Schicht noch etwas Warmes.",
          "target": "weg-9"
        }
      ],
      "recalls": {}
    },
    "weg-8": {
      "chapter": 14,
      "place": "Paris",
      "title": "Die Waage am Stand",
      "art": 0,
      "text": "Im Herbst 1793 soll eine gesetzliche Preisgrenze helfen. Mutter holt die alte Kelle hervor. Selbst ein vorgeschriebener Preis löst die Frage nach der Größe einer Mahlzeit nicht. Vor den Wartenden behauptet ein Kunde, eure Schale sei kleiner geworden. Mutter stellt die Waage zu dir.",
      "note": "Das Allgemeine Maximum vom September 1793 regelte Preise wichtiger Waren und auch Löhne. Versorgungskonflikte blieben.",
      "choices": [
        {
          "label": "Die Menge offen zeigen",
          "result": "",
          "target": "weg-8-0",
          "immediate": true
        },
        {
          "label": "Mit anderen Ständen beraten",
          "result": "",
          "target": "weg-8-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-6-0:0": "Du bringst die Worte der Straße bis zu einer Sprecherin.",
        "weg-6-0:1": "Eine erschöpfte Frau findet mit dir den Weg zur nächsten Unterkunft.",
        "weg-6-1:0": "Am Abend hörst du Einzelheiten statt eines erfundenen Versprechens.",
        "weg-6-1:1": "Zwei durchnässte Frauen bekommen nach ihrer Ankunft etwas Warmes."
      },
      "previousText": "1793. Neue Regeln sollen Preise begrenzen. Ein Kunde verlangt mehr für sein Geld, als die volle Kelle fasst. Neben dem Stand stehen schon die nächsten zehn Menschen."
    },
    "weg-9-0": {
      "chapter": 15,
      "place": "Der geschlossene Klub",
      "title": "Mit der Freundin die Bögen prüfen",
      "art": 2,
      "text": "Sie erkennt das Blatt an einem Druckfehler. Ein zweites Exemplar hängt noch beim Gemüsehändler.",
      "note": "Der Nationalkonvent verbot politische Frauenvereine im Oktober 1793. Beteiligung und öffentliche Räume wurden für Frauen enger.",
      "choices": [
        {
          "label": "Die veraltete Ankündigung abhängen",
          "result": "Beim nächsten Markt führt der Zettel niemanden mehr zum geschlossenen Raum.",
          "target": "weg-10"
        },
        {
          "label": "Mit den Betroffenen beraten",
          "result": "Die Frauen entscheiden gemeinsam, welche persönlichen Papiere sie behalten.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9-1": {
      "chapter": 15,
      "place": "Der geschlossene Klub",
      "title": "Mutter um ihren Raum bitten",
      "art": 2,
      "text": "Lesen und einander unterstützen wollen die Frauen weiterhin. Mutter hat eine Bank hinter dem Stand.",
      "note": "Der Nationalkonvent verbot politische Frauenvereine im Oktober 1793. Beteiligung und öffentliche Räume wurden für Frauen enger.",
      "choices": [
        {
          "label": "Eine praktische Hilfe verabreden",
          "result": "Ab morgen übernimmt jemand die Einkäufe für eine erkrankte Nachbarin.",
          "target": "weg-10"
        },
        {
          "label": "Eine private Lesestunde anbieten",
          "result": "Eine Freundin nimmt ein Buch mit nach Hause. Der Klub bleibt geschlossen.",
          "target": "weg-10"
        }
      ],
      "recalls": {}
    },
    "weg-9": {
      "chapter": 15,
      "place": "Paris",
      "title": "Der geschlossene Klub",
      "art": 2,
      "text": "Die Frauen, deren Fragen du in den vergangenen Jahren gesammelt hast, verlieren einen Ort für ihre Gespräche. Ein alter öffentlicher Aushang wird plötzlich zum Problem. Eine Klubankündigung nennt noch die Frauen, die sich dort getroffen haben. Eine davon bittet dich um Hilfe.",
      "note": "Der Nationalkonvent verbot politische Frauenvereine im Oktober 1793. Beteiligung und öffentliche Räume wurden für Frauen enger.",
      "choices": [
        {
          "label": "Mit der Freundin die Bögen prüfen",
          "result": "",
          "target": "weg-9-0",
          "immediate": true
        },
        {
          "label": "Mutter um ihren Raum bitten",
          "result": "",
          "target": "weg-9-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "In der Druckerei hast du erlebt, was die Nennung einer Person in einem Bericht bewirkt. Bei der Ankündigung des geschlossenen Klubs ist die Frage nach den Namen plötzlich dringlich.",
        "weg-2-0:1": "Du hast unsichere Meldungen früher am Rand gekennzeichnet. Die alte Klubankündigung trägt noch das Datum einer Zeit, in der die Treffen erlaubt waren.",
        "weg-2-1:0": "In deinem Preisheft stehen viele Namen. Es sollte Essen erschwinglich machen. Seit dem Verbot musst du neu überlegen, wessen Namen du öffentlich zeigst.",
        "weg-2-1:1": "Eure Vertretung am Stand ließ den Frauen Zeit zum Treffen. Dieselbe Nachbarschaftshilfe kann jetzt weitergehen, auch wenn der Klub seinen Raum verliert."
      },
      "previousText": "Ende 1793. Eine Freundin kommt mit zusammengerolltem Papier. Politische Frauenklubs dürfen nicht mehr tagen. Sie bittet dich, die Namen der Teilnehmerinnen aus einer alten Ankündigung zu nehmen, die noch im Laden liegt."
    },
    "weg-10-0": {
      "chapter": 16,
      "place": "Das Datum im neuen Kalender",
      "title": "Eine Kalendertafel suchen",
      "art": 0,
      "text": "Dort stehen die alten Daten neben den neuen. Zwei ähnlich klingende Namen gehören in verschiedene Jahreszeiten.",
      "note": "Der republikanische Kalender wurde 1793 eingeführt und rückwirkend vom September 1792 an gezählt. Seine Monate bestanden aus drei Dekaden.",
      "choices": [
        {
          "label": "Die Zahlungstage markieren",
          "result": "Mutter kann beide Benennungen dem gleichen Tag zuordnen.",
          "target": "weg-11"
        },
        {
          "label": "Die verbleibenden Tage zählen",
          "result": "Die Frist ist kürzer, als ihr am Morgen dachtet.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-1": {
      "chapter": 16,
      "place": "Das Datum im neuen Kalender",
      "title": "Den Aussteller der Rechnung fragen",
      "art": 0,
      "text": "Er nennt den Markttag als Anhaltspunkt. Der Markt allein legt das Datum aber nicht eindeutig fest.",
      "note": "Der republikanische Kalender wurde 1793 eingeführt und rückwirkend vom September 1792 an gezählt. Seine Monate bestanden aus drei Dekaden.",
      "choices": [
        {
          "label": "Eine schriftliche Bestätigung erbitten",
          "result": "Ihr bekommt einen eindeutigen Tag für die Zahlung.",
          "target": "weg-11"
        },
        {
          "label": "Die Nachbarin mitlesen lassen",
          "result": "Eine zweite Leserin entdeckt den falsch übertragenen Monatsnamen.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10-spur": {
      "chapter": 16,
      "place": "Das Datum im neuen Kalender",
      "title": "Die Schreiberin von der Eingabe wieder aufsuchen",
      "art": 0,
      "text": "Die Frau, der du vor Jahren zugehört hast, rechnet auf dem Markt längst mit dem neuen Kalender. Sie holt ein kleines Verzeichnis hervor. Eine Kopie würde auch den anderen Händlerinnen helfen.",
      "note": "Der republikanische Kalender wurde 1793 eingeführt und rückwirkend vom September 1792 an gezählt. Seine Monate bestanden aus drei Dekaden.",
      "choices": [
        {
          "label": "Die Daten am Stand vorlesen",
          "result": "Die nächsten Zahlungen werden noch im gleichen Gespräch berichtigt.",
          "target": "weg-11"
        },
        {
          "label": "Eine kleine Tabelle setzen",
          "result": "Die Kalenderhilfe kommt als billiger Zettel neben die Marktberichte.",
          "target": "weg-11"
        }
      ],
      "recalls": {}
    },
    "weg-10": {
      "chapter": 16,
      "place": "Paris",
      "title": "Das Datum im neuen Kalender",
      "art": 0,
      "text": "Auch ein Kalender kann darüber entscheiden, ob Mutter ihren Kredit rechtzeitig zurückzahlt. Du willst eine Rechnung so drucken, dass sie am Stand wirklich hilft. Mutter rechnet nach dem alten Kalender, der Lieferant nennt einen republikanischen Monatsnamen. Einer von euch muss die Frist prüfen.",
      "note": "Der republikanische Kalender wurde 1793 eingeführt und rückwirkend vom September 1792 an gezählt. Seine Monate bestanden aus drei Dekaden.",
      "choices": [
        {
          "label": "Eine Kalendertafel suchen",
          "result": "",
          "target": "weg-10-0",
          "immediate": true
        },
        {
          "label": "Den Aussteller der Rechnung fragen",
          "result": "",
          "target": "weg-10-1",
          "immediate": true
        },
        {
          "label": "Die Schreiberin von der Eingabe wieder aufsuchen",
          "result": "",
          "target": "weg-10-spur",
          "immediate": true,
          "requires": "weg-1-0"
        }
      ],
      "recalls": {},
      "previousText": "Im Frühjahr 1794 erhältst du eine Rechnung mit einem Monatsnamen, den Mutter nicht auf Anhieb versteht. Im alten Haushaltsbuch steht noch der gewohnte Kalender. Eine Frist verstreicht, wenn ihr euch verrechnet."
    },
    "weg-11-0": {
      "chapter": 17,
      "place": "Das Blatt nach Thermidor",
      "title": "Einen Marktbericht verfassen",
      "art": 13,
      "text": "In deinem Heft stehen Löhne, Brotpreise und Namen von Helferinnen. Die Zahlen allein erzählen wenig über einen langen Tag.",
      "note": "Der 9. Thermidor II entspricht dem 27. Juli 1794. Das Ende der jakobinischen Vorherrschaft bedeutete weder stabile Preise noch gleiche politische Rechte.",
      "choices": [
        {
          "label": "Eine Händlerin erzählen lassen",
          "result": "Der Bericht beginnt mit dem Gewicht eines Laibs in ihren Händen.",
          "target": "schluss-0"
        },
        {
          "label": "Zwei Rechnungen gegenüberstellen",
          "result": "Die Leser können nachvollziehen, wie sich jeder Preissprung auswirkte.",
          "target": "schluss-0"
        }
      ],
      "recalls": {}
    },
    "weg-11-1": {
      "chapter": 17,
      "place": "Das Blatt nach Thermidor",
      "title": "Eine kleine Lesemappe binden",
      "art": 13,
      "text": "Neben den großen Erklärungen liegen Stimmen ohne gedruckten Namen. Du kannst ihnen Platz geben.",
      "note": "Der 9. Thermidor II entspricht dem 27. Juli 1794. Das Ende der jakobinischen Vorherrschaft bedeutete weder stabile Preise noch gleiche politische Rechte.",
      "choices": [
        {
          "label": "Eingaben aufnehmen",
          "result": "Eine Forderung aus der Marktschlange bleibt neben dem offiziellen Text erhalten.",
          "target": "schluss-1"
        },
        {
          "label": "Freie Seiten einbinden",
          "result": "Deine Freundin bekommt die erste leere Seite für ihre Erinnerung.",
          "target": "schluss-1"
        }
      ],
      "recalls": {}
    },
    "weg-11": {
      "chapter": 17,
      "place": "Paris",
      "title": "Das Blatt nach Thermidor",
      "art": 13,
      "text": "Nach dem Sturz Robespierres kannst du den ersten Satz deines eigenen Hefts wählen. Der Preis des Laibs, die Macht eines gedruckten Namens und die Stimmen am Stand gehören jetzt in dieselbe Geschichte. Am Küchentisch liegen dein Heft vom ersten Tag und die Zeitung vom Morgen.",
      "note": "Der 9. Thermidor II entspricht dem 27. Juli 1794. Das Ende der jakobinischen Vorherrschaft bedeutete weder stabile Preise noch gleiche politische Rechte.",
      "choices": [
        {
          "label": "Einen Marktbericht verfassen",
          "result": "",
          "target": "weg-11-0",
          "immediate": true
        },
        {
          "label": "Eine kleine Lesemappe binden",
          "result": "",
          "target": "weg-11-1",
          "immediate": true
        }
      ],
      "recalls": {
        "weg-2-0:0": "Du bleibst für die kommenden Ausgaben bei der Redaktion.",
        "weg-2-0:1": "Der Setzer lässt Platz für einen späteren Nachtrag und übergibt dir die Korrekturen.",
        "weg-2-1:0": "Im Herbst kennen dich die Händlerinnen als diejenige mit dem kleinen Heft.",
        "weg-2-1:1": "Ihr könnt euch am Stand abwechseln und trotzdem zu Versammlungen gehen."
      },
      "previousText": "Sommer 1794. Robespierre ist gestürzt. An den Wänden erscheinen neue Anklagen und Gegendarstellungen. Deine Mutter setzt eine Schale Suppe neben deine alten Notizen. Was sollen Menschen später aus euren Jahren erfahren?"
    },
    "bogen-0-0": {
      "chapter": 4,
      "art": 4,
      "note": "Im Sommer 1789 trafen knappe Versorgung, politische Unruhe und rasch verbreitete Gerüchte zusammen. Der bestimmte Mehlwagen dieser Episode ist fiktiv.",
      "place": "Paris",
      "title": "Der Satz ohne Anfang",
      "text": "Paris, Ende Juli 1789. Auf dem Setzschiff liegt eine Zeile über einen angeblich geplünderten Mehlwagen. Der Bote ist fort. Eine Druckseite später könnte die Behauptung vor dem Laden deiner Mutter hängen. Du hast Zeit, die Spur zu prüfen, bevor der Meister die Form schließt.",
      "choices": [
        {
          "label": "Den Boten am Tor suchen",
          "result": "Sein Weg führte vom Markt herüber. Er war selbst nicht am Wagen.",
          "target": "bogen-0-1"
        },
        {
          "label": "Die ungesicherte Zeile ausheben",
          "result": "Ein weißer Streifen im Satz hält die Entscheidung für eine Stunde offen.",
          "target": "bogen-0-1"
        }
      ],
      "recalls": {}
    },
    "bogen-0-1": {
      "chapter": 5,
      "art": 4,
      "note": "Im Sommer 1789 trafen knappe Versorgung, politische Unruhe und rasch verbreitete Gerüchte zusammen. Der bestimmte Mehlwagen dieser Episode ist fiktiv.",
      "place": "Paris",
      "title": "Der Weg einer Nachricht",
      "text": "Am Setzkasten wartet der Meister. Eine Kundin will billige Handzettel für die Markthallen. Ein Buchhändler bietet mehr für eine gründliche Übersicht. Für beides reicht das Papier nicht. Deine Entscheidung bestimmt, mit wem du die Geschichte des Wagens aufklärst.",
      "choices": [
        {
          "label": "Für die Marktfrauen einen Bogen prüfen",
          "result": "Die Kundin führt dich zu den Leuten, die den Wagen tatsächlich erwartet hatten.",
          "target": "bogen-0-2"
        },
        {
          "label": "Mit dem Buchhändler den Bericht verfolgen",
          "result": "Er öffnet dir seinen Hof, in dem die auswärtigen Boten absteigen.",
          "target": "bogen-0-5"
        }
      ],
      "recalls": {}
    },
    "bogen-0-2": {
      "chapter": 6,
      "art": 7,
      "note": "Im Sommer 1789 trafen knappe Versorgung, politische Unruhe und rasch verbreitete Gerüchte zusammen. Der bestimmte Mehlwagen dieser Episode ist fiktiv.",
      "place": "Paris",
      "title": "Das Zeichen an der Plane",
      "text": "Eine Fuhrfrau beschreibt den Wagen: graue Plane, blaues Rad. Eine Händlerin erinnert sich an zwei solche Wagen. Schon dieses kleine Detail macht den vermeintlichen Überfall unsicher. Auf deinem Zettel steht bisher nur „der Wagen“.",
      "choices": [
        {
          "label": "Beide Lieferorte aufschreiben",
          "result": "Am zweiten Ort hat eine Müllerin noch keine Nachricht erhalten.",
          "target": "bogen-0-3"
        },
        {
          "label": "Die Uhrzeit jeder Sichtung erfragen",
          "result": "Die Sichtungen liegen so weit auseinander, dass zwei Fahrten möglich sind.",
          "target": "bogen-0-3"
        }
      ],
      "recalls": {}
    },
    "bogen-0-3": {
      "chapter": 7,
      "art": 8,
      "note": "Im Sommer 1789 trafen knappe Versorgung, politische Unruhe und rasch verbreitete Gerüchte zusammen. Der bestimmte Mehlwagen dieser Episode ist fiktiv.",
      "place": "Paris",
      "title": "Die Müllerin vor der Halle",
      "text": "Die Müllerin hält einen verrutschten Lieferschein in der Hand. Ein Sack fehlt ihr tatsächlich. Er könnte unterwegs beschädigt worden sein. Den Namen des Fahrers möchte sie erst nennen, wenn er selbst gesprochen hat.",
      "choices": [
        {
          "label": "Den Schaden ohne Namen aufnehmen",
          "result": "Die Meldung bezeichnet einen fehlenden Sack und lässt die Ursache offen.",
          "target": "bogen-0-4"
        },
        {
          "label": "Mit der Müllerin zum Fuhrhof gehen",
          "result": "Ein Knecht zeigt euch eine Plane mit einer frischen Mehlspur.",
          "target": "bogen-0-4"
        }
      ],
      "recalls": {}
    },
    "bogen-0-4": {
      "chapter": 8,
      "art": 8,
      "note": "Im Sommer 1789 trafen knappe Versorgung, politische Unruhe und rasch verbreitete Gerüchte zusammen. Der bestimmte Mehlwagen dieser Episode ist fiktiv.",
      "place": "Paris",
      "title": "Die Schaufel am Rinnstein",
      "text": "Am Fuhrhof liegt Mehl in einer dunklen Ritze. Ein Rad war beim Abladen eingebrochen. Aus dem beschädigten Sack wurde gerettet, was noch trocken war. Vor dem Tor wächst die Menge. Sie wartet auf die Nachricht vom angeblichen Raub.",
      "choices": [
        {
          "label": "Die Müllerin zu Wort kommen lassen",
          "result": "Sie bestätigt den Schaden an ihrer Ware und widerspricht der Raubgeschichte öffentlich.",
          "target": "bogen-0-8"
        },
        {
          "label": "Eine kurze Berichtigung heimtragen",
          "result": "Der Meister bekommt einen überprüften Satz, noch bevor die Form geschlossen ist.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-5": {
      "chapter": 6,
      "art": 5,
      "note": "Nachrichten liefen über Druckereien, Gasthäuser, Briefwechsel und mündliche Berichte. Vor dem Druck standen Satz, Korrektur und Papierbeschaffung.",
      "place": "Paris",
      "title": "Die Brieftasche des Boten",
      "text": "Der Buchhändler kippt die Ledertasche auf die Bank. Eine Notiz aus dem Vorort nennt einen fehlenden Sack. Am Rand steht von anderer Hand „alles genommen“. Die knappe Meldung hat auf dem Weg eine neue Bedeutung bekommen.",
      "choices": [
        {
          "label": "Die Handschriften auseinanderhalten",
          "result": "Auf deiner Abschrift stehen jetzt Meldung und späterer Zusatz getrennt.",
          "target": "bogen-0-6"
        },
        {
          "label": "Nach dem Verfasser des Zusatzes fragen",
          "result": "Der Bote verweist auf einen Besucher seines letzten Wirtshauses.",
          "target": "bogen-0-6"
        }
      ],
      "recalls": {}
    },
    "bogen-0-6": {
      "chapter": 7,
      "art": 5,
      "note": "Nachrichten liefen über Druckereien, Gasthäuser, Briefwechsel und mündliche Berichte. Vor dem Druck standen Satz, Korrektur und Papierbeschaffung.",
      "place": "Paris",
      "title": "Das Zimmer über der Schenke",
      "text": "Ein Reisender hörte Geschrei bei einem Wagen. Gesehen hat er nur Menschen, die sich über etwas auf dem Boden beugten. Er ärgert sich, dass seine Worte nun wie ein Bericht über eine Plünderung erscheinen sollen.",
      "choices": [
        {
          "label": "Ihm seine Worte vorlesen",
          "result": "Er streicht „genommen“ und setzt „aufgelesen“ an die Stelle.",
          "target": "bogen-0-7"
        },
        {
          "label": "Seinen Standort aufzeichnen",
          "result": "Vom oberen Fenster aus konnte er den Wagenboden gar nicht sehen.",
          "target": "bogen-0-7"
        }
      ],
      "recalls": {}
    },
    "bogen-0-7": {
      "chapter": 8,
      "art": 6,
      "note": "Nachrichten liefen über Druckereien, Gasthäuser, Briefwechsel und mündliche Berichte. Vor dem Druck standen Satz, Korrektur und Papierbeschaffung.",
      "place": "Paris",
      "title": "Die zweite Abschrift",
      "text": "Im Kontor liegen nun zwei Fassungen derselben Nachricht. Der Buchhändler will den vorsichtigeren Bericht, verlangt aber die Namen aller Beteiligten. Eine falsche Beschuldigung würde im Viertel länger leben als der Bogen.",
      "choices": [
        {
          "label": "Nur die belegte Beobachtung drucken",
          "result": "Die fehlende Menge erscheint im Bericht, die Namen der Umstehenden bleiben draußen.",
          "target": "bogen-0-8"
        },
        {
          "label": "Den Bericht mit Herkunft versehen",
          "result": "Die Leser erfahren, an welcher Stelle sich die Nachricht veränderte.",
          "target": "bogen-0-8"
        }
      ],
      "recalls": {}
    },
    "bogen-0-8": {
      "chapter": 9,
      "art": 9,
      "note": "Im Sommer 1789 trafen knappe Versorgung, politische Unruhe und rasch verbreitete Gerüchte zusammen. Der bestimmte Mehlwagen dieser Episode ist fiktiv.",
      "place": "Paris",
      "title": "Das Blatt erreicht den Topf",
      "text": "Am nächsten Morgen hält Mutter den fertigen Bogen mit zwei Fingern über den Dampf der Suppe. „Und was kostet mich diese Nachricht?“ Für sie zählt, ob morgen Mehl ankommt. Du brauchst die Erklärung jener Menschen, die den Ersatz besorgen sollen.",
      "choices": [
        {
          "label": "Bei der Müllerin nach dem Termin fragen",
          "result": "Der Ersatz ist bestellt. Einen festen Ankunftstag verspricht sie nicht.",
          "target": "bogen-0-9"
        },
        {
          "label": "Am Stand den heutigen Bestand angeben",
          "result": "Die Kundschaft weiß, wie viele Mahlzeiten heute tatsächlich reichen.",
          "target": "bogen-0-9"
        }
      ],
      "recalls": {
        "bogen-0-4:0": "Sie bestätigt den Schaden an ihrer Ware und widerspricht der Raubgeschichte öffentlich.",
        "bogen-0-4:1": "Der Meister bekommt einen überprüften Satz, noch bevor die Form geschlossen ist.",
        "bogen-0-7:0": "Die fehlende Menge erscheint im Bericht, die Namen der Umstehenden bleiben draußen.",
        "bogen-0-7:1": "Die Leser erfahren, an welcher Stelle sich die Nachricht veränderte."
      }
    },
    "bogen-0-9": {
      "chapter": 10,
      "art": 4,
      "note": "Im Sommer 1789 trafen knappe Versorgung, politische Unruhe und rasch verbreitete Gerüchte zusammen. Der bestimmte Mehlwagen dieser Episode ist fiktiv.",
      "place": "Paris",
      "title": "Ein leeres Rechteck",
      "text": "In der nächsten Ausgabe ist Platz für eine Antwort. Ein Käufer schickt eine wütende Forderung, die Müllerin ein ruhiges Angebot. Der Meister würde die lautere Zeile größer setzen. Du kannst einen anderen Aufbau durchsetzen, wenn du den Satz selbst umstellst.",
      "choices": [
        {
          "label": "Beide Texte in gleicher Größe setzen",
          "result": "Die Leser müssen die Aussagen nach ihrem Inhalt unterscheiden.",
          "target": "bogen-0-10"
        },
        {
          "label": "Die Antwort unmittelbar neben den Vorwurf setzen",
          "result": "Wer den Vorwurf liest, sieht die Erklärung an derselben Stelle.",
          "target": "bogen-0-10"
        }
      ],
      "recalls": {}
    },
    "bogen-0-10": {
      "chapter": 11,
      "art": 5,
      "note": "Im Sommer 1789 trafen knappe Versorgung, politische Unruhe und rasch verbreitete Gerüchte zusammen. Der bestimmte Mehlwagen dieser Episode ist fiktiv.",
      "place": "Paris",
      "title": "Die kleine Ausgabe",
      "text": "Die Kundin von der ersten Stunde kommt wieder. Sie möchte keine Schlagzeile, sondern ein Blatt, das sich am Stand benutzen lässt. Du schließt deinen ersten eigenen Auftrag ab. Welche Regel soll für die nächsten Marktberichte gelten?",
      "choices": [
        {
          "label": "Liefermeldungen erst mit Herkunft drucken",
          "result": "Dein Bogen nennt, wer einen Eingang tatsächlich bestätigt hat.",
          "target": "weg-3"
        },
        {
          "label": "Den Stand mit einer offenen Frage enden lassen",
          "result": "Marktfrauen können berichtigen, was aus der Druckerei anders aussieht als vor der Halle.",
          "target": "weg-3"
        }
      ],
      "recalls": {}
    },
    "ausklang-0": {
      "chapter": 18,
      "art": 13,
      "note": "Im Sommer 1789 trafen knappe Versorgung, politische Unruhe und rasch verbreitete Gerüchte zusammen. Der bestimmte Mehlwagen dieser Episode ist fiktiv.",
      "place": "Wem gehört die gedruckte Zeile?",
      "title": "Die Frau mit dem blauen Wagenrad",
      "text": "Nach Thermidor kommt die Müllerin wieder in die Werkstatt. Sie erkennt das Blatt über ihren fehlenden Sack. Einige im Viertel erinnern sich nur an die erste Raubgeschichte. Du kannst dein erstes Druckwerk ergänzen oder die Frau selbst vor ihren Kundinnen sprechen lassen.",
      "choices": [
        {
          "label": "Den korrigierten Bericht neu auflegen",
          "result": "",
          "target": "epilog-0-0",
          "immediateEnd": true
        },
        {
          "label": "Die Müllerin bei einer Lesestunde einführen",
          "result": "",
          "target": "epilog-0-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Dein Bogen nennt, wer einen Eingang tatsächlich bestätigt hat.",
        "bogen-0-10:1": "Marktfrauen können berichtigen, was aus der Druckerei anders aussieht als vor der Halle."
      }
    },
    "ausklang-1": {
      "chapter": 18,
      "art": 13,
      "note": "Nachrichten liefen über Druckereien, Gasthäuser, Briefwechsel und mündliche Berichte. Vor dem Druck standen Satz, Korrektur und Papierbeschaffung.",
      "place": "Wem gehört die gedruckte Zeile?",
      "title": "Der Fleck auf der Abschrift",
      "text": "Im letzten Heft liegt noch die Abschrift aus der Schenke. Zwei beinahe gleich aussehende Wörter machten damals den Unterschied. Deine jüngere Kollegin will die Seite als Beispiel behalten, während Mutter eine verständliche Fassung für den Markt braucht.",
      "choices": [
        {
          "label": "Die Fassungen nebeneinander drucken",
          "result": "",
          "target": "epilog-1-0",
          "immediateEnd": true
        },
        {
          "label": "Die Geschichte am Stand vorlesen",
          "result": "",
          "target": "epilog-1-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-0-10:0": "Dein Bogen nennt, wer einen Eingang tatsächlich bestätigt hat.",
        "bogen-0-10:1": "Marktfrauen können berichtigen, was aus der Druckerei anders aussieht als vor der Halle."
      }
    },
    "bogen-1-0": {
      "chapter": 4,
      "art": 9,
      "note": "Brot war für viele Haushalte der größte alltägliche Kostenpunkt. Getreidehandel und tatsächlicher Zugang zu Brot waren Gegenstand heftiger Konflikte.",
      "place": "Paris",
      "title": "Der Topf für morgen",
      "text": "Am Stand fehlen morgens drei Handvoll Mehl. Mutter klopft den Sack aus. „Wenn ich ihn heute ganz leere, gibt es morgen Wasser mit Zwiebeln.“ Hinter ihr stehen Menschen, die von den Ereignissen im Juli reden und trotzdem jetzt ihr Mittagessen brauchen.",
      "choices": [
        {
          "label": "Die Zahl der Portionen offen ansagen",
          "result": "Die letzten Wartenden wissen rechtzeitig, dass sie anderswo suchen müssen.",
          "target": "bogen-1-1"
        },
        {
          "label": "Die Nachbarstände nach Erbsen fragen",
          "result": "Eine Verkäuferin kann etwas abgeben, wenn ihr ihren Sack mit vom Wagen holt.",
          "target": "bogen-1-1"
        }
      ],
      "recalls": {}
    },
    "bogen-1-1": {
      "chapter": 5,
      "art": 7,
      "note": "Brot war für viele Haushalte der größte alltägliche Kostenpunkt. Getreidehandel und tatsächlicher Zugang zu Brot waren Gegenstand heftiger Konflikte.",
      "place": "Paris",
      "title": "Zwei Angebote",
      "text": "Eine Fuhrfrau fährt morgen früh zur Mühle. Sie würde dir Mehl direkt verkaufen. Ein Bäcker aus der Straße bietet dagegen an, Brot vom Vortag für die Suppe zu liefern. Bei ihm bleibt ihr im Viertel. Auf dem Wagen lernst du, wo die Versorgung stockt.",
      "choices": [
        {
          "label": "Mit der Fuhrfrau zur Mühle fahren",
          "result": "Du nimmst Mutters Einkaufstuch mit und sitzt vor Tagesanbruch auf dem Bock.",
          "target": "bogen-1-2"
        },
        {
          "label": "Mit dem Bäcker die Abendlieferung übernehmen",
          "result": "Er legt dir einen Schlüssel zur Hintertür neben den leeren Korb.",
          "target": "bogen-1-5"
        }
      ],
      "recalls": {}
    },
    "bogen-1-2": {
      "chapter": 6,
      "art": 8,
      "note": "Brot war für viele Haushalte der größte alltägliche Kostenpunkt. Getreidehandel und tatsächlicher Zugang zu Brot waren Gegenstand heftiger Konflikte.",
      "place": "Paris",
      "title": "Der Sack mit der Naht",
      "text": "Am Mühlentor ist der billigste Sack an einer Stelle feucht. Trockener ist ein zweiter, doch sein Preis würde sämtliche Münzen verschlingen. Mutter vertraut darauf, dass du ihr den Unterschied erklären kannst.",
      "choices": [
        {
          "label": "Mit der Hand eine Probe nehmen",
          "result": "In der feuchten Ecke klebt das Mehl bereits; die trockene Mitte ist brauchbar.",
          "target": "bogen-1-3"
        },
        {
          "label": "Die Müllerin um eine kleinere Menge bitten",
          "result": "Du bekommst eine trockene Teilmenge, die für weniger Portionen reicht.",
          "target": "bogen-1-3"
        }
      ],
      "recalls": {}
    },
    "bogen-1-3": {
      "chapter": 7,
      "art": 8,
      "note": "Brot war für viele Haushalte der größte alltägliche Kostenpunkt. Getreidehandel und tatsächlicher Zugang zu Brot waren Gegenstand heftiger Konflikte.",
      "place": "Paris",
      "title": "Warten an der Schranke",
      "text": "Zwei Wagen verstellen den Rückweg. Der Fahrer vor euch will die eingetragene Menge prüfen lassen. Steigt ihr ab und helft, erreicht ihr den Markt spät. Wartet ihr nur, könnte der ganze Zug bis Mittag stehen.",
      "choices": [
        {
          "label": "Die Säcke sichtbar zählen helfen",
          "result": "Beide Fahrer sehen dieselbe Zahl. Die Reihe setzt sich wieder in Bewegung.",
          "target": "bogen-1-4"
        },
        {
          "label": "Der Mutter eine Nachricht schicken",
          "result": "Ein Fußgänger nimmt den Zettel mit. Mutter beginnt zunächst mit der dünneren Suppe.",
          "target": "bogen-1-4"
        }
      ],
      "recalls": {}
    },
    "bogen-1-4": {
      "chapter": 8,
      "art": 8,
      "note": "Brot war für viele Haushalte der größte alltägliche Kostenpunkt. Getreidehandel und tatsächlicher Zugang zu Brot waren Gegenstand heftiger Konflikte.",
      "place": "Paris",
      "title": "Der Preis im Regen",
      "text": "Als ihr wieder in Paris seid, weicht der Regen das Packtuch auf. Eine Frau aus der Schlange bietet Hilfe beim Tragen an. Sie will eine Portion für ihre kranke Schwester mitnehmen. Es ist ihre eigene Zeit, die euer Mehl trocken hält.",
      "choices": [
        {
          "label": "Ihr die erste Schale zurückstellen",
          "result": "Die Schwester bekommt eine Mahlzeit, ehe der Verkauf beginnt.",
          "target": "bogen-1-8"
        },
        {
          "label": "Ihr ein trockenes Bündel zum Heimweg geben",
          "result": "Die Frau kann selbst kochen und muss später nicht erneut anstehen.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-5": {
      "chapter": 6,
      "art": 7,
      "note": "Kredit, nachbarschaftliche Arbeit und Lebensmittelhandel griffen im städtischen Alltag ineinander. Die konkrete Absprache ist für das Spiel erfunden.",
      "place": "Paris",
      "title": "Das Brot von gestern",
      "text": "Der Bäcker zählt harte Laibe und weichere Stücke getrennt. Hartes Brot quillt in heißer Brühe gut auf. Kundinnen mit kleinen Kindern möchten dagegen etwas, das sich ohne Feuer essen lässt. Du musst sortieren, ehe der Laden schließt.",
      "choices": [
        {
          "label": "Weiches für die Heimwege zurücklegen",
          "result": "Die härteren Stücke gehen morgen in den Topf.",
          "target": "bogen-1-6"
        },
        {
          "label": "Die Käuferinnen selbst wählen lassen",
          "result": "Ein Teil der harten Brote findet schon heute Abend Abnehmer.",
          "target": "bogen-1-6"
        }
      ],
      "recalls": {}
    },
    "bogen-1-6": {
      "chapter": 7,
      "art": 7,
      "note": "Kredit, nachbarschaftliche Arbeit und Lebensmittelhandel griffen im städtischen Alltag ineinander. Die konkrete Absprache ist für das Spiel erfunden.",
      "place": "Paris",
      "title": "Eine Schuld an der Hintertür",
      "text": "Abends klopft ein Lehrling. Sein Vater hat beim Bäcker Schulden, und er soll das Brot unerkannt mitnehmen. Der Meister hat dir den Schlüssel anvertraut. Der Junge ist hungrig und schämt sich für den Auftrag.",
      "choices": [
        {
          "label": "Aus eurer eigenen Portion teilen",
          "result": "Der Junge bekommt etwas zu essen. Der Bestand des Bäckers stimmt weiterhin.",
          "target": "bogen-1-7"
        },
        {
          "label": "Den Bäcker um eine Abmachung bitten",
          "result": "Der Meister vereinbart mit dem Vater eine kleine Rückzahlung nach dem Zahltag.",
          "target": "bogen-1-7"
        }
      ],
      "recalls": {}
    },
    "bogen-1-7": {
      "chapter": 8,
      "art": 7,
      "note": "Kredit, nachbarschaftliche Arbeit und Lebensmittelhandel griffen im städtischen Alltag ineinander. Die konkrete Absprache ist für das Spiel erfunden.",
      "place": "Paris",
      "title": "Die ausgebliebene Lieferung",
      "text": "Am dritten Abend bleibt das Hintertor zu. Der Bäcker hat eine zusätzliche Bestellung für ein Gasthaus angenommen. Er braucht den Erlös für seinen nächsten Mehlsack. Dein Schlüssel hilft wenig, wenn kein Brot mehr im Regal liegt.",
      "choices": [
        {
          "label": "Eine feste Mindestmenge aushandeln",
          "result": "Ein kleiner Korb bleibt künftig für den Stand reserviert.",
          "target": "bogen-1-8"
        },
        {
          "label": "Eine zweite Backstube suchen",
          "result": "Eine Nachbarin kennt eine Witwe mit eigenem Ofen. Ihr werdet weniger abhängig von einem Lieferanten.",
          "target": "bogen-1-8"
        }
      ],
      "recalls": {}
    },
    "bogen-1-8": {
      "chapter": 9,
      "art": 9,
      "note": "Brot war für viele Haushalte der größte alltägliche Kostenpunkt. Getreidehandel und tatsächlicher Zugang zu Brot waren Gegenstand heftiger Konflikte.",
      "place": "Paris",
      "title": "Wer eine Schale erhält",
      "text": "Mutter kann wieder kochen. Nun stehen zwei Menschen mit nur einer Münze vor euch. Die eine trägt Wasser für den Stand, der andere war früh in der Schlange. Er sieht die Helferin an und fragt, ob Arbeit jetzt mehr wert sei als Warten.",
      "choices": [
        {
          "label": "Einen festen Helferanteil vorab abmessen",
          "result": "Die Schlange kann sehen, wie viele Schalen danach zum Verkauf bleiben.",
          "target": "bogen-1-9"
        },
        {
          "label": "Die Wartenden in die Abrede einbeziehen",
          "result": "Sie stimmen einer kleinen Teilung zu. Mutter muss morgen klarer zählen.",
          "target": "bogen-1-9"
        }
      ],
      "recalls": {
        "bogen-1-4:0": "Die Schwester bekommt eine Mahlzeit, ehe der Verkauf beginnt.",
        "bogen-1-4:1": "Die Frau kann selbst kochen und muss später nicht erneut anstehen.",
        "bogen-1-7:0": "Ein kleiner Korb bleibt künftig für den Stand reserviert.",
        "bogen-1-7:1": "Eine Nachbarin kennt eine Witwe mit eigenem Ofen. Ihr werdet weniger abhängig von einem Lieferanten."
      }
    },
    "bogen-1-9": {
      "chapter": 10,
      "art": 9,
      "note": "Brot war für viele Haushalte der größte alltägliche Kostenpunkt. Getreidehandel und tatsächlicher Zugang zu Brot waren Gegenstand heftiger Konflikte.",
      "place": "Paris",
      "title": "Die Rechnung an der Kelle",
      "text": "Auf dem Preiszettel steht noch die vorige Menge. Mutter will ihn nicht ändern, ehe du die Woche nachgerechnet hast. Vom ersten Mangel bleiben neben den Ausgaben auch Stunden, die für andere Arbeit fehlten.",
      "choices": [
        {
          "label": "Die Wegezeit mitrechnen",
          "result": "Der scheinbar billige Einkauf erweist sich als anstrengender, als sein Preis verrät.",
          "target": "bogen-1-10"
        },
        {
          "label": "Die Wirkung pro Topf berechnen",
          "result": "Du kannst zeigen, welche Mischung für eine Familie wirklich reicht.",
          "target": "bogen-1-10"
        }
      ],
      "recalls": {}
    },
    "bogen-1-10": {
      "chapter": 11,
      "art": 9,
      "note": "Brot war für viele Haushalte der größte alltägliche Kostenpunkt. Getreidehandel und tatsächlicher Zugang zu Brot waren Gegenstand heftiger Konflikte.",
      "place": "Paris",
      "title": "Mutters Frage",
      "text": "„Würdest du mitgehen, wenn wir dem König selbst sagen, was hier fehlt?“ Noch ist es Sommer. Die Frauen vor dem Topf sammeln ihre Forderungen. Deine Woche hat aus der Klage über teures Brot etwas sehr Bestimmtes gemacht.",
      "choices": [
        {
          "label": "Die Rechnung aufbewahren",
          "result": "Wenn die Frauen im Herbst gehen, ist aus deiner Beobachtung eine belegte Forderung geworden.",
          "target": "weg-6"
        },
        {
          "label": "Eine Kundin ihre Erfahrung diktieren lassen",
          "result": "Mutters Geschichte über den Preis hat nun die Stimme derjenigen, die zuletzt in der Schlange stand.",
          "target": "weg-6"
        }
      ],
      "recalls": {}
    },
    "ausklang-2": {
      "chapter": 18,
      "art": 13,
      "note": "Brot war für viele Haushalte der größte alltägliche Kostenpunkt. Getreidehandel und tatsächlicher Zugang zu Brot waren Gegenstand heftiger Konflikte.",
      "place": "Wem gehört die gedruckte Zeile?",
      "title": "Das Einkaufstuch",
      "text": "Mutter klappt das alte Tuch auf. In einer Falte sitzt noch Mehlstaub. Was der volle Topf kostete, steht im Heft. Was der Weg zur Mühle gekostet hat, steht nirgends. Deine letzte Seite ist frei. Welche Arbeit machst du darin sichtbar?",
      "choices": [
        {
          "label": "Den Weg der Fuhrfrau erzählen",
          "result": "",
          "target": "epilog-2-0",
          "immediateEnd": true
        },
        {
          "label": "Die Rechnung einer Käuferin abdrucken",
          "result": "",
          "target": "epilog-2-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Wenn die Frauen im Herbst gehen, ist aus deiner Beobachtung eine belegte Forderung geworden.",
        "bogen-1-10:1": "Mutters Geschichte über den Preis hat nun die Stimme derjenigen, die zuletzt in der Schlange stand."
      }
    },
    "ausklang-3": {
      "chapter": 18,
      "art": 13,
      "note": "Kredit, nachbarschaftliche Arbeit und Lebensmittelhandel griffen im städtischen Alltag ineinander. Die konkrete Absprache ist für das Spiel erfunden.",
      "place": "Wem gehört die gedruckte Zeile?",
      "title": "Der Schlüssel zur Backstube",
      "text": "Der Bäcker möchte den Hintertürschlüssel zurück. Seine Tochter übernimmt die Abendlieferung. Eine feste Mindestmenge würde den Stand deiner Mutter schützen; freie Entscheidung am Abend gäbe der Tochter selbst mehr Spielraum. Deine alte Abrede entscheidet das nicht für sie.",
      "choices": [
        {
          "label": "Eine kleine Mindestlieferung erneuern",
          "result": "",
          "target": "epilog-3-0",
          "immediateEnd": true
        },
        {
          "label": "Zusammen eine neue Liste am Stand führen",
          "result": "",
          "target": "epilog-3-1",
          "immediateEnd": true
        }
      ],
      "recalls": {
        "bogen-1-10:0": "Wenn die Frauen im Herbst gehen, ist aus deiner Beobachtung eine belegte Forderung geworden.",
        "bogen-1-10:1": "Mutters Geschichte über den Preis hat nun die Stimme derjenigen, die zuletzt in der Schlange stand."
      }
    }
  },
  "endings": {
    "ende-0": {
      "title": "Ein Preis in Druckerschwärze",
      "text": "Deine Druckerhände machen aus einer flüchtigen Preisangabe eine nachlesbare Geschichte. Der nächste Marktbericht trägt die Stimme einer Frau aus der Schlange."
    },
    "ende-1": {
      "title": "Die gebundene Stimme",
      "text": "Eine kleine Sammlung verlässt die Druckerei. Wer sie öffnet, findet Rechte, Forderungen und die Spuren ihrer Begrenzung auf demselben Papier."
    },
    "ende-2": {
      "title": "Der Tisch am Markt",
      "text": "Mutter stellt wieder den Topf auf. Neben der Kelle liegt dein Bericht. Die Frauen lesen darin von Entscheidungen, die sie aus dem eigenen Alltag kennen."
    },
    "ende-3": {
      "title": "Ein Heft aus der Schlange",
      "text": "Die Mappe wächst hinter dem Stand weiter. Wer sonst nur kurz eine Schale abholt, kann darin erzählen, was eine große Erklärung für eine einzelne Mahlzeit bedeutet."
    },
    "epilog-0-0": {
      "title": "Der zweite Druck",
      "text": "Auf derselben Seite stehen nun Meldung, Beobachtung und Berichtigung. Ein Leser kann verfolgen, wo aus einem Unfall ein falscher Vorwurf wurde."
    },
    "epilog-0-1": {
      "title": "Die Stimme vom Fuhrhof",
      "text": "Die Müllerin erzählt vom Radbruch und vom geretteten Mehl. Mutter hört im Publikum zu. Aus der alten Schlange ist ein Ort geworden, an dem Betroffene selbst antworten können."
    },
    "epilog-1-0": {
      "title": "Der schmale Rand",
      "text": "Wer den Marktbericht aufschlägt, sieht am Rand, wann und warum sich die Nachricht änderte. Aus deiner ersten Prüfung wird eine Arbeitsweise für die nächste Setzerin."
    },
    "epilog-1-1": {
      "title": "Nachrichten am Suppentopf",
      "text": "Deine Mutter legt die Kelle hin. Die Wartenden fragen nach, welcher Mensch was tatsächlich sah. Der fertige Bericht gehört jetzt auch denen, die keinen eigenen Bogen kaufen können."
    },
    "epilog-2-0": {
      "title": "Der Weg eines Sacks",
      "text": "Auf deiner letzten Seite fährt eine Frau im Regen an der Schranke vor. Das teure Brot vom ersten Morgen bekommt eine Vorgeschichte, die auf keinem Preisschild stand."
    },
    "epilog-2-1": {
      "title": "Eine Schale in der Hand",
      "text": "Zwischen der großen Erklärung von Rechten und dem Boden einer Suppenschale findet eine Käuferin ihren eigenen Tag wieder. Ihre Frage steht in ihren Worten dort."
    },
    "epilog-3-0": {
      "title": "Der Korb vor Ladenschluss",
      "text": "Die Tochter legt den ersten Korb zurück. Mutter weiß vor dem Kochen, worauf sie bauen kann, und die Lieferantin hat ihren eigenen Preis verhandelt."
    },
    "epilog-3-1": {
      "title": "Der Abendzettel",
      "text": "Jeden Abend wird öffentlich sichtbar, was morgen reicht. Die Kundschaft kennt den Unterschied zwischen einer zugesagten Portion und einer Hoffnung."
    }
  },
  "afterword": {},
  "color": "#41436c",
  "foil": "#f0b28a",
  "chapters": 18,
  "endingRouteScene": "weg-2-1",
  "endArt": 13,
  "theme": "Wem gehört die gedruckte Zeile?",
  "goal": "Die Rechnung und die Stimme der Menschen vom Markt bis in eine lesbare Ausgabe bringen.",
  "coverArt": 10,
  "acts": [
    "Der fehlende Laib",
    "Luciles erste Ausgabe",
    "Mutters Suppentopf",
    "Wessen Wort gilt?",
    "Die Frauen verlieren ihren Raum",
    "Das Blatt nach Thermidor"
  ],
  "routeEndings": {
    "bogen-0-2": "ausklang-0",
    "bogen-0-5": "ausklang-1",
    "bogen-1-2": "ausklang-2",
    "bogen-1-5": "ausklang-3"
  }
};
