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
       "tabelle"   Ankreuzen: spalten [a, b], items [[Satz, Index der richtigen Spalte]]
       "ordnen"    Reihenfolge: items in richtiger Reihenfolge (werden gemischt)
       "zeitleiste" items [[Jahr, Text mit [Zahl]]]
       "raster"    Tabelle zum Ausfüllen: zeilen [[Kopf, Zelle, ...]], Zellen mit [Lösung] werden Eingabefelder
       "saetze"    Sätze bauen: saetze ["Satz in richtiger Reihenfolge."], erstes Wort fett
       "paare"     Was passt zusammen: paare [[links, rechts]]
       "luecke"    Lückentext: text mit [Lösung], extra = Ablenkwörter
       "diagramm"  Balken: zeilen [[Name, fester Wert oder null = selbst eintragen]], max, schritt, einheit
       "kreativ"   Aufgabe ohne Auswertung: text, optionen [[Titel, Text]], gedicht [Zeilen], felder [Satzanfang mit ___]
     steckbrief           { bild, alt, credit, zeilen:[...] }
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
    { typ: "tabelle", titel: ["Richtig oder falsch? Kreuze an.", "Marca con una cruz."], spalten: ["richtig", "falsch"], items: [
      ["Mia sieht ein Video von einer Influencerin.", 0],
      ["Mateo glaubt: Die Zukunft steht in der Hand.", 1],
      ["Mateos Haut macht Falten an den Linien.", 0],
      ["Beim Greifen braucht die Haut Platz.", 0],
      ["Mama sagt: Ohne Linien kann man besser greifen.", 1]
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
      zeilen: [["mit Daumen", null], ["ohne Daumen", null]], max: 20, einheit: "Münze" },
    { typ: "kreativ", titel: ["Jetzt wirst du kreativ! Wähl A oder B.", "Elige A o B."], optionen: [
      ["A  Zeichnen", "Zeichne deine Hand mit allen Linien ins Heft. Schreib in jeden Finger ein Wort, das zu dir passt."],
      ["B  Szene", "Ein Kind fragt Mama oder Papa: Warum? Schreibt zu zweit eine kleine Szene mit 6 Sätzen. Spielt sie vor."]
    ]}
  ]
},
{
  id: "milchzaehne",
  nr: 2,
  titel: "Warum haben wir Milchzähne?",
  bild: "img/folge-2-milchzaehne.jpg",
  bildAlt: "Mateo zeigt Opa Karl seinen Milchzahn. Opa lacht.",
  vorDemLesen: ["Dein Zahn fällt aus. Wohin legst du ihn? Wer kommt in der Nacht?", "Se te cae un diente. ¿Dónde lo pones? ¿Quién viene en la noche?"],
  dialog: {
    auftrag: ["Lest den Dialog zu zweit.", "Lean el diálogo en parejas."],
    zeilen: [
      ["Mateo", "Opa, schau mal! Mein letzter Milchzahn ist weg!"],
      ["Opa", "Super! Heute Nacht kommt die Zahnfee."],
      ["Mateo", "In Guatemala kommt eine Maus! Aber warum haben wir Milchzähne?"],
      ["Opa", "Ein kleines Kind hat einen kleinen Kiefer. Große Zähne haben dort keinen Platz."],
      ["Mateo", "Aber ohne Zähne kann es nicht kauen!"],
      ["Opa", "Genau. Darum kommen zuerst 20 kleine Zähne. Dann wächst der Kiefer. Die Milchzähne fallen aus und die großen Zähne kommen."],
      ["Mateo", "Und danach? Kommen noch einmal neue Zähne?"],
      ["Opa", "Nein, nur beim Zahnarzt! Meine dritten Zähne schlafen nachts im Glas."]
    ]
  },
  woerter: [["der Kiefer", "la mandíbula"], ["der Milchzahn", "el diente de leche"], ["der Platz", "el espacio"], ["die Zahnfee", "el hada de los dientes"], ["kauen", "masticar"], ["die dritten Zähne", "la dentadura postiza"], ["wachsen", "crecer"], ["ausfallen", "caerse"]],
  wortbild: { src: "img/folge-2-kiefer.svg", alt: "Kiefer von einem Kind mit 20 Milchzähnen und von einem Erwachsenen mit bis zu 32 Zähnen.", labels: [] },
  uebungen: [
    { typ: "tabelle", titel: ["Milchzähne oder große Zähne? Kreuze an.", "Marca con una cruz."], spalten: ["Milchzähne", "große Zähne"], items: [
      ["Sie kommen zuerst.", 0],
      ["Ein Mensch hat bis zu 32 davon.", 1],
      ["Sie passen in einen kleinen Kiefer.", 0],
      ["Ein kleines Kind hat 20 davon.", 0],
      ["Nach ihnen kommen keine neuen Zähne.", 1]
    ]},
    { typ: "ordnen", titel: ["Was passiert zuerst? Wähl die Zahlen.", "Elige los números."], items: [
      "Ein Baby hat noch keine Zähne.",
      "Die ersten Milchzähne kommen.",
      "Das Kind ist drei. Es hat 20 Milchzähne.",
      "Mit sechs Jahren fällt der erste Milchzahn aus.",
      "Der letzte Milchzahn ist weg."
    ]},
    { typ: "luecke", titel: ["Setz die Wörter ein. Zwei Wörter passen nicht.", "Dos palabras sobran."], extra: ["Fuß", "schlafen"],
      text: "Der [Kiefer] von einem Kind ist klein. Große Zähne haben dort keinen [Platz]. Aber das Kind muss essen und [kauen]. Darum bekommt es zuerst 20 [Milchzähne]. Später ist der Kiefer groß. Dann fallen die kleinen Zähne [aus] und die großen Zähne [kommen]." },
    { typ: "diagramm", titel: ["Wie viele Zähne hast du?", "¿Cuántos dientes tienes?"],
      text: ["Zähl deine Zähne vor dem Spiegel. Trag die Zahl ein. Dein Balken wächst.", "Cuenta tus dientes frente al espejo. Escribe el número y mira tu barra."],
      zeilen: [["Kind, 3 Jahre", 20], ["ich", null], ["Erwachsene", 32]], max: 32, einheit: "Zahn" },
    { typ: "kreativ", titel: ["Lern das Gedicht auswendig. Mal ein Bild dazu ins Heft.", "Aprende el poema de memoria."],
      gedicht: ["Mein Zahn, der wackelt hin und her.", "Jetzt ist er weg, der Platz ist leer.", "Bald kommt ein neuer, groß und fein.", "Der wird für immer bei mir sein!"] }
  ]
},
{
  id: "frida-kahlo",
  nr: 3,
  titel: "Wer war Frida Kahlo?",
  bild: "img/folge-3-frida-kahlo.jpg",
  bildAlt: "Oma Helga zeigt Mia und Mateo ein Buch mit Bildern von Frida Kahlo.",
  vorDemLesen: ["Machst du gern Selfies? Was sieht man auf deinen Fotos?", "¿Te gusta hacerte selfies? ¿Qué se ve en tus fotos?"],
  dialog: {
    auftrag: ["Lest den Dialog zu dritt.", "Lean el diálogo en grupos de tres."],
    zeilen: [
      ["Mia", "Oma, wer ist die Frau in deinem Buch?"],
      ["Oma", "Das ist Frida Kahlo. Sie war eine berühmte Malerin aus Mexiko."],
      ["Mateo", "Warum hat sie so oft sich selbst gemalt?"],
      ["Oma", "Mit 18 Jahren hatte sie einen schweren Unfall. Sie musste drei Monate im Bett liegen. Über dem Bett war ein Spiegel. So hat sie ihr Gesicht gemalt."],
      ["Mia", "Das war wie ein Selfie! Aber mit dem Pinsel."],
      ["Oma", "Genau! Auch ihre Tiere sind auf den Bildern: Affen, Hunde und Papageien."],
      ["Mateo", "Ich male mich auch. Mit unserem Hund Strudel!"],
      ["Mia", "Dann mal schnell. Strudel frisst gerade deine Socke!"]
    ]
  },
  steckbrief: { bild: "img/folge-3-frida-foto.jpg", alt: "Foto von Frida Kahlo", credit: "Foto: Guillermo Kahlo (gemeinfrei, Wikimedia Commons)", zeilen: ["geboren: 1907", "gestorben: 1954", "Land: Mexiko", "Beruf: Malerin", "Foto: ihr Vater Guillermo"] },
  woerter: [["die Malerin", "la pintora"], ["berühmt", "famosa, famoso"], ["der Unfall", "el accidente"], ["sich selbst", "a sí misma"], ["der Spiegel", "el espejo"], ["der Affe", "el mono"], ["der Pinsel", "el pincel"], ["der Papagei", "el loro"]],
  uebungen: [
    { typ: "zeitleiste", titel: ["Fridas Leben: Wie alt ist sie? Rechne und schreib die Zahl.", "Calcula su edad."], items: [
      ["1907", "Frida wird in Mexiko geboren."],
      ["1913", "Sie wird sehr krank. Sie ist [6] Jahre alt."],
      ["1925", "Sie hat einen Unfall mit dem Bus. Sie ist [18] Jahre alt."],
      ["1954", "Frida stirbt. Sie ist [47] Jahre alt."]
    ]},
    { typ: "saetze", titel: ["Bau Sätze. Beginne mit dem dicken Wort.", "Empieza con la palabra en negrita."], saetze: [
      "Oma erzählt von einer Malerin.",
      "Ein Spiegel hängt über dem Bett.",
      "Frida malt oft sich selbst.",
      "Mateo malt ein Bild mit Strudel."
    ]},
    { typ: "luecke", titel: ["Setz die Wörter ein. Zwei Wörter passen nicht.", "Dos palabras sobran."], extra: ["Käse", "Zahn"],
      text: "Frida Kahlo war eine [Malerin] aus Mexiko. Mit 18 Jahren hatte sie einen [Unfall]. Sie musste lange im [Bett] liegen. Im [Spiegel] konnte sie ihr Gesicht sehen. Viele Bilder zeigen auch ihre [Tiere]." },
    { typ: "kreativ", titel: ["Dein Selfie mit dem Stift!", "Pinta tu autorretrato."],
      text: ["Schau in den Spiegel und mal dein Gesicht ins Heft. Mal auch ein Tier und drei Dinge, die du magst. Dann schreib:", "Mírate en el espejo y pinta tu cara en el cuaderno, con un animal y tres cosas que te gustan. Después escribe:"],
      felder: ["Mein Bild heißt: ___", "Meine Haare sind ___.", "Mein Tier ist ___.", "Ich mag ___ und ___."] }
  ]
},
{
  id: "neujahr-daenemark",
  nr: 4,
  titel: "Wie feiert man Neujahr in Dänemark?",
  bild: "img/folge-4-neujahr-daenemark.jpg",
  bildAlt: "Mateo springt vom Stuhl. Ben schaut skeptisch, Mama lacht. Auf dem Tisch liegt ein kaputter Teller.",
  vorDemLesen: ["Was machst du in der Nacht vom 31. Dezember? Was isst du?", "¿Qué haces la noche del 31 de diciembre? ¿Qué comes?"],
  dialog: {
    auftrag: ["Lest den Dialog zu dritt.", "Lean el diálogo en grupos de tres."],
    zeilen: [
      ["Mama", "Mateo! Warum springst du vom Stuhl?"],
      ["Mateo", "Ich springe ins neue Jahr! Das machen viele Leute in Dänemark um Mitternacht."],
      ["Ben", "Echt? Und warum machen sie das?"],
      ["Mateo", "Das bringt Glück! Ich habe ein Video gesehen."],
      ["Mama", "Es gibt noch einen alten Brauch. Manche werfen Geschirr vor die Tür von Freunden."],
      ["Ben", "Das ist doch gemein!"],
      ["Mama", "Nein! Viele Scherben vor der Tür bedeuten: Du hast viele Freunde."],
      ["Mateo", "Mama, dein Teller ist kaputt. Jetzt hast du einen Freund mehr!"]
    ]
  },
  woerter: [["springen", "saltar"], ["das Geschirr", "la vajilla"], ["werfen", "tirar"], ["die Scherbe", "el pedazo roto"], ["kaputt", "roto"], ["der Brauch", "la costumbre"], ["gemein", "malo, mala"], ["das Glück", "la suerte"]],
  wortbild: { src: "img/folge-4-uhren.svg", alt: "Zwei Uhren: Dänemark 24:00 Uhr, Guatemala 17:00 Uhr, 7 Stunden Unterschied.", labels: [] },
  uebungen: [
    { typ: "tabelle", titel: ["Dänemark oder Guatemala? Kreuze an.", "Marca con una cruz."], spalten: ["Dänemark", "Guatemala", "beide"], items: [
      ["Leute springen vom Stuhl.", 0],
      ["Manche Familien verbrennen eine Puppe.", 1],
      ["Um Mitternacht gibt es Feuerwerk.", 2],
      ["Scherben vor der Tür bringen Glück.", 0],
      ["Hier ist Mitternacht sieben Stunden später.", 1]
    ]},
    { typ: "raster", titel: ["Wie spät ist es in Guatemala? Rechne minus sieben Stunden.", "Resta siete horas."], zeilen: [
      ["Dänemark", "24:00 Uhr", "20:00 Uhr", "15:00 Uhr", "12:00 Uhr"],
      ["Guatemala", "17:00 Uhr", "[13:00] Uhr", "[8:00] Uhr", "[5:00] Uhr"]
    ]},
    { typ: "luecke", titel: ["Setz die Wörter ein. Zwei Wörter passen nicht.", "Dos palabras sobran."], extra: ["Socke", "schlafen"],
      text: "Um Mitternacht [springen] viele Dänen vom [Stuhl]. Das bringt [Glück]. Ein alter Brauch: Manche werfen [Geschirr] vor die Tür von Freunden. Die Teller sind dann [kaputt]. Viele Scherben bedeuten: Du hast viele [Freunde]." },
    { typ: "kreativ", titel: ["Erfinde einen verrückten Brauch für Neujahr!", "Inventa una costumbre loca."],
      text: ["Mal ein Bild ins Heft und schreib die Sätze fertig. Spiel den Brauch dann in der Klasse vor.", "Haz un dibujo en el cuaderno y completa las frases. Después presenta la costumbre en clase."],
      felder: ["Mein Brauch heißt: ___", "Um Mitternacht ___.", "Das bringt ___."] }
  ]
}
];
