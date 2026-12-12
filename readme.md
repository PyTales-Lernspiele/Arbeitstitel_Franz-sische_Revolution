# Die Setzerin von Paris

Paris, 1789–1794. In der Brotschlange hält die Wäscherin Margot einer Nachbarin den Platz frei. Am Abend kommt sie in die Druckwerkstatt, um zu lesen, was aus ihren Worten geworden ist. Du gibst der jungen Setzerin einen Namen und entscheidest mit Margot, was auf den Bogen passt.

[Auf GitHub Pages spielen](https://pytales-lernspiele.github.io/Arbeitstitel_Franz-sische_Revolution/)

## Spielen

Die Geschichte beginnt direkt in der Brotschlange. Am Setzkasten lassen sich einzelne Lettern antippen oder per Tastatur eingeben. Zwei der drei belegten Absätze passen auf das erste Blatt. Später vergleichst du zwei historische Artikel und setzt eine Randglosse. Mit Ninon berichtest und verkaufst du auf der Straße. Mit Adèle schreibst du Eingaben und begleitest eine Leserin bis vor den Versammlungssaal.

Mit den Pfeiltasten wechselst du zwischen den Fächern des Setzkastens. Um eine Letter auszutauschen, wähle sie in der gesetzten Zeile aus und setze die richtige an ihre Stelle. Im Quellenvergleich siehst du die markierten Wörter gleichzeitig auf Französisch und Deutsch.

Die **Druckmappe** bewahrt deinen Entwurf, die fertigen Blätter und die Briefe auf. Sobald Rose dir ihre Rechnung zeigt, kannst du ihren Bogen wenden und die Einträge prüfen. Über **Blätter ausdrucken** erhältst du die fertigen Drucke und im weiteren Verlauf auch die Rückseite und die letzte Ergänzung von 1794.

Der Browser speichert den aktuellen Stand. Im Menü **Spielstand** lässt sich zusätzlich ein Lesezeichen setzen, das auch einen Neubeginn überdauert. Über **Spielweg** kannst du zu einer früheren Stelle zurückkehren und dort neu entscheiden. Beim Bestätigen ersetzt der neue Weg die späteren Entscheidungen im automatischen Spielstand.

## Historische Grundlage

Die Werkstatt kennzeichnet französische Originalwörter, die deutschen Übersetzungen für dieses Spiel und die erfundenen Texte. Im Quellenverzeichnis stehen Ausgaben, Seiten und Links, darunter Artikel VI der Erklärung von 1789 und Olympe de Gouges’ Gegenentwurf von 1791. Fragen unter den Entscheidungen führen zu den passenden Belegen. Der Druckvermerk der Witwe Delaguette (Paris, 1790) und ein Auftrag an die Witwe Lejay (1792) belegen Frauen als Inhaberinnen von Druckbetrieben. Die Ausbildung der Setzerin im Haushalt ihrer Tante ist eine erzählerische Rekonstruktion. Die Szenenbilder wurden mit Bildgenerierung für das Spiel erstellt.

## Lokal starten

Das Spiel besteht aus statischen Dateien. Im Stammverzeichnis des Repositorys lässt es sich über einen lokalen Webserver öffnen.

```sh
python3 -m http.server 3000
```

[Lokales Spiel öffnen](http://localhost:3000/)

## Browserprüfung

Die Regressionstests starten ihren eigenen lokalen Server. Mit installiertem Python-Playwright und Playwright-Chromium genügt dieser Aufruf.

```sh
python3 tests/test_spiel.py
```

Für ein vorhandenes System-Chromium lässt sich der Pfad angeben.

```sh
CHROMIUM_PATH=/usr/bin/chromium python3 tests/test_spiel.py
```

Die Tests spielen die drei Enden, setzen verschiedene Blätter und vergleichen sie mit dem später wiedergefundenen Druck. Sie bedienen das Spiel unter anderem per Tastatur und emulierter Berührung und prüfen das Lesezeichen nach einem Neubeginn.

Die GitHub-Pages-Fassung wird aus dem Stamm von `gh-pages` veröffentlicht. Die selbst gehosteten Schriften Barlow und Baskervville sowie ihre OFL-Lizenzen liegen in `schriften/`.
