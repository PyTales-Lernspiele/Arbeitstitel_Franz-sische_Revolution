'use strict';

const documents = [
  {
    id: '1789',
    title: 'Déclaration des droits de l’homme et du citoyen',
    fr: 'La loi est l’expression de la volonté générale. Tous les citoyens ont le droit de concourir personnellement, ou par leurs représentants, à sa formation.',
    de: 'Das Gesetz ist der Ausdruck des allgemeinen Willens. Alle Bürger haben das Recht, persönlich oder durch ihre Vertreter an seiner Entstehung mitzuwirken.',
    citation: 'Nationalversammlung, Sitzung vom 21. August 1789. Wortlaut des späteren Artikels VI der Erklärung vom 26. August. J. Mavidal und É. Laurent (Hg.), Archives parlementaires, 1. Serie, Bd. VIII, Paris 1875, S. 466.',
    context: 'Nach mehreren Änderungsvorschlägen nimmt die Versammlung diesen Wortlaut an. Im Spiel liest du einen Ausschnitt aus dem Beschluss in der späteren Quellenedition. Wer an den Wahlen teilnehmen durfte, regelte das Wahlrecht. Frauen erhielten kein Stimmrecht für die Nationalversammlung.',
    url: 'https://stacks.stanford.edu/image/iiif/bm916nx5550%2Fbm916nx5550_00_0535/full/1600,/0/default.jpg',
    altUrl: 'https://raw.githubusercontent.com/ARTFL-Project/archives_parlementaires/d4847e6e4d03c4353911811696a90c48f9874a11/texts/APvol08.tei',
    altLabel: 'Transkription des Bandes · Suche nach „Tous les citoyens ont le droit“'
  },
  {
    id: '1791',
    title: 'Déclaration des droits de la femme et de la citoyenne',
    fr: 'La Loi doit être l’expression de la volonté générale ; toutes les Citoyennes et Citoyens doivent concourir personellement, ou par leurs représentans, à sa formation',
    de: 'Das Gesetz soll der Ausdruck des allgemeinen Willens sein. Alle Bürgerinnen und Bürger sollen persönlich oder durch ihre Vertreter an seiner Entstehung mitwirken.',
    citation: 'Olympe de Gouges, Les droits de la femme. A la Reine, [Paris, 1791], Art. VI, Auszug, S. 8. Bibliothèque nationale de France, département Droit, économie, politique, 2012-100563, Bild 8.',
    context: 'De Gouges veröffentlicht eine Forderung an die Gesetzgebenden. Wer in der Werkstatt „sollen“ vorliest, spricht aus, was eine Autorin erreichen will. Die Schreibungen „personellement“ und „représentans“ stehen so im Druck.',
    url: 'https://gallica.bnf.fr/ark:/12148/bpt6k64848397/f8.item',
    altUrl: 'https://github.com/tonyamart/fr_pamphlets/blob/c95ecc114e65d712c6ff3f00df9f980eaec55009/experiment_galerie_2/corpus_raw/Gouges_426.txt#L151-L165',
    altLabel: 'BnF-Textexport mit Seitenwechsel'
  }
];

const scholarship = [
  {
    title: 'Eine Pariser Werkstatt unter dem Namen ihrer Inhaberin',
    scenes: ['evening'],
    question: 'Konnten Frauen eine Druckerei führen?',
    citation: 'Réflexions d’un citoyen sur la nomination à faire des 60 officiers formant le conseil de ville, [Paris, 1790], S. 3, Druckvermerk. Newberry Library, French Revolution Collection, Case FRC 7511.',
    context: 'Der Druckvermerk nennt die Werkstatt der Witwe Delaguette. Unter ihrem Namen erschien eine Schrift über die Besetzung des Stadtrats. Wer dabei einzelne Zeilen setzte, lässt der Druck offen. Die Ausbildung und Handgriffe der jungen Setzerin im Spiel sind erzählerisch rekonstruiert.',
    url: 'https://archive.org/details/rflexionsduncito00unse_3',
    altUrl: 'https://github.com/NewberryDIS/frc-data/blob/7a5d3edd80c48b73d5949da98924f7c5e533d6b2/Metadata/rflexionsduncito00unse_3_meta.xml',
    altLabel: 'Katalogdatensatz der Newberry Library'
  },
  {
    title: 'Ein öffentlicher Auftrag für die Witwe Lejay',
    citation: 'Nationalkonvent, Sitzung vom 20. Dezember 1792, Archives parlementaires, 1. Serie, Bd. LV, S. 184.',
    context: 'Der Konvent bestätigt den mit der Witwe Lejay am 1. Dezember geschlossenen Vertrag. Ihre Druckerei soll Assignaten zu zehn Livres herstellen. Das Protokoll nennt Preis und Auftragsumfang. Eine Frau konnte in Paris einem staatlichen Auftraggeber gegenüber als Vertragspartnerin auftreten.',
    url: 'https://stacks.stanford.edu/image/iiif/bz762hb8755%2Fbz762hb8755_00_0188/full/1600,/0/default.jpg',
    altUrl: 'https://github.com/ARTFL-Project/archives_parlementaires/blob/d4847e6e4d03c4353911811696a90c48f9874a11/texts/APvol55.tei#L17900-L17917',
    altLabel: 'Edition mit Seitenmarken'
  },
  {
    title: 'Brot und Abschriften für die Wartenden',
    scenes: ['streetInquiry', 'petitionTable'],
    question: 'Wie kamen Frauen mit ihrer Brotforderung zu Gehör?',
    citation: 'Nationalversammlung, Sitzung vom 5. Oktober 1789, Archives parlementaires, 1. Serie, Bd. IX, S. 346 und 348.',
    context: 'Maillard trägt die Forderung nach Brot vor. Später verlangen Frauen eine rasche Beratung über Getreide. Das Protokoll vermerkt Abschriften der Beschlüsse für anwesende Bürgerinnen und Bürger. Margots Satz in der Schlange, die Lohnrechnung und der Platztausch sind Spieltexte.',
    url: 'https://stacks.stanford.edu/image/iiif/gc161fd9389%2Fgc161fd9389_0350/full/1600,/0/default.jpg',
    altUrl: 'https://stacks.stanford.edu/image/iiif/gc161fd9389%2Fgc161fd9389_0348/full/1600,/0/default.jpg',
    altLabel: 'Maillards Auftritt · S. 346'
  },
  {
    title: 'Wer galt als politisch „aktiv“?',
    scenes: ['afterCompare'],
    question: 'Wem wollte Sieyès politische Mitsprache zugestehen?',
    citation: 'Emmanuel-Joseph Sieyès, Préliminaire de la Constitution, dem Verfassungsausschuss am 20. und 21. Juli 1789 vorgetragen, Paris, Baudouin, 1789. Newberry Library, Case FRC 25331. Auch in den Archives parlementaires, Bd. VIII, S. 259.',
    context: 'Sieyès unterscheidet in seinem Vorschlag den Schutz, den alle Einwohner genießen sollen, von der aktiven Teilnahme am Zustandekommen der öffentlichen Gewalt. Frauen schließt er ausdrücklich von dieser Teilnahme aus. Sein Vorschlag zeigt, worüber noch vor der Erklärung gestritten wurde.',
    url: 'https://archive.org/details/preliminairedela00siey',
    altUrl: 'https://github.com/NewberryDIS/frc-data/blob/7a5d3edd80c48b73d5949da98924f7c5e533d6b2/OCR_text/preliminairedela00siey_djvu.txt#L866-L889',
    altLabel: 'Bibliothekstranskription der Stelle'
  },
  {
    title: 'Eine Frauendeputation verlangt die Aufhebung der Frauenvereine',
    scenes: ['petitionReturn'],
    question: 'Was verlangten die Frauen vor dem Konvent?',
    citation: 'Nationalkonvent, Sitzung vom 29. Oktober 1793 (8. Brumaire II), Archives parlementaires, 1. Serie, Bd. LXXVIII, S. 20–21. Die Edition gibt die Eingabe mit Hinweis auf zwölf Unterschriften wieder.',
    context: 'Im Streit um die rote Mütze spricht eine Deputierte vor dem Konvent und verlangt die Aufhebung der Frauengesellschaften. Frauen traten als politische Sprecherinnen auf und vertraten dabei gegensätzliche Interessen.',
    url: 'https://stacks.stanford.edu/image/iiif/sd686kk4303%2Fsd686kk4303_00_0026/full/1600,/0/default.jpg',
    altUrl: 'https://github.com/ARTFL-Project/archives_parlementaires/blob/d4847e6e4d03c4353911811696a90c48f9874a11/texts/APvol78.tei#L1957-L1978',
    altLabel: 'Edition der Eingabe'
  },
  {
    title: 'Das Verbot der Frauenclubs',
    scenes: ['streetReturn'],
    question: 'Was verbot der Konvent am 30. Oktober 1793?',
    citation: 'Nationalkonvent, Dekret vom 30. Oktober 1793 (9. Brumaire II), Art. 1–2. Archives parlementaires, 1. Serie, Bd. LXXVIII, S. 48–49.',
    context: 'Artikel 1 verbietet Clubs und Volksgesellschaften von Frauen unter jeder Bezeichnung. Artikel 2 schreibt öffentliche Sitzungen der Volksgesellschaften und der freien Gesellschaften der Künste vor. Das Dekret entzieht organisierten Frauengruppen einen Versammlungsort. Über eine Unterhaltung am Werkstatttisch sagt es nichts.',
    url: 'https://stacks.stanford.edu/image/iiif/sd686kk4303%2Fsd686kk4303_00_0055/full/1600,/0/default.jpg',
    altUrl: 'https://github.com/ARTFL-Project/archives_parlementaires/blob/d4847e6e4d03c4353911811696a90c48f9874a11/texts/APvol78.tei#L4787-L4810',
    altLabel: 'Edition des Dekrets'
  },
  {
    title: 'Die Pariser Druckbetriebe im Umbruch',
    citation: 'Carla Hesse, Publishing and Cultural Politics in Revolutionary Paris, 1789–1810, University of California Press, 1991, Kap. 1 „The Freeing of the Presses, 1788–1791“ und Kap. 2 „The Fall of the Paris Book Guild, 1777–1791“.',
    context: 'Hesse untersucht die Pariser Druck- und Buchhandelsordnung und ihre Auflösung während der Revolution. Die Werkstatt im Spiel ist in dieser Übergangszeit angesiedelt. Der nachweisbare Geschäftsbetrieb von Witwen ist ein anderer Befund als die Frage nach einer geregelten Lehre für Mädchen.',
    url: 'https://publishing.cdlib.org/ucpressebooks/view?docId=ft0z09n7hf&chunk.id=d0e2177',
    altUrl: 'https://publishing.cdlib.org/ucpressebooks/view?docId=ft0z09n7hf&chunk.id=d0e696',
    altLabel: 'Kapitel 1 zur Pressefreiheit'
  },
  {
    title: 'Politisch handeln ohne Stimmrecht',
    scenes: ['streetReading', 'petitionMeeting'],
    question: 'Wie mischten sich Frauen in die Politik ein?',
    citation: 'Joan B. Landes, „The History of Feminism: Marie-Jean-Antoine-Nicolas de Caritat, Marquis de Condorcet“, Stanford Encyclopedia of Philosophy, Ausgabe Frühjahr 2022, Abschnitte 4.2 und 4.3.',
    context: 'Landes beschreibt Frauen als Mitglieder politischer Gesellschaften, auf den Tribünen und auf der Straße. Zuhören, eine Eingabe organisieren und das Wort ergreifen waren unterschiedliche Formen der Beteiligung. Das Stimmrecht bei Wahlen zur Volksvertretung blieb ihnen versagt.',
    url: 'https://plato.stanford.edu/archives/spr2022/entries/histfem-condorcet/#AppConSta'
  }
];
