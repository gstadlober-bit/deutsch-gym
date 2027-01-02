/* =====================================================================
   Explícame el mundo (A2) – Daten für uebungen/explicame/
   Serie für 5. Primaria und schwächere 6. Primaria: Familie Berger aus Graz
   erklärt Kinderfragen in kleinen Dialogen. Vorlage: Tutory-Blätter.

   FAMILIE: die Figuren (Überblicksseite #familie).
   FOLGEN: neueste unten, Adresse uebungen/explicame/#<id>.
     bild, bildAlt        großes Bild zur Situation
     vorDemLesen          [de, es]
     dialog               { auftrag:[de,es], zeilen:[[Name, Text], ...] }
     woerter              [[de, es], ...]
     wortbild             { src, alt, labels:[[Text, x, y], ...] } (x/y in %)
     uebungen             Liste, typ:
       "rf"        Richtig/falsch: items [[Satz, true|false]]
       "paare"     Was passt zusammen: paare [[links, rechts]]
       "luecke"    Lückentext: text mit [Lösung], extra = Ablenkwörter
       "diagramm"  eigene Werte eintragen, Balken wachsen: zeilen, max, einheit
       "kreativ"   Aufgabe ohne Auswertung: optionen [[Titel, Text]]
   ===================================================================== */
const FAMILIE = {
  titel: "Das ist Familie Berger",
  intro: "Familie Berger wohnt in Graz. Das ist eine Stadt in Österreich. Zu Hause gibt es immer viele Fragen: Warum ist das so? Und wer war das?",
  introEs: "La familia Berger vive en Graz, una ciudad de Austria. En casa siempre hay muchas preguntas: ¿Por qué es así? ¿Y quién fue esa persona?",
  personen: [
    ["Mateo", 11, "Er ist in Guatemala geboren. Familie Berger hat ihn adoptiert. Er fragt immer: Warum?", "mateo"],
    ["Mia", 13, "Sie ist die Schwester von Mateo. Sie sieht gern Videos von Influencern.", "mia"],
    ["Ben", 16, "Er ist der große Bruder. Er hört viel Musik und glaubt nicht alles aus dem Internet.", "ben"],
    ["Strudel", 9, "Er ist der Hund der Familie. Er schläft viel und frisst gern Socken.", "strudel"],
    ["Mama (Julia)", 44, "Sie ist Ärztin. Sie weiß viel über den Körper und erklärt gern.", "mama"],
    ["Papa (Thomas)", 46, "Er ist Koch. Mit Mateo kocht er gern Essen aus Guatemala.", "papa"],
    ["Oma Helga", 72, "Sie war Lehrerin. Sie kennt viele Geschichten über berühmte Personen.", "oma"],
    ["Opa Karl", 75, "Er repariert alles selbst. Und er macht gern Witze.", "opa"]
  ],
  frage: ["Wen findest du interessant? Warum?", "¿Quién te parece interesante? ¿Por qué?"],
  satz: "Ich finde … interessant, weil …"
};

const FOLGEN = [
{
  id: "handlinien",
  nr: 1,
  titel: "Warum haben wir Linien in der Hand?",
  bild: "img/folge-1-handlinien.jpg",
  bildAlt: "Mia zeigt Mateo und Mama ein Video auf dem Handy. Mateo schaut auf seine Hand.",
  vorDemLesen: ["Mach deine Hand langsam zu. Was macht die Haut?", "Cierra la mano despacio. ¿Qué hace la piel?"],
  dialog: {
    auftrag: ["Lest den Dialog zu dritt.", "Lean el diálogo en grupos de tres."],
    zeilen: [
      ["Mia", "Schaut mal! Diese Influencerin liest ihre Zukunft aus den Linien in der Hand."],
      ["Mateo", "Quatsch! Aber warum haben wir diese Linien?"],
      ["Mama", "Mach mal eine Faust. Was macht deine Haut?"],
      ["Mateo", "Sie macht Falten. Genau an den Linien!"],
      ["Mama", "Richtig. Beim Greifen braucht die Haut Platz. An den Linien kann sie sich gut falten."],
      ["Mia", "Und ohne Linien?"],
      ["Mama", "Dann ist die Hand nicht so geschickt. Kleine Dinge fallen leichter runter. Und Werkzeuge bauen? Sehr schwierig!"],
      ["Mateo", "Also zeigen meine Linien nicht die Zukunft. Aber sie halten mein Handy!"]
    ]
  },
  woerter: [["die Haut", "la piel"], ["die Zukunft", "el futuro"], ["die Falte", "el pliegue"], ["geschickt", "hábil"], ["die Faust", "el puño"], ["das Werkzeug", "la herramienta"], ["greifen", "agarrar"], ["Quatsch!", "¡Tonterías!"]],
  wortbild: { src: "img/folge-1-hand-woerter.jpg", alt: "Eine offene Hand mit Linien und eine Hand, die einen Stift hält.", labels: [["die Linie", 35, 48], ["die Falte", 74, 60]] },
  uebungen: [
    { typ: "rf", titel: ["Richtig oder falsch? Kreuze an.", "Marca: ¿correcto o falso?"], items: [
      ["Mia sieht ein Video von einer Influencerin.", true],
      ["Mateo glaubt: Die Zukunft steht in der Hand.", false],
      ["Mateos Haut macht Falten an den Linien.", true],
      ["Beim Greifen braucht die Haut Platz.", true],
      ["Mama sagt: Ohne Linien kann man besser greifen.", false]
    ]},
    { typ: "paare", titel: ["Was passt zusammen? Verbinde.", "Une las partes."], paare: [
      ["Die Influencerin liest", "ihre Zukunft aus der Hand."],
      ["Mateo macht", "eine Faust."],
      ["An den Linien kann sich", "die Haut gut falten."],
      ["Ohne Linien fallen", "kleine Dinge leichter runter."],
      ["Ohne Linien ist die Hand", "nicht so geschickt."]
    ]},
    { typ: "luecke", titel: ["Setz die Wörter ein. Zwei Wörter passen nicht.", "Dos palabras sobran."], extra: ["Kuchen", "Nase"],
      text: "Mach deine Hand zu. Jetzt hast du eine [Faust]. Die [Haut] macht kleine [Falten]. Das passiert genau an den [Linien]. So kannst du einen Stift gut [greifen]. Unsere Hände sind sehr [geschickt]. Deshalb können wir [Werkzeuge] bauen." },
    { typ: "diagramm", titel: ["Experiment: Wie geschickt sind deine Hände?", "Experimento: ¿Qué tan hábiles son tus manos?"],
      text: ["Leg 20 Münzen auf den Tisch. Du hast 20 Sekunden. Leg die Münzen in einen Becher, eine nach der anderen. Mach es zuerst mit Daumen, dann ohne Daumen. Trag deine Zahlen ein.", "Pon 20 monedas en la mesa. Tienes 20 segundos para meterlas en un vaso, una por una: primero con el pulgar, después sin el pulgar. Escribe tus resultados."],
      zeilen: ["mit Daumen", "ohne Daumen"], max: 20, einheit: "Münzen" },
    { typ: "kreativ", titel: ["Jetzt wirst du kreativ! Wähl A oder B.", "Elige A o B."], optionen: [
      ["A  Zeichnen", "Zeichne deine Hand mit allen Linien ins Heft. Schreib in jeden Finger ein Wort, das zu dir passt."],
      ["B  Szene", "Ein Kind fragt Mama oder Papa: Warum? Schreibt zu zweit eine kleine Szene mit 6 Sätzen. Spielt sie vor."]
    ]}
  ]
}
];
