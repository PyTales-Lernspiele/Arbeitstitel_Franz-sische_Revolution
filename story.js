const story = {
  "title": "Die Setzerin von Paris",
  "subtitle": "Brot, Papier und die Rechte der Frauen",
  "period": "Paris · 1789–1794",
  "role": "Du spielst Lucile. Zwischen dem Marktstand deiner Mutter und einer Druckerpresse verändern sich die Wörter, mit denen Menschen Freiheit einfordern.",
  "intro": "Paris, April 1789. Du heißt Lucile und legst in einer Druckerei frisch bedruckte Bögen zum Trocknen aus. Deine Mutter verkauft Suppe an den Markthallen. Heute reicht dein Lohn für einen Laib weniger. An der Presse wird gerade Platz für einen neuen Auftrag frei.",
  "images": [
    "Frauen und Brot auf einem Pariser Markt.",
    "Eine Setzerin in einer Druckwerkstatt.",
    "Eine politische Versammlung während der Revolution.",
    "Anschläge auf einer Pariser Straße."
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
      "art": 0,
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
          "target": "weg-3"
        },
        {
          "label": "Unbestätigtes kennzeichnen",
          "result": "Der Setzer lässt Platz für einen späteren Nachtrag und übergibt dir die Korrekturen.",
          "target": "weg-3"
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
          "target": "weg-6"
        },
        {
          "label": "Eine Vertretung organisieren",
          "result": "Ihr könnt euch am Stand abwechseln und trotzdem zu Versammlungen gehen.",
          "target": "weg-6"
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
      "chapter": 4,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Paris",
      "title": "Die Erklärung an der Wand",
      "art": 1,
      "text": "August 1789. Der Meister druckt die Erklärung der Menschen- und Bürgerrechte. Eine Kundin fragt, warum sie ihre Steuern bezahlt, aber bei Entscheidungen so wenig mitzureden hat.",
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
      "recalls": {}
    },
    "weg-4-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Paris",
      "title": "Eine Stimme aus Papier",
      "art": 1,
      "text": "1791. Jemand bringt Olympe de Gouges’ Erklärung der Rechte der Frau und Bürgerin herein. Eine Freundin deiner Mutter möchte sie mit anderen lesen. Der Auftrag für zahlende Kundschaft drängt.",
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
      "recalls": {}
    },
    "weg-5-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Paris",
      "title": "Wer bürgt für das Wort?",
      "art": 1,
      "text": "Herbst 1792. Die Monarchie ist abgeschafft. Ein Kunde bestellt ein Blatt, das einen Nachbarn ohne Beleg zum Feind erklärt. Eine Ablehnung könnte euch Aufträge kosten.",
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
      }
    },
    "weg-6-0": {
      "chapter": 4,
      "place": "Der Weg nach Versailles",
      "title": "Die Gehenden begleiten",
      "art": 0,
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
      "chapter": 4,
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
      "chapter": 4,
      "place": "Paris",
      "title": "Der Weg nach Versailles",
      "art": 0,
      "text": "Oktober 1789. Seit dem Morgen ziehen Frauen aus den Marktvierteln nach Versailles. Mutter kann den Suppentopf kaum allein tragen. Du kannst einen Teil des Weges mitgehen oder am Stand Nachrichten sammeln.",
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
      "recalls": {}
    },
    "weg-7-0": {
      "chapter": 5,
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
      "chapter": 5,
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
      "chapter": 5,
      "place": "Paris",
      "title": "Papier für eine Mahlzeit",
      "art": 0,
      "text": "1791. Auf dem Markt bezahlt eine Kundin mit einem Assignaten. Der Lieferant deiner Mutter möchte klingende Münze. Der Topf ist fast leer.",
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
      "recalls": {}
    },
    "weg-8-0": {
      "chapter": 6,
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
      "chapter": 6,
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
      "chapter": 6,
      "place": "Paris",
      "title": "Die Waage am Stand",
      "art": 0,
      "text": "1793. Neue Regeln sollen Preise begrenzen. Ein Kunde verlangt mehr für sein Geld, als die volle Kelle fasst. Neben dem Stand stehen schon die nächsten zehn Menschen.",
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
      }
    },
    "weg-9-0": {
      "chapter": 7,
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
      "chapter": 7,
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
      "chapter": 7,
      "place": "Paris",
      "title": "Der geschlossene Klub",
      "art": 2,
      "text": "Ende 1793. Eine Freundin kommt mit zusammengerolltem Papier. Politische Frauenklubs dürfen nicht mehr tagen. Sie bittet dich, die Namen der Teilnehmerinnen aus einer alten Ankündigung zu nehmen, die noch im Laden liegt.",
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
      }
    },
    "weg-10-0": {
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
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
      "chapter": 8,
      "place": "Paris",
      "title": "Das Datum im neuen Kalender",
      "art": 0,
      "text": "Im Frühjahr 1794 erhältst du eine Rechnung mit einem Monatsnamen, den Mutter nicht auf Anhieb versteht. Im alten Haushaltsbuch steht noch der gewohnte Kalender. Eine Frist verstreicht, wenn ihr euch verrechnet.",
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
      "recalls": {}
    },
    "weg-11-0": {
      "chapter": 9,
      "place": "Das Blatt nach Thermidor",
      "title": "Einen Marktbericht verfassen",
      "art": 1,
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
      "chapter": 9,
      "place": "Das Blatt nach Thermidor",
      "title": "Eine kleine Lesemappe binden",
      "art": 1,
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
      "chapter": 9,
      "place": "Paris",
      "title": "Das Blatt nach Thermidor",
      "art": 1,
      "text": "Sommer 1794. Robespierre ist gestürzt. An den Wänden erscheinen neue Anklagen und Gegendarstellungen. Deine Mutter setzt eine Schale Suppe neben deine alten Notizen. Was sollen Menschen später aus euren Jahren erfahren?",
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
    }
  },
  "afterword": {},
  "color": "#41436c",
  "foil": "#f0b28a",
  "chapters": 9,
  "endingRouteScene": "weg-2-1",
  "endArt": 1
};
