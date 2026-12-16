/* =====================================================================
   ÜBUNGSPAKETE – A1, A2, B1+ (b1), B2 und C1. Neue Pakete einfach am Ende einer Liste anhängen.
   Dieser Block kann frei bearbeitet werden; die Technik steht weiter unten.
   ---------------------------------------------------------------------
   Ein Paket:
     { t: "Thema", z: "Lernziel (Ich kann …) – wird als Überschrift angezeigt", w: { de: "Wort des Tages", es: "Übersetzung" }, ex: [ Übungen ] }

   Übungstypen (k):
   mc     Multiple Choice     { k:"mc", q:"Frage", o:["richtig","falsch","falsch"] }
                              → die ERSTE Option ist richtig (die Reihenfolge wird gemischt)
                              → mit say:"Text" wird es eine Hörübung (🔊 liest den Text vor)
   tf     Richtig/Falsch      { k:"tf", q:"Anweisung", s:[["Aussage", true], ["Aussage", false]] }
   gap    Lückentext          { k:"gap", q:"Ich ___ aus Spanien.", a:[["komme"]] }
                              → pro ___ eine Liste erlaubter Lösungen, z. B. [["heiße","bin"], ["komme"]]
   order  Satz bauen          { k:"order", a:"Wie alt bist du?", alt:["andere richtige Reihenfolge"] }
   pair   Paare zuordnen      { k:"pair", p:[["Hund","perro"], ["Katze","gato"]] }   (3–6 Paare)
   cat    Sortieren           { k:"cat", c:["Gruppe A","Gruppe B"], items:[["Wort",0], ["Wort",1]] }
                              → die Zahl ist die Gruppe (0 = erste, 1 = zweite …)
   word   Buchstabensalat     { k:"word", a:"Katze", h:"el gato" }   (h = Hinweis)

   Für alle Typen optional:  i:"eigene Anweisung"   ie:"Anweisung auf Spanisch (nur Primaria)"
   Groß-/Kleinschreibung, Satzzeichen und ä/ae, ö/oe, ü/ue, ß/ss werden beim Prüfen nicht gewertet.
   ===================================================================== */
var PAKETE = {
  /* ================= A1 (Einstieg) ================= */
  a1: [
    /* Paket 1 */ { t: "Hallo! Wer bist du?", z: "Ich kann mich vorstellen und 4 Grußwörter verwenden.", w: { de: "Guten Morgen!", es: "¡Buenos días!" }, ex: [
      { k: "mc", say: "Wie geht es dir?", q: "Hör zu. Was hörst du?", o: ["Wie geht es dir?", "Wie heißt du?", "Wo wohnst du?"] },
      { k: "gap", q: "Hallo! Ich ___ Lukas. Ich ___ aus Spanien.", a: [["heiße", "bin"], ["komme"]] },
      { k: "pair", p: [["Hallo", "hola"], ["Tschüss", "adiós"], ["Danke", "gracias"], ["Bitte", "por favor"]] },
      { k: "order", a: "Wie alt bist du?" }
    ] },
    /* Paket 2 */ { t: "Zahlen von 1 bis 20", z: "Ich kenne die Zahlen von 1 bis 20.", w: { de: "zwanzig", es: "veinte" }, ex: [
      { k: "word", a: "zwölf", h: "12" },
      { k: "tf", q: "Rechne. Richtig oder falsch?", s: [["drei + vier = sieben", true], ["zehn – zwei = neun", false], ["fünf + fünf = zehn", true]] },
      { k: "cat", c: ["gerade (par)", "ungerade (impar)"], items: [["zwei", 0], ["vier", 0], ["sechs", 0], ["drei", 1], ["neun", 1], ["elf", 1]] },
      { k: "mc", say: "fünfzehn", q: "Hör zu. Welche Zahl ist das?", o: ["15", "50", "5"] }
    ] },
    /* Paket 3 */ { t: "Farben", z: "Ich kann 6 Farben nennen.", w: { de: "bunt", es: "de colores" }, ex: [
      { k: "mc", q: "Welche Farbe hat eine Banane?", o: ["gelb", "blau", "rot"] },
      { k: "gap", q: "Der Himmel ist ___. (azul)", a: [["blau"]] },
      { k: "pair", p: [["rot", "rojo"], ["grün", "verde"], ["schwarz", "negro"], ["weiß", "blanco"]] },
      { k: "word", a: "braun", h: "marrón" }
    ] },
    /* Paket 4 */ { t: "Meine Familie", z: "Ich kann 6 Familienmitglieder nennen und „mein/meine“ benutzen.", w: { de: "die Geschwister", es: "los hermanos" }, ex: [
      { k: "mc", q: "Die Mutter von meiner Mutter ist meine …", o: ["Oma", "Tante", "Schwester"] },
      { k: "gap", q: "Das ist ___ Vater. (mi)", a: [["mein"]] },
      { k: "cat", c: ["männlich ♂", "weiblich ♀"], items: [["der Bruder", 0], ["der Onkel", 0], ["der Opa", 0], ["die Tante", 1], ["die Schwester", 1], ["die Mutter", 1]], ie: "Ordena: ¿hombre o mujer?" },
      { k: "order", a: "Meine Schwester heißt Lucía." }
    ] },
    /* Paket 5 */ { t: "In der Schule", z: "Ich kenne 6 Schulsachen.", w: { de: "das Federmäppchen", es: "el estuche" }, ex: [
      { k: "pair", p: [["das Heft", "el cuaderno"], ["das Buch", "el libro"], ["die Schere", "las tijeras"], ["der Kuli", "el bolígrafo"]] },
      { k: "mc", say: "Ich brauche einen Bleistift.", q: "Hör zu. Was braucht das Kind?", o: ["einen Bleistift", "ein Lineal", "eine Schere"] },
      { k: "gap", q: "Ich habe ___ Radiergummi. (un)", a: [["einen"]] },
      { k: "word", a: "Tafel", h: "la pizarra" }
    ] },
    /* Paket 6 */ { t: "Die Wochentage", z: "Ich kenne die 7 Wochentage.", w: { de: "das Wochenende", es: "el fin de semana" }, ex: [
      { k: "mc", q: "Welcher Tag kommt nach Dienstag?", o: ["Mittwoch", "Montag", "Freitag"] },
      { k: "tf", q: "Richtig oder falsch?", s: [["Eine Woche hat sieben Tage.", true], ["Samstag kommt vor Freitag.", false], ["Sonntag ist am Wochenende.", true]] },
      { k: "gap", q: "Am ___ und am Sonntag habe ich frei. (sábado)", a: [["Samstag", "Sonnabend"]] },
      { k: "order", a: "Am Montag habe ich Deutsch.", alt: ["Ich habe am Montag Deutsch."] }
    ] },
    /* Paket 7 */ { t: "Wie spät ist es?", z: "Ich kann die Uhrzeit sagen (halb, Viertel nach, Viertel vor).", w: { de: "die Uhr", es: "el reloj" }, ex: [
      { k: "mc", q: "Es ist 8:30 Uhr. Wie sagt man das?", o: ["halb neun", "halb acht", "acht Uhr"] },
      { k: "pair", p: [["Viertel nach zwei", "2:15"], ["Viertel vor zwei", "1:45"], ["halb drei", "2:30"], ["zwölf Uhr", "12:00"]] },
      { k: "mc", say: "Es ist Viertel nach sieben.", q: "Hör zu. Wie spät ist es?", o: ["7:15", "6:45", "7:30"] },
      { k: "order", a: "Wie spät ist es?" }
    ] },
    /* Paket 8 */ { t: "Essen und Trinken", z: "Ich kenne 6 Wörter zu Essen und Trinken und kann sagen, was ich gern esse.", w: { de: "das Frühstück", es: "el desayuno" }, ex: [
      { k: "cat", c: ["essen 🍽️", "trinken 🥤"], items: [["Brot", 0], ["Käse", 0], ["Apfel", 0], ["Milch", 1], ["Saft", 1], ["Wasser", 1]], ie: "¿Se come o se bebe?" },
      { k: "gap", q: "Ich ___ gern Pizza. (comer)", a: [["esse"]] },
      { k: "mc", q: "Was trinkst du zum Frühstück?", o: ["Ich trinke Kakao.", "Ich esse Kakao.", "Ich bin Kakao."] },
      { k: "order", a: "Ich esse gern Nudeln.", alt: ["Nudeln esse ich gern."] }
    ] },
    /* Paket 9 */ { t: "Tiere", z: "Ich kenne 5 Tiere und kann „einen/eine“ benutzen.", w: { de: "das Haustier", es: "la mascota" }, ex: [
      { k: "mc", say: "Miau, miau!", q: "Hör zu. Welches Tier ist das?", o: ["die Katze", "der Hund", "die Kuh"] },
      { k: "pair", p: [["der Hund", "el perro"], ["das Pferd", "el caballo"], ["der Vogel", "el pájaro"], ["die Maus", "el ratón"]] },
      { k: "gap", q: "Ich habe ___ Hund und ___ Katze. (un / una)", a: [["einen"], ["eine"]] },
      { k: "word", a: "Hase", h: "el conejo" }
    ] },
    /* Paket 10 */ { t: "Mein Körper", z: "Ich kenne 5 Körperteile und kann sagen, was wehtut.", w: { de: "der Kopf", es: "la cabeza" }, ex: [
      { k: "mc", q: "Womit hörst du?", o: ["mit den Ohren", "mit den Augen", "mit der Nase"] },
      { k: "pair", p: [["die Hand", "la mano"], ["das Bein", "la pierna"], ["der Mund", "la boca"], ["das Auge", "el ojo"]] },
      { k: "gap", q: "Mein Bauch ___ weh. (me duele)", a: [["tut"]] },
      { k: "order", a: "Ich wasche mir die Hände." }
    ] },
    /* Paket 11 */ { t: "Kleidung", z: "Ich kenne 6 Kleidungsstücke.", w: { de: "die Jacke", es: "la chaqueta" }, ex: [
      { k: "cat", c: ["Sommer ☀️", "Winter ❄️"], items: [["die Badehose", 0], ["die Sandalen", 0], ["das T-Shirt", 0], ["die Mütze", 1], ["der Schal", 1], ["die Handschuhe", 1]], ie: "¿Verano o invierno?" },
      { k: "gap", q: "Die Hose ist zu ___. (grande)", a: [["groß"]] },
      { k: "pair", p: [["das T-Shirt", "la camiseta"], ["die Schuhe", "los zapatos"], ["der Rock", "la falda"], ["die Socken", "los calcetines"]] },
      { k: "order", a: "Ich trage heute eine blaue Jacke.", alt: ["Heute trage ich eine blaue Jacke."] }
    ] },
    /* Paket 12 */ { t: "Das Wetter", z: "Ich kann das Wetter mit 4 Wetterwörtern beschreiben.", w: { de: "die Sonne", es: "el sol" }, ex: [
      { k: "mc", q: "Es regnet. Was brauchst du?", o: ["einen Regenschirm", "eine Sonnenbrille", "einen Ball"] },
      { k: "mc", say: "Heute ist es kalt und es schneit.", q: "Hör zu. Wie ist das Wetter?", o: ["❄️ kalt und Schnee", "☀️ warm und sonnig", "🌧️ Regen und Wind"] },
      { k: "pair", p: [["sonnig", "soleado"], ["windig", "ventoso"], ["warm", "cálido"], ["bewölkt", "nublado"]] },
      { k: "order", a: "Wie ist das Wetter heute?", alt: ["Wie ist heute das Wetter?"] }
    ] },
    /* Paket 13 */ { t: "Hobbys", z: "Ich kann 4 Hobbys nennen und sagen, was ich gern mache.", w: { de: "die Freizeit", es: "el tiempo libre" }, ex: [
      { k: "pair", p: [["schwimmen", "nadar"], ["tanzen", "bailar"], ["malen", "pintar"], ["singen", "cantar"]] },
      { k: "mc", q: "Welcher Satz ist richtig?", o: ["Ich spiele gern Fußball.", "Ich spielen gern Fußball.", "Ich gern spiele Fußball."] },
      { k: "gap", q: "Mein Bruder ___ gern Comics. (lee)", a: [["liest"]] },
      { k: "order", a: "Am Nachmittag spiele ich Gitarre.", alt: ["Ich spiele am Nachmittag Gitarre."] }
    ] },
    /* Paket 14 */ { t: "Mein Zuhause", z: "Ich kenne 5 Wörter zum Thema Wohnen und 3 Zimmer.", w: { de: "das Zimmer", es: "la habitación" }, ex: [
      { k: "cat", c: ["Küche", "Schlafzimmer", "Bad"], items: [["der Herd", 0], ["der Kühlschrank", 0], ["das Bett", 1], ["der Schrank", 1], ["die Dusche", 2], ["das Waschbecken", 2]], ie: "¿En qué habitación está?" },
      { k: "gap", q: "Wir kochen in der ___. (cocina)", a: [["Küche"]] },
      { k: "word", a: "Fenster", h: "la ventana" },
      { k: "order", a: "Mein Zimmer ist klein und hell." }
    ] },
    /* Paket 15 */ { t: "In der Stadt", z: "Ich kenne 5 Orte in der Stadt.", w: { de: "der Supermarkt", es: "el supermercado" }, ex: [
      { k: "mc", q: "Wo kaufst du Brot?", o: ["in der Bäckerei", "in der Apotheke", "im Kino"] },
      { k: "pair", p: [["der Bahnhof", "la estación"], ["das Krankenhaus", "el hospital"], ["die Kirche", "la iglesia"], ["der Park", "el parque"]] },
      { k: "tf", q: "Richtig oder falsch?", s: [["Im Kino sieht man Filme.", true], ["In der Apotheke kauft man Schuhe.", false], ["In der Bibliothek gibt es Bücher.", true]] },
      { k: "order", a: "Wo ist die Post?" }
    ] },
    /* Paket 16 */ { t: "Unterwegs", z: "Ich kann sagen, wie ich zur Schule komme (mit dem …).", w: { de: "der Bus", es: "el autobús" }, ex: [
      { k: "mc", q: "Wie kommst du zur Schule?", o: ["Ich fahre mit dem Fahrrad.", "Ich fahre mit das Fahrrad.", "Ich fahre mit der Fahrrad."] },
      { k: "gap", q: "Ich fahre mit ___ Bus. (el)", a: [["dem"]] },
      { k: "pair", p: [["das Auto", "el coche"], ["der Zug", "el tren"], ["das Flugzeug", "el avión"], ["zu Fuß", "a pie"]] },
      { k: "order", a: "Ich gehe zu Fuß zur Schule.", alt: ["Zur Schule gehe ich zu Fuß."] }
    ] },
    /* Paket 17 */ { t: "Monate und Jahreszeiten", z: "Ich kenne die Monate und die 4 Jahreszeiten.", w: { de: "der Sommer", es: "el verano" }, ex: [
      { k: "mc", q: "Welcher Monat kommt nach März?", o: ["April", "Mai", "Februar"] },
      { k: "cat", c: ["Winter ❄️", "Sommer ☀️"], items: [["Dezember", 0], ["Januar", 0], ["Februar", 0], ["Juni", 1], ["Juli", 1], ["August", 1]], i: "In Deutschland: Winter oder Sommer?", ie: "En Alemania: ¿invierno o verano?" },
      { k: "gap", q: "Im ___ ist Weihnachten. (diciembre)", a: [["Dezember"]] },
      { k: "order", a: "Mein Geburtstag ist im Mai." }
    ] },
    /* Paket 18 */ { t: "Berufe", z: "Ich kenne 5 Berufe.", w: { de: "der Beruf", es: "la profesión" }, ex: [
      { k: "mc", q: "Wer arbeitet im Krankenhaus?", o: ["die Ärztin", "der Bäcker", "die Friseurin"] },
      { k: "pair", p: [["der Lehrer", "el profesor"], ["die Köchin", "la cocinera"], ["der Polizist", "el policía"], ["die Tierärztin", "la veterinaria"]] },
      { k: "mc", say: "Ich backe jeden Morgen Brot und Brötchen.", q: "Hör zu. Was ist sein Beruf?", o: ["Bäcker", "Pilot", "Lehrer"] },
      { k: "order", a: "Ich möchte Pilotin werden." }
    ] },
    /* Paket 19 */ { t: "Gefühle", z: "Ich kann 5 Gefühle ausdrücken.", w: { de: "glücklich", es: "feliz" }, ex: [
      { k: "mc", q: "Ich habe Geburtstag! Ich bin …", o: ["froh 😀", "traurig 😢", "müde 😴"] },
      { k: "gap", q: "Es ist spät. Ich gehe ins Bett. Ich bin ___. (cansado)", a: [["müde"]] },
      { k: "pair", p: [["traurig", "triste"], ["wütend", "enfadado"], ["Angst haben", "tener miedo"], ["nervös", "nervioso"]] },
      { k: "order", a: "Warum bist du traurig?" }
    ] },
    /* Paket 20 */ { t: "Mein Tag", z: "Ich kann 4 trennbare Verben im Satz benutzen.", w: { de: "aufstehen", es: "levantarse" }, ex: [
      { k: "mc", q: "Wann stehst du auf?", o: ["Ich stehe um 7 Uhr auf.", "Ich aufstehe um 7 Uhr.", "Ich stehe um 7 Uhr."] },
      { k: "pair", p: [["aufstehen", "levantarse"], ["einkaufen", "hacer la compra"], ["anrufen", "llamar por teléfono"], ["fernsehen", "ver la tele"]] },
      { k: "gap", q: "Am Abend ___ ich fern. (veo la tele)", a: [["sehe"]] },
      { k: "order", a: "Ich räume mein Zimmer auf." }
    ] },
    /* Paket 21 */ { t: "Einkaufen", z: "Ich kann nach dem Preis fragen und 4 Einkaufswörter verwenden.", w: { de: "das Geld", es: "el dinero" }, ex: [
      { k: "mc", say: "Das Eis kostet zwei Euro fünfzig.", q: "Hör zu. Was kostet das Eis?", o: ["2,50 €", "5,20 €", "2,15 €"] },
      { k: "pair", p: [["billig", "barato"], ["teuer", "caro"], ["die Kasse", "la caja"], ["die Tüte", "la bolsa"]] },
      { k: "gap", q: "Ich ___ ein Kilo Äpfel, bitte. (quisiera)", a: [["möchte", "hätte gern"]] },
      { k: "order", a: "Wie viel kostet die Hose?" }
    ] },
    /* Paket 22 */ { t: "Was kannst du?", z: "Ich kann „können“ in allen Personen benutzen.", w: { de: "können", es: "poder / saber" }, ex: [
      { k: "mc", q: "___ du schwimmen?", o: ["Kannst", "Kann", "Könnt"] },
      { k: "pair", p: [["ich", "kann"], ["du", "kannst"], ["wir", "können"], ["ihr", "könnt"]] },
      { k: "gap", q: "Mein Bruder ___ sehr gut kochen.", a: [["kann"]] },
      { k: "order", a: "Ich kann gut Fußball spielen." }
    ] },
    /* Paket 23 */ { t: "Gestern (Perfekt mit haben)", z: "Ich kann 4 Verben im Perfekt mit „haben“ bilden.", w: { de: "gestern", es: "ayer" }, ex: [
      { k: "mc", q: "Gestern ___ ich Pizza gegessen.", o: ["habe", "bin", "hat"] },
      { k: "pair", p: [["machen", "gemacht"], ["sehen", "gesehen"], ["kaufen", "gekauft"], ["trinken", "getrunken"]] },
      { k: "gap", q: "Wir haben im Park Fußball ___. (spielen)", a: [["gespielt"]] },
      { k: "order", a: "Ich habe gestern ein Buch gelesen.", alt: ["Gestern habe ich ein Buch gelesen."] }
    ] },
    /* Paket 24 */ { t: "Unterwegs gewesen (Perfekt mit sein)", z: "Ich weiß, welche Verben das Perfekt mit „sein“ bilden.", w: { de: "die Reise", es: "el viaje" }, ex: [
      { k: "cat", c: ["haben", "sein"], items: [["gegessen", 0], ["gespielt", 0], ["gelesen", 0], ["gegangen", 1], ["gefahren", 1], ["geflogen", 1]], i: "Perfekt mit haben oder sein?", ie: "¿Con haben o con sein?" },
      { k: "mc", q: "Am Wochenende ___ wir nach Madrid gefahren.", o: ["sind", "haben", "ist"] },
      { k: "gap", q: "Lena ___ in den Park gegangen.", a: [["ist"]] },
      { k: "order", a: "Wir sind ans Meer gefahren." }
    ] },
    /* Paket 25 */ { t: "Wo ist die Katze?", z: "Ich kenne 5 Präpositionen für Orte.", w: { de: "unter", es: "debajo de" }, ex: [
      { k: "pair", p: [["auf", "encima de"], ["neben", "al lado de"], ["vor", "delante de"], ["hinter", "detrás de"]] },
      { k: "mc", q: "Die Katze schläft ___ dem Tisch. (debajo de)", o: ["unter", "auf", "neben"] },
      { k: "gap", q: "Das Buch liegt ___ dem Bett. (encima de)", a: [["auf"]] },
      { k: "order", a: "Der Ball ist hinter der Tür." }
    ] },
    /* Paket 26 */ { t: "Feste feiern", z: "Ich kenne 3 Glückwünsche und 4 Wörter zum Thema Feste.", w: { de: "Herzlichen Glückwunsch!", es: "¡Felicidades!" }, ex: [
      { k: "mc", q: "Was sagt man an Silvester?", o: ["Frohes neues Jahr!", "Frohe Ostern!", "Gute Besserung!"] },
      { k: "pair", p: [["das Geschenk", "el regalo"], ["die Kerze", "la vela"], ["der Kuchen", "el pastel"], ["die Einladung", "la invitación"]] },
      { k: "word", a: "Party", h: "la fiesta" },
      { k: "order", a: "Kommst du zu meiner Party?" }
    ] },
    /* Paket 27 */ { t: "Sport", z: "Ich kenne 4 Sportverben und kann sagen, wie oft ich trainiere.", w: { de: "die Mannschaft", es: "el equipo" }, ex: [
      { k: "mc", q: "Man spielt mit dem Fuß und einem Ball. Das ist …", o: ["Fußball", "Tennis", "Schwimmen"] },
      { k: "gap", q: "Im Sommer ___ ich jeden Tag im See. (nado)", a: [["schwimme"]] },
      { k: "pair", p: [["laufen", "correr"], ["gewinnen", "ganar"], ["verlieren", "perder"], ["springen", "saltar"]] },
      { k: "order", a: "Wir trainieren zweimal pro Woche." }
    ] },
    /* Paket 28 */ { t: "Gegenteile", z: "Ich kenne 5 Gegensatzpaare.", w: { de: "das Gegenteil", es: "lo contrario" }, ex: [
      { k: "mc", q: "Das Gegenteil von „groß“ ist …", o: ["klein", "lang", "alt"] },
      { k: "pair", i: "Finde die Gegenteile.", ie: "Encuentra los contrarios.", p: [["alt", "jung"], ["schnell", "langsam"], ["laut", "leise"], ["hell", "dunkel"]] },
      { k: "gap", q: "Der Tee ist nicht kalt, er ist ___.", a: [["heiß", "warm"]] },
      { k: "order", a: "Mein Opa ist alt, aber sehr fit." }
    ] },
    /* Paket 29 */ { t: "Nach dem Weg fragen", z: "Ich kann nach dem Weg fragen und den Weg verstehen.", w: { de: "geradeaus", es: "todo recto" }, ex: [
      { k: "mc", q: "Entschuldigung, wo ist der Bahnhof?", o: ["Gehen Sie geradeaus und dann links.", "Ich bin zwölf Jahre alt.", "Der Bahnhof ist blau."] },
      { k: "mc", say: "Geh hier rechts und dann immer geradeaus.", q: "Hör zu. Wohin gehst du zuerst?", o: ["nach rechts ➡️", "nach links ⬅️", "zurück ⬇️"] },
      { k: "pair", p: [["links", "izquierda"], ["rechts", "derecha"], ["die Ampel", "el semáforo"], ["die Kreuzung", "el cruce"]] },
      { k: "order", a: "Wie komme ich zum Museum?" }
    ] },
    /* Paket 30 */ { t: "Wiederholung", z: "Ich wiederhole: Satzbau, Plural und Perfekt.", w: { de: "Geschafft!", es: "¡Lo has logrado!" }, ex: [
      { k: "mc", q: "Welcher Satz ist richtig?", o: ["Morgen gehe ich ins Kino.", "Morgen ich gehe ins Kino.", "Morgen gehe ins Kino ich."] },
      { k: "tf", q: "Richtig oder falsch?", s: [["Der Plural von „Buch“ ist „Bücher“.", true], ["„Tschüss“ sagt man zur Begrüßung.", false], ["Ich bin gestern nach Hause gegangen.", true]] },
      { k: "gap", q: "Ich habe viel Deutsch ___! (aprendido)", a: [["gelernt"]] },
      { k: "order", a: "Deutsch macht mir viel Spaß." }
    ] }
  ],

  /* ================= A2 (Primaria) ================= */
  a2: [
    /* Paket 1 */ { t: "Sich vorstellen", z: "Ich kann W-Fragen stellen und Fragen zu meiner Person beantworten.", w: { de: "sich vorstellen", es: "presentarse" }, ex: [
      { k: "mc", say: "Hallo, ich bin Jonas. Ich komme aus Österreich, aus Graz, aber ich wohne seit zwei Jahren in Berlin.", q: "Hör zu. Wo wohnt Jonas jetzt?", o: ["in Berlin", "in Graz", "in Wien"] },
      { k: "pair", i: "Welche Antwort passt zur Frage?", ie: "¿Qué respuesta corresponde a la pregunta?", p: [["Wie heißt du?", "Ich heiße Marta."], ["Wie alt bist du?", "Ich bin elf."], ["Wo wohnst du?", "In Sevilla."], ["Woher kommst du?", "Aus Spanien."], ["Was ist dein Hobby?", "Ich spiele Basketball."], ["Welche Sprachen sprichst du?", "Spanisch und ein bisschen Deutsch."]] },
      { k: "gap", q: "Hallo, ich ___ Daniel und ich ___ zwölf Jahre alt. Meine Schwester ___ Lucía. Wir ___ in Málaga.", a: [["heiße"], ["bin"], ["heißt"], ["wohnen"]] },
      { k: "mc", q: "Woher kommst du?", o: ["Aus Valencia, aber ich wohne jetzt in Madrid.", "In Valencia, aber ich komme jetzt nach Madrid.", "Nach Valencia, aber ich wohne aus Madrid."] },
      { k: "order", a: "Welche Sprachen sprichst du außer Spanisch?" }
    ] },
    /* Paket 2 */ { t: "Meine Familie", z: "Ich kann über meine Familie sprechen und „sein“ und „ihr“ richtig verwenden.", w: { de: "die Verwandten", es: "los parientes" }, ex: [
      { k: "mc", q: "Das ist Paula. ___ Bruder heißt Tom.", o: ["Ihr", "Sein", "Ihre"] },
      { k: "gap", q: "Mein Onkel hat zwei Kinder. ___ Tochter heißt Eva und ___ Sohn heißt Max. Eva ist meine ___. (prima)", a: [["Seine"], ["sein"], ["Cousine", "Kusine"]] },
      { k: "pair", p: [["die Eltern", "los padres"], ["die Großeltern", "los abuelos"], ["der Neffe", "el sobrino"], ["die Nichte", "la sobrina"], ["der Schwager", "el cuñado"], ["das Einzelkind", "hijo único"]] },
      { k: "tf", q: "Lies: Lara ist 12. Ihr Bruder Ben ist 16, ihre Schwester Mia ist 8. Ihre Mutter ist Ärztin, ihr Vater ist Koch.", s: [["Lara ist die älteste Schwester.", false], ["Ben ist älter als Lara.", true], ["Laras Vater arbeitet in einer Küche.", true], ["Mia ist die Jüngste.", true]] },
      { k: "order", a: "Meine Großeltern wohnen in einem kleinen Dorf." }
    ] },
    /* Paket 3 */ { t: "Mein Alltag", z: "Ich kann meinen Tagesablauf mit trennbaren Verben beschreiben.", w: { de: "der Alltag", es: "la vida cotidiana" }, ex: [
      { k: "cat", c: ["trennbar", "nicht trennbar"], items: [["aufstehen", 0], ["einkaufen", 0], ["fernsehen", 0], ["anrufen", 0], ["besuchen", 1], ["verstehen", 1], ["bekommen", 1], ["erzählen", 1]], ie: "¿Verbo separable o no separable?" },
      { k: "gap", q: "Ich ___ um halb sieben ___. (levantarse) Am Nachmittag ___ ich mit meiner Mutter ___. (hacer la compra) Am Abend ___ ich ___. (ver la tele)", a: [["stehe"], ["auf"], ["kaufe"], ["ein"], ["sehe"], ["fern"]] },
      { k: "mc", q: "Welcher Satz ist richtig?", o: ["Der Film fängt um acht Uhr an.", "Der Film anfängt um acht Uhr.", "Der Film fängt an um acht Uhr."] },
      { k: "mc", say: "Ich stehe um Viertel vor sieben auf, frühstücke schnell und fahre um halb acht mit dem Bus zur Schule.", q: "Hör zu. Wann fährt das Kind zur Schule?", o: ["um 7:30 Uhr", "um 6:45 Uhr", "um 7:15 Uhr"] },
      { k: "order", a: "Am Wochenende räume ich mein Zimmer auf.", alt: ["Ich räume am Wochenende mein Zimmer auf."] }
    ] },
    /* Paket 4 */ { t: "Schulregeln: müssen und dürfen", z: "Ich kann Regeln mit „müssen“, „dürfen“ und „nicht dürfen“ ausdrücken.", w: { de: "die Hausordnung", es: "las normas del colegio" }, ex: [
      { k: "mc", q: "Im Unterricht ___ man das Handy nicht benutzen. Das ist verboten.", o: ["darf", "muss", "will"] },
      { k: "gap", q: "Wir ___ jeden Tag Hausaufgaben machen. Du ___ in der Pause nicht im Klassenzimmer bleiben. ___ ich bitte auf die Toilette gehen?", a: [["müssen"], ["darfst"], ["Darf", "Kann"]] },
      { k: "pair", p: [["Mathe", "Matemáticas"], ["Erdkunde", "Geografía"], ["Sport", "Educación física"], ["Kunst", "Plástica"], ["Musik", "Música"], ["Biologie", "Biología"]] },
      { k: "tf", q: "Lies: In unserer Schule müssen alle um 8 Uhr da sein. In der Pause dürfen wir auf den Hof gehen, aber wir dürfen dort nicht Fußball spielen. Kaugummi ist verboten.", s: [["Man darf in der Pause auf den Hof.", true], ["Fußball spielen ist in der Pause erlaubt.", false], ["Man darf Kaugummi kauen.", false], ["Der Unterricht beginnt um 8 Uhr.", true]] },
      { k: "order", a: "Wir müssen morgen unser Deutschbuch mitbringen." }
    ] },
    /* Paket 5 */ { t: "Essen: Mengen und „kein“", z: "Ich kann 6 Mengenangaben benutzen und „kein/keine“ richtig verwenden.", w: { de: "die Zutaten", es: "los ingredientes" }, ex: [
      { k: "pair", p: [["eine Tafel", "Schokolade"], ["ein Kilo", "Kartoffeln"], ["eine Scheibe", "Brot"], ["ein Becher", "Joghurt"], ["eine Dose", "Thunfisch"], ["ein Liter", "Milch"]] },
      { k: "mc", q: "Hast du noch Milch? – Nein, ich habe ___ Milch mehr.", o: ["keine", "nicht", "kein"] },
      { k: "cat", i: "Das ist kein … oder keine …?", ie: "¿kein o keine?", c: ["kein", "keine"], items: [["Apfel", 0], ["Saft", 0], ["Brot", 0], ["Ei", 0], ["Banane", 1], ["Milch", 1], ["Suppe", 1], ["Nudeln", 1]] },
      { k: "gap", q: "Ich esse ___ Fleisch, ich bin Vegetarierin. Ich trinke auch ___ Cola. Aber ich esse ___ gern Obst!", a: [["kein"], ["keine"], ["sehr"]] },
      { k: "mc", say: "Für den Kuchen brauchen wir drei Eier, zweihundert Gramm Zucker und einen halben Liter Milch.", q: "Hör zu. Wie viel Milch brauchen wir?", o: ["einen halben Liter", "zwei Liter", "zweihundert Gramm"] }
    ] },
    /* Paket 6 */ { t: "Kleidung und Akkusativ", z: "Ich kann sagen, was ich trage – mit einen, eine, ein.", w: { de: "anprobieren", es: "probarse" }, ex: [
      { k: "cat", i: "Ich brauche einen, eine oder ein …?", ie: "¿einen, eine o ein?", c: ["einen", "eine", "ein"], items: [["Rock", 0], ["Pullover", 0], ["Mantel", 0], ["Jacke", 1], ["Hose", 1], ["Mütze", 1], ["Kleid", 2], ["Hemd", 2]] },
      { k: "gap", q: "Heute trage ich ___ Jeans, ___ T-Shirt und ___ Jacke. Im Winter brauche ich auch ___ Schal.", a: [["eine"], ["ein"], ["eine"], ["einen"]] },
      { k: "mc", q: "Wie gefällt dir der Pullover? – Er ist schön, aber ___ teuer. Ich kaufe ihn nicht.", o: ["zu", "sehr zu", "viel"] },
      { k: "tf", q: "Lies: Im Geschäft. „Die Schuhe passen nicht, sie sind zu klein. Haben Sie die Schuhe eine Nummer größer?“", s: [["Die Schuhe sind zu groß.", false], ["Die Person möchte größere Schuhe.", true], ["Die Person kauft die Schuhe sofort.", false]] },
      { k: "order", a: "Kann ich die blaue Hose anprobieren?" }
    ] },
    /* Paket 7 */ { t: "Wohnen", z: "Ich kenne 5 Wörter zum Thema Wohnen und sage mit Dativ, wo etwas steht.", w: { de: "die Wohnung", es: "el piso" }, ex: [
      { k: "pair", p: [["der Flur", "el pasillo"], ["der Keller", "el sótano"], ["das Wohnzimmer", "el salón"], ["der Balkon", "el balcón"], ["das Regal", "la estantería"], ["der Teppich", "la alfombra"]] },
      { k: "cat", i: "In welchem Raum steht das normalerweise?", ie: "¿En qué habitación está normalmente?", c: ["Küche", "Bad", "Wohnzimmer"], items: [["der Herd", 0], ["der Kühlschrank", 0], ["die Spülmaschine", 0], ["die Dusche", 1], ["die Badewanne", 1], ["das Waschbecken", 1], ["das Sofa", 2], ["der Sessel", 2], ["der Fernseher", 2]] },
      { k: "mc", q: "Wo ist die Lampe? – Sie hängt über ___ Tisch.", o: ["dem", "den", "der"] },
      { k: "gap", q: "Das Sofa steht neben ___ Fenster. Der Teppich liegt vor ___ Sofa. Die Bilder hängen an ___ Wand.", a: [["dem"], ["dem"], ["der"]] },
      { k: "order", a: "Mein Schreibtisch steht direkt am Fenster." }
    ] },
    /* Paket 8 */ { t: "Perfekt mit „haben“", z: "Ich kann über gestern erzählen – Perfekt mit „haben“, regelmäßig und unregelmäßig.", w: { de: "am Wochenende", es: "el fin de semana" }, ex: [
      { k: "pair", p: [["lesen", "gelesen"], ["schreiben", "geschrieben"], ["essen", "gegessen"], ["trinken", "getrunken"], ["kaufen", "gekauft"], ["besuchen", "besucht"]] },
      { k: "gap", q: "Am Samstag ___ ich meine Oma ___. (besuchen) Wir ___ Kuchen ___. (essen)", a: [["habe"], ["besucht"], ["haben"], ["gegessen"]] },
      { k: "tf", q: "Ist das Partizip richtig?", s: [["schlafen → geschlafen", true], ["machen → gemachen", false], ["finden → gefunden", true], ["spielen → gespielt", true], ["sehen → gesieht", false]] },
      { k: "mc", say: "Gestern habe ich zuerst Hausaufgaben gemacht und dann mit meinem Bruder Fußball gespielt.", q: "Hör zu. Was hat das Kind zuerst gemacht?", o: ["Hausaufgaben", "Fußball gespielt", "ferngesehen"] },
      { k: "order", a: "Was hast du am Wochenende gemacht?" }
    ] },
    /* Paket 9 */ { t: "Perfekt mit „sein“", z: "Ich weiß, wann man das Perfekt mit „sein“ bildet (Bewegung, Veränderung).", w: { de: "unterwegs", es: "de camino" }, ex: [
      { k: "cat", c: ["haben", "sein"], items: [["gegessen", 0], ["gelernt", 0], ["geschlafen", 0], ["gekauft", 0], ["gefahren", 1], ["gelaufen", 1], ["aufgestanden", 1], ["geblieben", 1]], ie: "¿Perfekt con haben o con sein?" },
      { k: "mc", q: "Wann ___ du heute aufgestanden?", o: ["bist", "hast", "ist"] },
      { k: "gap", q: "In den Ferien ___ wir nach Deutschland geflogen. Wir ___ viel gewandert und ___ jeden Tag Eis gegessen.", a: [["sind"], ["sind"], ["haben"]] },
      { k: "tf", q: "Lies: Tim ist um sieben aufgestanden. Er hat gefrühstückt und ist dann zur Schule gelaufen. Nach der Schule ist er zu Hause geblieben.", s: [["Tim ist mit dem Bus gefahren.", false], ["Tim hat gefrühstückt.", true], ["Nach der Schule hat Tim Freunde besucht.", false]] },
      { k: "order", a: "Letzten Sommer sind wir mit dem Zug nach Wien gefahren.", alt: ["Wir sind letzten Sommer mit dem Zug nach Wien gefahren."] }
    ] },
    /* Paket 10 */ { t: "Dativ: mir, dir, ihm, ihr", z: "Ich kann „gefallen“, „schmecken“, „helfen“ und „gehören“ mit Dativ-Pronomen benutzen.", w: { de: "Das gefällt mir!", es: "¡Me gusta!" }, ex: [
      { k: "mc", q: "Die Pizza schmeckt ___ sehr gut.", o: ["mir", "mich", "ich"] },
      { k: "pair", p: [["ich", "mir"], ["du", "dir"], ["er", "ihm"], ["sie", "ihr"], ["wir", "uns"], ["ihr", "euch"]] },
      { k: "gap", q: "Kannst du ___ helfen? (a mí) Das Buch gehört ___. (a él) Wie geht es ___? (a ti)", a: [["mir"], ["ihm"], ["dir"]] },
      { k: "tf", q: "Richtig oder falsch?", s: [["Ich helfe dich.", false], ["Der Film gefällt uns.", true], ["Gehört das Handy ihr?", true], ["Wie geht es euch?", true]] },
      { k: "order", a: "Wie gefällt dir mein neuer Rucksack?" }
    ] },
    /* Paket 11 */ { t: "Vergleichen", z: "Ich kann vergleichen: größer als, so groß wie, am größten.", w: { de: "vergleichen", es: "comparar" }, ex: [
      { k: "pair", p: [["gut", "besser"], ["viel", "mehr"], ["gern", "lieber"], ["groß", "größer"], ["alt", "älter"], ["hoch", "höher"]] },
      { k: "mc", q: "Mein Bruder ist älter ___ ich.", o: ["als", "wie", "dann"] },
      { k: "gap", q: "Ein Elefant ist ___ als eine Maus. (grande) Der Gepard ist am ___. (rápido) Ich bin so groß ___ mein Vater.", a: [["größer"], ["schnellsten"], ["wie"]] },
      { k: "tf", q: "Lies: Anna ist 1,50 m groß, Ben ist 1,60 m und Carla ist 1,50 m groß.", s: [["Anna ist so groß wie Carla.", true], ["Ben ist am kleinsten.", false], ["Carla ist kleiner als Ben.", true], ["Anna ist größer als Ben.", false]] },
      { k: "order", a: "Im Sommer ist es in Sevilla heißer als in Berlin." }
    ] },
    /* Paket 12 */ { t: "Das Datum", z: "Ich kann das Datum sagen: am ersten Mai, am dritten Oktober.", w: { de: "der Geburtstag", es: "el cumpleaños" }, ex: [
      { k: "mc", q: "Wann hast du Geburtstag? (12.5.)", o: ["Am zwölften Mai.", "Am zwölf Mai.", "Im zwölften Mai."] },
      { k: "pair", p: [["am 1.", "ersten"], ["am 3.", "dritten"], ["am 7.", "siebten"], ["am 2.", "zweiten"], ["am 20.", "zwanzigsten"], ["am 31.", "einunddreißigsten"]] },
      { k: "gap", q: "Weihnachten ist am ___ Dezember. (25.) Silvester ist am ___ Dezember. (31.)", a: [["fünfundzwanzigsten"], ["einunddreißigsten"]] },
      { k: "cat", c: ["Frühling", "Sommer", "Herbst", "Winter"], i: "In Europa: Welche Jahreszeit ist das?", ie: "En Europa: ¿qué estación es?", items: [["März", 0], ["April", 0], ["Juli", 1], ["August", 1], ["Oktober", 2], ["November", 2], ["Januar", 3], ["Februar", 3]] },
      { k: "mc", say: "Mein Geburtstag ist am dritten März.", q: "Hör zu. Wann ist der Geburtstag?", o: ["3.3.", "13.3.", "3.5."] }
    ] },
    /* Paket 13 */ { t: "Gesundheit", z: "Ich kann sagen, was mir wehtut, und Tipps im Imperativ verstehen.", w: { de: "Gute Besserung!", es: "¡Que te mejores!" }, ex: [
      { k: "gap", q: "Mein Kopf ___ weh. Meine Zähne ___ weh. Ich habe auch ___. (fiebre)", a: [["tut"], ["tun"], ["Fieber"]] },
      { k: "pair", p: [["die Halsschmerzen", "el dolor de garganta"], ["die Bauchschmerzen", "el dolor de barriga"], ["der Husten", "la tos"], ["der Schnupfen", "los mocos"], ["die Tablette", "la pastilla"], ["die Apotheke", "la farmacia"]] },
      { k: "mc", q: "Ich habe Halsschmerzen. – ___ einen Tee mit Honig!", o: ["Trink", "Trinkst", "Trinken"] },
      { k: "tf", q: "Lies: Lukas hat seit gestern Fieber und Husten. Die Ärztin sagt: „Bleib drei Tage im Bett und trink viel Wasser. Geh nicht in die Schule.“", s: [["Lukas ist seit einer Woche krank.", false], ["Lukas soll viel trinken.", true], ["Lukas darf morgen in die Schule gehen.", false]] },
      { k: "order", a: "Ich kann heute nicht kommen, weil ich krank bin." }
    ] },
    /* Paket 14 */ { t: "In der Stadt", z: "Ich kann sagen, wohin ich gehe: zum Arzt, zur Schule, nach Hause, zu Oma.", w: { de: "die Haltestelle", es: "la parada" }, ex: [
      { k: "mc", q: "Ich gehe ___ Bäckerei.", o: ["zur", "zum", "nach"] },
      { k: "cat", c: ["zum", "zur"], items: [["Arzt", 0], ["Bahnhof", 0], ["Supermarkt", 0], ["Kino", 0], ["Apotheke", 1], ["Post", 1], ["Schule", 1], ["Bank", 1]], ie: "¿zum o zur?" },
      { k: "gap", q: "Nach der Schule fahre ich ___ Hause. Am Wochenende bin ich oft ___ meiner Oma. Ich fahre ___ dem Fahrrad.", a: [["nach"], ["bei"], ["mit"]] },
      { k: "mc", say: "Gehen Sie hier geradeaus, an der Ampel links und dann die zweite Straße rechts. Die Apotheke ist neben der Bank.", q: "Hör zu. Wo ist die Apotheke?", o: ["neben der Bank", "an der Ampel", "gegenüber vom Bahnhof"] },
      { k: "order", a: "Wie komme ich am besten zum Bahnhof?" }
    ] },
    /* Paket 15 */ { t: "Bitten und Aufforderungen", z: "Ich kann Bitten im Imperativ formulieren (du, ihr, Sie).", w: { de: "Bitte!", es: "¡Por favor!" }, ex: [
      { k: "pair", p: [["du kommst", "Komm!"], ["ihr kommt", "Kommt!"], ["Sie kommen", "Kommen Sie!"], ["du isst", "Iss!"], ["du bist leise", "Sei leise!"], ["du nimmst", "Nimm!"]] },
      { k: "mc", q: "Paul, ___ bitte das Fenster ___!", o: ["mach … auf", "machst … auf", "macht … auf"] },
      { k: "gap", q: "Kinder, ___ eure Bücher! (öffnen) Herr Müller, ___ Sie bitte Platz! (nehmen) Lena, ___ nicht so laut! (sein)", a: [["öffnet"], ["nehmen"], ["sei"]] },
      { k: "tf", q: "Ist der Imperativ richtig?", s: [["Lies den Text!", true], ["Esst du dein Brot!", false], ["Seid bitte pünktlich!", true], ["Hilf mir bitte!", true]] },
      { k: "order", a: "Ruf mich bitte heute Abend an!" }
    ] },
    /* Paket 16 */ { t: "Hobbys: gern, lieber, am liebsten", z: "Ich kann Vorlieben ausdrücken: gern, lieber, am liebsten.", w: { de: "am liebsten", es: "lo que más me gusta" }, ex: [
      { k: "mc", q: "Ich spiele gern Tennis, aber ___ spiele ich Fußball.", o: ["lieber", "gerner", "mehr gern"] },
      { k: "gap", q: "Ich lese gern, ich male ___, aber am ___ tanze ich.", a: [["lieber"], ["liebsten"]] },
      { k: "pair", p: [["Schach spielen", "jugar al ajedrez"], ["klettern", "escalar"], ["zeichnen", "dibujar"], ["reiten", "montar a caballo"], ["Skateboard fahren", "ir en monopatín"], ["ein Instrument spielen", "tocar un instrumento"]] },
      { k: "mc", say: "Ich schwimme gern, ich fahre lieber Rad, aber am liebsten spiele ich Gitarre.", q: "Hör zu. Was macht die Person am liebsten?", o: ["Gitarre spielen", "Rad fahren", "schwimmen"] },
      { k: "order", a: "Was machst du in deiner Freizeit am liebsten?" }
    ] },
    /* Paket 17 */ { t: "Gründe nennen mit „weil“", z: "Ich kann mit „weil“ begründen – das Verb steht am Ende.", w: { de: "weil", es: "porque" }, ex: [
      { k: "mc", q: "Ich bin müde, weil ich zu spät …", o: ["ins Bett gegangen bin.", "bin ins Bett gegangen.", "gegangen ins Bett bin."] },
      { k: "pair", i: "Welche Satzteile passen zusammen?", ie: "¿Qué partes de la frase van juntas?", p: [["Ich trage eine Jacke,", "weil es kalt ist."], ["Ich esse einen Apfel,", "weil ich Hunger habe."], ["Ich gehe zum Arzt,", "weil ich krank bin."], ["Ich lache,", "weil der Film lustig ist."], ["Ich trinke Wasser,", "weil ich Durst habe."]] },
      { k: "gap", q: "Ich komme nicht mit, weil ich keine Zeit ___. Paula ist froh, weil sie heute Geburtstag ___.", a: [["habe"], ["hat"]] },
      { k: "tf", q: "Steht das Verb richtig?", s: [["…, weil ich krank bin.", true], ["…, weil ich bin krank.", false], ["…, weil er keine Hausaufgaben gemacht hat.", true], ["…, weil sie kann nicht kommen.", false]] },
      { k: "order", a: "Ich lerne Deutsch, weil ich nach Deutschland reisen möchte." }
    ] },
    /* Paket 18 */ { t: "Meinung mit „dass“", z: "Ich kann meine Meinung mit „Ich finde, dass …“ und „Ich glaube, dass …“ sagen.", w: { de: "die Meinung", es: "la opinión" }, ex: [
      { k: "mc", q: "Ich finde, dass Hausaufgaben …", o: ["wichtig sind.", "sind wichtig.", "ist wichtig."] },
      { k: "gap", q: "Ich weiß, ___ du recht hast. Mama sagt, ___ wir um acht zu Hause sein müssen.", a: [["dass"], ["dass"]] },
      { k: "cat", c: ["Verb am Ende", "Verb auf Position 2"], items: [["Ich finde, dass Sport Spaß macht.", 0], ["…, weil ich müde bin.", 0], ["Ich weiß, dass du recht hast.", 0], ["Heute gehe ich ins Kino.", 1], ["Morgen haben wir frei.", 1], ["Am Montag schreiben wir einen Test.", 1]], ie: "¿Dónde está el verbo?" },
      { k: "tf", q: "Lies: „Ich finde, dass Handys in der Schule verboten sein sollen“, sagt Elif. Jan sagt: „Ich glaube, dass Handys beim Lernen helfen.“", s: [["Elif findet Handys in der Schule gut.", false], ["Jan denkt, dass man mit dem Handy lernen kann.", true], ["Beide haben die gleiche Meinung.", false]] },
      { k: "order", a: "Ich glaube, dass morgen die Sonne scheint." }
    ] },
    /* Paket 19 */ { t: "Früher: „war“ und „hatte“", z: "Ich kann über früher sprechen mit „war“ und „hatte“.", w: { de: "früher", es: "antes" }, ex: [
      { k: "pair", p: [["ich bin", "ich war"], ["du bist", "du warst"], ["er hat", "er hatte"], ["wir haben", "wir hatten"], ["ihr seid", "ihr wart"], ["du hast", "du hattest"]] },
      { k: "gap", q: "Als Kind ___ ich einen Hund. Er ___ sehr lieb. Wir ___ viel Spaß zusammen.", a: [["hatte"], ["war"], ["hatten"]] },
      { k: "mc", q: "Wo ___ du gestern? Ich habe dich angerufen.", o: ["warst", "war", "hattest"] },
      { k: "tf", q: "Lies: Früher war meine Stadt klein. Es gab keinen Supermarkt, aber wir hatten einen großen Park. Heute gibt es drei Supermärkte und keinen Park mehr.", s: [["Früher gab es einen Supermarkt.", false], ["Früher hatte die Stadt einen Park.", true], ["Heute ist der Park noch da.", false]] },
      { k: "order", a: "Letztes Jahr hatte ich eine sehr nette Lehrerin.", alt: ["Ich hatte letztes Jahr eine sehr nette Lehrerin."] }
    ] },
    /* Paket 20 */ { t: "Modalverben im Präteritum", z: "Ich kann sagen, was ich früher konnte, musste, wollte und durfte.", w: { de: "konnte", es: "podía" }, ex: [
      { k: "pair", p: [["können", "konnte"], ["müssen", "musste"], ["wollen", "wollte"], ["dürfen", "durfte"], ["sollen", "sollte"], ["mögen", "mochte"]] },
      { k: "gap", q: "Gestern ___ ich nicht kommen, weil ich für den Test lernen ___. (poder / tener que)", a: [["konnte"], ["musste"]] },
      { k: "mc", q: "Als Kind ___ ich nicht allein in den Park gehen. Meine Eltern haben es verboten.", o: ["durfte", "wollte", "musste"] },
      { k: "mc", say: "Früher wollte ich Astronaut werden, aber ich konnte nicht gut rechnen.", q: "Hör zu. Was konnte die Person nicht gut?", o: ["rechnen", "schwimmen", "lesen"] },
      { k: "order", a: "Mit sechs Jahren konnte ich schon Fahrrad fahren." }
    ] },
    /* Paket 21 */ { t: "Reflexive Verben", z: "Ich kann reflexive Verben mit mich, dich, sich, uns, euch benutzen.", w: { de: "sich freuen", es: "alegrarse" }, ex: [
      { k: "mc", q: "Ich freue ___ auf die Ferien.", o: ["mich", "mir", "sich"] },
      { k: "pair", p: [["ich wasche", "mich"], ["du wäschst", "dich"], ["er wäscht", "sich"], ["wir waschen", "uns"], ["ihr wascht", "euch"]] },
      { k: "gap", q: "Morgens wasche ich ___ und ziehe ___ an. Mein Bruder duscht ___ immer sehr lange.", a: [["mich"], ["mich"], ["sich"]] },
      { k: "tf", q: "Richtig oder falsch?", s: [["Wir treffen uns um drei.", true], ["Er interessiert mich für Musik.", false], ["Beeil dich!", true], ["Ich setze sich hier hin.", false]] },
      { k: "order", a: "Interessierst du dich für Fußball?" }
    ] },
    /* Paket 22 */ { t: "Redewendungen", z: "Ich kenne 4 Redewendungen und weiß, wann man sie benutzt.", w: { de: "Ich drücke dir die Daumen!", es: "¡Cruzo los dedos por ti!" }, ex: [
      { k: "pair", p: [["Ich drücke dir die Daumen!", "¡Mucha suerte!"], ["Ich bin fix und fertig.", "Estoy agotado."], ["Das ist mir Wurst.", "Me da igual."], ["Ich verstehe nur Bahnhof.", "No entiendo nada."]] },
      { k: "mc", q: "Deine Freundin hat morgen eine Prüfung. Was sagst du?", o: ["Ich drücke dir die Daumen!", "Das ist mir Wurst.", "Ich verstehe nur Bahnhof."] },
      { k: "mc", q: "Nach dem Sporttag bist du sehr müde. Du sagst: „Ich bin …“", o: ["fix und fertig.", "Wurst.", "Bahnhof."] },
      { k: "gap", q: "Mathe ist so schwer, ich verstehe nur ___! Pizza oder Pasta? Das ist mir ___.", a: [["Bahnhof"], ["Wurst", "egal"]] },
      { k: "tf", q: "Passt die Redewendung?", s: [["Dein Freund hat Geburtstag: „Ich drücke dir die Daumen!“", false], ["Nach 10 km Laufen: „Ich bin fix und fertig.“", true], ["Du verstehst eine Erklärung nicht: „Ich verstehe nur Bahnhof.“", true]] }
    ] },
    /* Paket 23 */ { t: "Einkaufen: welcher? dieser!", z: "Ich kann im Geschäft mit „welcher“ fragen und mit „dieser“ antworten.", w: { de: "die Größe", es: "la talla" }, ex: [
      { k: "mc", q: "___ Jacke gefällt dir? – Diese hier.", o: ["Welche", "Welcher", "Welches"] },
      { k: "gap", q: "Welcher Pullover ist billiger? – ___ hier. Welches T-Shirt nimmst du? – ___ rote.", a: [["Dieser", "Der"], ["Das", "Dieses"]] },
      { k: "pair", i: "Welche Antwort passt?", ie: "¿Qué respuesta corresponde?", p: [["Welche Größe haben Sie?", "Größe M, bitte."], ["Was kostet die Hose?", "39 Euro."], ["Kann ich mit Karte zahlen?", "Ja, natürlich."], ["Haben Sie das auch in Blau?", "Nein, leider nur in Schwarz."], ["Wo ist die Umkleidekabine?", "Dort hinten links."]] },
      { k: "mc", say: "Die Jacke kostet normalerweise achtzig Euro, aber heute ist sie zwanzig Euro billiger.", q: "Hör zu. Was kostet die Jacke heute?", o: ["60 Euro", "80 Euro", "20 Euro"] },
      { k: "order", a: "Haben Sie diese Schuhe eine Nummer größer?" }
    ] },
    /* Paket 24 */ { t: "Bedingungen mit „wenn“", z: "Ich kann Bedingungen mit „wenn“ ausdrücken.", w: { de: "wenn", es: "si / cuando" }, ex: [
      { k: "mc", q: "Wenn es morgen regnet, …", o: ["gehen wir ins Kino.", "wir gehen ins Kino.", "ins Kino wir gehen."] },
      { k: "pair", i: "Welche Satzteile passen zusammen?", ie: "¿Qué partes de la frase van juntas?", p: [["Wenn ich Hunger habe,", "esse ich ein Brot."], ["Wenn ich müde bin,", "gehe ich ins Bett."], ["Wenn es heiß ist,", "gehen wir schwimmen."], ["Wenn ich krank bin,", "bleibe ich zu Hause."], ["Wenn ich Geld habe,", "kaufe ich ein Buch."]] },
      { k: "gap", q: "Wenn du Lust ___, kannst du mitkommen. Wenn es schneit, ___ wir einen Schneemann.", a: [["hast"], ["bauen"]] },
      { k: "tf", q: "Ist der Satz richtig?", s: [["Wenn ich Zeit habe, ich komme.", false], ["Wenn das Wetter schön ist, gehen wir raus.", true], ["Ich rufe dich an, wenn ich zu Hause bin.", true]] },
      { k: "order", a: "Wenn ich Zeit habe, besuche ich dich.", alt: ["Ich besuche dich, wenn ich Zeit habe."] }
    ] },
    /* Paket 25 */ { t: "Geschenke: wem? was?", z: "Ich kann sagen, wem ich was schenke (Dativ und Akkusativ).", w: { de: "das Geschenk", es: "el regalo" }, ex: [
      { k: "mc", q: "Ich schenke ___ Mutter Blumen.", o: ["meiner", "meine", "meinem"] },
      { k: "cat", i: "Wem? dem, der oder den?", ie: "¿A quién? ¿dem, der o den?", c: ["dem", "der", "den (Plural)"], items: [["Vater", 0], ["Lehrer", 0], ["Kind", 0], ["Mutter", 1], ["Freundin", 1], ["Oma", 1], ["Kindern", 2], ["Eltern", 2]] },
      { k: "gap", q: "Zum Geburtstag schenke ich ___ Bruder ein Spiel und ___ Schwester ein Buch. Meinen Großeltern schenke ich ___ Foto.", a: [["meinem"], ["meiner"], ["ein"]] },
      { k: "mc", say: "Ich schenke meinem Opa einen Kalender und meiner Oma eine Kerze.", q: "Hör zu. Was bekommt die Oma?", o: ["eine Kerze", "einen Kalender", "Blumen"] },
      { k: "order", a: "Was schenkst du deiner Freundin zum Geburtstag?" }
    ] },
    /* Paket 26 */ { t: "Berufe und Zukunft", z: "Ich kann sagen, was ich werden möchte und warum.", w: { de: "der Traumberuf", es: "la profesión soñada" }, ex: [
      { k: "pair", i: "Was machen diese Personen?", ie: "¿Qué hacen estas personas?", p: [["Die Tierärztin", "hilft kranken Tieren."], ["Der Koch", "arbeitet in einem Restaurant."], ["Die Pilotin", "fliegt Flugzeuge."], ["Der Mechaniker", "repariert Autos."], ["Die Journalistin", "schreibt Artikel."], ["Der Gärtner", "pflegt Pflanzen."]] },
      { k: "gap", q: "Ich möchte Ärztin ___, weil ich Menschen helfen ___.", a: [["werden"], ["möchte", "will"]] },
      { k: "mc", q: "Was ist die weibliche Form von „der Lehrer“?", o: ["die Lehrerin", "die Lehrerinnen", "die Lehrerine"] },
      { k: "mc", say: "Ich arbeite in einem Krankenhaus, aber ich bin keine Ärztin. Ich helfe den Patienten und gebe ihnen Medikamente.", q: "Hör zu. Welchen Beruf hat die Frau?", o: ["Krankenpflegerin", "Ärztin", "Apothekerin"] },
      { k: "order", a: "Später möchte ich als Programmiererin arbeiten." }
    ] },
    /* Paket 27 */ { t: "Wie oft?", z: "Ich kann sagen, wie oft ich etwas mache: nie, selten, manchmal, oft, immer.", w: { de: "manchmal", es: "a veces" }, ex: [
      { k: "pair", p: [["nie", "nunca"], ["selten", "pocas veces"], ["manchmal", "a veces"], ["oft", "a menudo"], ["immer", "siempre"], ["jeden Tag", "cada día"]] },
      { k: "mc", q: "Ich sehe fast nie fern, also ___.", o: ["selten", "oft", "immer"] },
      { k: "gap", q: "Ich chatte ___ Tag mit meinen Freunden. ___ Woche habe ich zweimal Training.", a: [["jeden"], ["Jede", "Pro"]] },
      { k: "tf", q: "Lies: Mia spielt jeden Tag eine Stunde am Handy. Am Wochenende sieht sie manchmal einen Film. Bücher liest sie nie.", s: [["Mia liest oft Bücher.", false], ["Mia benutzt täglich ihr Handy.", true], ["Mia sieht jeden Tag Filme.", false]] },
      { k: "order", a: "Wie oft spielst du in der Woche Computerspiele?", alt: ["Wie oft spielst du Computerspiele in der Woche?"] }
    ] },
    /* Paket 28 */ { t: "Ferien: wo? wohin?", z: "Ich kann sagen, wohin ich fahre (Akkusativ) und wo ich bin (Dativ).", w: { de: "die Ferien", es: "las vacaciones" }, ex: [
      { k: "cat", c: ["Wohin? (Akkusativ)", "Wo? (Dativ)"], items: [["in die Berge", 0], ["ans Meer", 0], ["in den Wald", 0], ["nach Italien", 0], ["in den Bergen", 1], ["am Meer", 1], ["im Wald", 1], ["in Italien", 1]], ie: "¿A dónde? o ¿dónde?" },
      { k: "mc", q: "Im Sommer fahren wir ___ Meer.", o: ["ans", "am", "im"] },
      { k: "gap", q: "Wir waren eine Woche ___ Strand. Dann sind wir ___ die Berge gefahren.", a: [["am"], ["in"]] },
      { k: "mc", say: "In den Ferien fahre ich mit meinen Eltern nach Österreich. Wir wohnen in einem Hotel in den Bergen und wandern jeden Tag.", q: "Hör zu. Was machen sie jeden Tag?", o: ["wandern", "schwimmen", "Ski fahren"] },
      { k: "order", a: "In den Sommerferien fahren wir ans Meer.", alt: ["Wir fahren in den Sommerferien ans Meer."] }
    ] },
    /* Paket 29 */ { t: "Adjektive nach der, die, das", z: "Ich kann Adjektive nach dem bestimmten Artikel richtig enden lassen (-e oder -en).", w: { de: "der rote Ball", es: "la pelota roja" }, ex: [
      { k: "mc", q: "Ich mag den ___ Hund.", o: ["kleinen", "kleine", "kleiner"] },
      { k: "cat", c: ["-e", "-en"], items: [["der neu__ Lehrer", 0], ["die nett__ Frau", 0], ["das klein__ Kind", 0], ["die alt__ Bücher", 1], ["mit dem neu__ Fahrrad", 1], ["den groß__ Hund", 1]], ie: "¿Termina en -e o en -en?" },
      { k: "gap", q: "Der ___ Pullover ist schön. (rojo) Ich kaufe die ___ Hose. (negro) Das Buch liegt auf dem ___ Tisch. (grande)", a: [["rote"], ["schwarze"], ["großen"]] },
      { k: "tf", q: "Richtig oder falsch?", s: [["Ich sehe den roten Bus.", true], ["Die neuen Schuhe sind bequem.", true], ["Das große Haus gefällt mir.", true], ["Ich wohne in der kleine Stadt.", false]] },
      { k: "order", a: "Wem gehört die blaue Jacke?" }
    ] },
    /* Paket 30 */ { t: "Großes Finale", z: "Ich wiederhole: Perfekt, Dativ, Nebensätze und Modalverben.", w: { de: "Geschafft!", es: "¡Lo has logrado!" }, ex: [
      { k: "mc", q: "Welcher Satz ist richtig?", o: ["Gestern bin ich mit meiner Freundin ins Kino gegangen.", "Gestern ich bin mit meiner Freundin ins Kino gegangen.", "Gestern bin ich mit meine Freundin ins Kino gegangen."] },
      { k: "pair", i: "Welche Grammatik ist das?", ie: "¿Qué gramática es?", p: [["Ich bin gefahren.", "Perfekt"], ["Ich musste lernen.", "Modalverb im Präteritum"], ["…, weil ich müde bin.", "Nebensatz"], ["Hilf mir!", "Imperativ"], ["Er ist größer als ich.", "Komparativ"]] },
      { k: "tf", q: "Richtig oder falsch?", s: [["Ich konnte gestern nicht kommen.", true], ["Das Buch gehört mich.", false], ["Ich finde, dass Deutsch Spaß macht.", true], ["Wenn ich Zeit habe, ich lese.", false]] },
      { k: "gap", q: "Ich ___ viel Deutsch gelernt! Ich bin stolz, weil ich jeden Tag geübt ___.", a: [["habe"], ["habe"]] },
      { k: "order", a: "Deutsch macht mir viel Spaß, weil ich jeden Tag etwas Neues lerne." }
    ] }
  ],

  /* ================= B1+ (Secundaria) ================= */
  b1: [
    /* Paket 1 */ { t: "Gründe nennen: weil, da, denn, deshalb", z: "Ich kann Gründe mit weil, da, denn und deshalb nennen und die Wortstellung beachten.", w: { de: "die Begründung", es: "la justificación" }, ex: [
      { k: "mc", q: "Ich bin heute nicht zur Schule gegangen, ___ ich hatte Fieber.", o: ["denn", "weil", "deshalb"] },
      { k: "gap", q: "Er ist zu spät gekommen, ___ er den Bus verpasst hat. Er hat den Bus verpasst, ___ ist er zu spät gekommen. Er ist zu spät gekommen, ___ sein Wecker hat nicht geklingelt.", a: [["weil", "da"], ["deshalb", "darum", "deswegen", "daher"], ["denn"]] },
      { k: "cat", i: "Was passiert mit dem Verb nach diesem Wort?", c: ["Verb am Ende", "Verb auf Position 2", "Position 0 (keine Änderung)"], items: [["weil", 0], ["da", 0], ["obwohl", 0], ["deshalb", 1], ["trotzdem", 1], ["außerdem", 1], ["denn", 2], ["aber", 2], ["und", 2]] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Ich bleibe zu Hause, denn ich bin krank.", true], ["Ich bin krank, deshalb ich bleibe zu Hause.", false], ["Weil ich krank bin, bleibe ich zu Hause.", true], ["Ich bleibe zu Hause, weil ich bin krank.", false]] },
      { k: "order", a: "Da es stark geregnet hatte, wurde das Spiel abgesagt.", alt: ["Das Spiel wurde abgesagt, da es stark geregnet hatte."] }
    ] },
    /* Paket 2 */ { t: "Meinungen mit „dass“", z: "Ich kann meine Meinung mit 5 anspruchsvollen „dass“-Ausdrücken formulieren.", w: { de: "die Überzeugung", es: "la convicción" }, ex: [
      { k: "mc", q: "Es ist mir wichtig, ___ alle in der Klasse respektiert werden.", o: ["dass", "das", "was"] },
      { k: "pair", p: [["Ich bin davon überzeugt, dass …", "Estoy convencido de que …"], ["Es kommt darauf an, ob …", "Depende de si …"], ["Ich bezweifle, dass …", "Dudo que …"], ["Es ist kein Wunder, dass …", "No es de extrañar que …"], ["Ich gehe davon aus, dass …", "Doy por hecho que …"]] },
      { k: "gap", q: "Ich bin davon überzeugt, ___ wir das schaffen. Es ist kein Wunder, ___ er müde ist. Das Buch, ___ du mir geliehen hast, ist super.", a: [["dass"], ["dass"], ["das"]] },
      { k: "tf", q: "Lies: „Ich halte es für sinnvoll, dass Schüler ein Praktikum machen. Allerdings bezweifle ich, dass zwei Wochen ausreichen.“", s: [["Die Person findet Praktika sinnlos.", false], ["Die Person meint, zwei Wochen sind vielleicht zu kurz.", true], ["Die Person ist sicher, dass zwei Wochen genug sind.", false]] },
      { k: "order", a: "Ich bezweifle, dass die Prüfung so einfach sein wird." }
    ] },
    /* Paket 3 */ { t: "als, wenn oder wann?", z: "Ich kann als, wenn und wann sicher unterscheiden.", w: { de: "die Kindheit", es: "la infancia" }, ex: [
      { k: "mc", q: "___ ich letztes Jahr in Hamburg war, habe ich meine Brieffreundin getroffen.", o: ["Als", "Wenn", "Wann"] },
      { k: "cat", c: ["als", "wenn", "wann"], items: [["… ich 2019 in Berlin war, …", 0], ["… wir gestern ankamen, …", 0], ["Jedes Mal, … es regnet, …", 1], ["… du morgen Zeit hast, …", 1], ["Weißt du, … der Zug kommt?", 2], ["Ich frage mich, … die Ferien beginnen.", 2]] },
      { k: "gap", q: "Immer ___ ich meine Oma besuchte, backte sie Kuchen. ___ ich zehn war, zogen wir um. Ich weiß nicht, ___ der Film anfängt.", a: [["wenn"], ["Als"], ["wann"]] },
      { k: "mc", say: "Wenn ich als Kind krank war, hat meine Mutter mir immer Hühnersuppe gekocht.", q: "Hör zu. Wie oft hat die Mutter Suppe gekocht?", o: ["jedes Mal, wenn das Kind krank war", "nur einmal", "jeden Sonntag"] },
      { k: "order", a: "Als ich die Nachricht hörte, konnte ich es kaum glauben.", alt: ["Ich konnte es kaum glauben, als ich die Nachricht hörte."] }
    ] },
    /* Paket 4 */ { t: "Erzählen im Präteritum", z: "Ich kenne 10 unregelmäßige Verben im Präteritum und kann eine Geschichte erzählen.", w: { de: "damals", es: "en aquel entonces" }, ex: [
      { k: "pair", p: [["gehen", "ging"], ["denken", "dachte"], ["bringen", "brachte"], ["wissen", "wusste"], ["verlieren", "verlor"], ["treffen", "traf"]] },
      { k: "gap", q: "Gestern ___ ich in die Stadt. (gehen) Ich ___ eine alte Freundin (treffen) und wir ___ zusammen Kaffee. (trinken) Leider ___ ich danach meinen Schlüssel. (verlieren)", a: [["ging"], ["traf"], ["tranken"], ["verlor"]] },
      { k: "tf", q: "Ist das Präteritum richtig?", s: [["schwimmen → schwamm", true], ["helfen → helfte", false], ["rennen → rannte", true], ["ziehen → zog", true], ["schreiben → schreibte", false]] },
      { k: "mc", say: "Als Kind wohnte ich auf dem Land. Wir hatten zwei Pferde, und jeden Morgen fütterte ich sie vor der Schule.", q: "Hör zu. Was machte die Person jeden Morgen?", o: ["Sie fütterte die Pferde.", "Sie ritt zur Schule.", "Sie fuhr in die Stadt."] },
      { k: "order", a: "Plötzlich klingelte das Telefon und alle sahen mich an." }
    ] },
    /* Paket 5 */ { t: "Konjunktiv II: Wünsche und irreale Bedingungen", z: "Ich kann Wünsche und irreale Bedingungen in Gegenwart und Vergangenheit ausdrücken.", w: { de: "der Wunsch", es: "el deseo" }, ex: [
      { k: "pair", p: [["ich bin", "ich wäre"], ["ich habe", "ich hätte"], ["ich kann", "ich könnte"], ["ich muss", "ich müsste"], ["ich darf", "ich dürfte"], ["ich weiß", "ich wüsste"]] },
      { k: "gap", q: "Wenn ich mehr Zeit ___, ___ ich ein Instrument lernen. Wenn ich du ___, ___ ich mich entschuldigen.", a: [["hätte"], ["würde"], ["wäre"], ["würde"]] },
      { k: "mc", q: "„Ich habe die Prüfung nicht bestanden.“ – Was wünschst du dir im Nachhinein?", o: ["Hätte ich doch mehr gelernt!", "Würde ich doch mehr lernen!", "Hatte ich doch mehr gelernt!"] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Wenn ich reich wäre, würde ich ein Haus kaufen.", true], ["Wenn ich hätte Zeit, würde ich kommen.", false], ["Hätte ich das gewusst, wäre ich früher gekommen.", true], ["Ich wünschte, ich kann fliegen.", false]] },
      { k: "order", a: "Wenn ich das gewusst hätte, wäre ich zu Hause geblieben.", alt: ["Ich wäre zu Hause geblieben, wenn ich das gewusst hätte."] }
    ] },
    /* Paket 6 */ { t: "Höflich bitten und Ratschläge geben", z: "Ich kann höfliche Bitten und Ratschläge mit Konjunktiv II formulieren.", w: { de: "der Ratschlag", es: "el consejo" }, ex: [
      { k: "mc", q: "___ Sie mir bitte sagen, wo der Bahnhof ist?", o: ["Könnten", "Können würden", "Konnten"] },
      { k: "pair", p: [["Ich rate dir, …", "Te aconsejo …"], ["An deiner Stelle …", "Yo que tú …"], ["Wie wäre es mit …?", "¿Qué tal si …?"], ["Es wäre besser, wenn …", "Sería mejor si …"], ["Versuch doch mal, …", "Intenta …"]] },
      { k: "gap", q: "Du ___ mehr schlafen. (deberías) An deiner ___ würde ich mit dem Lehrer sprechen. Es ___ besser, wenn du früher anfängst.", a: [["solltest"], ["Stelle"], ["wäre"]] },
      { k: "tf", q: "Ist das ein höflicher Ratschlag?", s: [["Du solltest vielleicht weniger Kaffee trinken.", true], ["Trink weniger Kaffee, sofort!", false], ["Wie wäre es, wenn du einen Spaziergang machst?", true]] },
      { k: "order", a: "An deiner Stelle würde ich mich bei ihr entschuldigen." }
    ] },
    /* Paket 7 */ { t: "Passiv im Präsens", z: "Ich kann Prozesse im Passiv beschreiben und Aktivsätze ins Passiv umformen.", w: { de: "hergestellt", es: "fabricado" }, ex: [
      { k: "mc", q: "In Spanien ___ viel Olivenöl produziert.", o: ["wird", "ist", "hat"] },
      { k: "pair", i: "Aktiv → Passiv", p: [["Man repariert das Auto.", "Das Auto wird repariert."], ["Man repariert die Autos.", "Die Autos werden repariert."], ["Der Arzt untersucht mich.", "Ich werde vom Arzt untersucht."], ["Man lädt uns ein.", "Wir werden eingeladen."]] },
      { k: "gap", q: "Der Müll ___ jeden Dienstag abgeholt. Die Briefe ___ morgens verteilt. In diesem Restaurant ___ nur frisch gekocht.", a: [["wird"], ["werden"], ["wird"]] },
      { k: "mc", say: "Schokolade wird aus Kakaobohnen, Zucker und Milch hergestellt. Zuerst werden die Bohnen geröstet, danach werden sie gemahlen.", q: "Hör zu. Was passiert zuerst?", o: ["Die Bohnen werden geröstet.", "Die Bohnen werden gemahlen.", "Die Milch wird gekocht."] },
      { k: "order", a: "Das Museum wird jeden Tag um zehn Uhr geöffnet.", alt: ["Jeden Tag wird das Museum um zehn Uhr geöffnet."] }
    ] },
    /* Paket 8 */ { t: "Relativsätze", z: "Ich kann Relativsätze im Nominativ, Akkusativ, Dativ und Genitiv bilden.", w: { de: "dessen / deren", es: "cuyo / cuya" }, ex: [
      { k: "mc", q: "Das ist die Lehrerin, ___ Unterricht mir am besten gefällt.", o: ["deren", "die", "dessen"] },
      { k: "pair", p: [["Der Mann, ___ ich helfe …", "dem"], ["Die Stadt, in ___ ich wohne …", "der"], ["Das Buch, ___ ich lese …", "das"], ["Die Freunde, mit ___ ich spiele …", "denen"], ["Der Junge, ___ Vater Arzt ist …", "dessen"]] },
      { k: "gap", q: "Kennst du den Film, ___ gerade im Kino läuft? Das ist die Freundin, für ___ ich ein Geschenk gekauft habe. Wie heißt das Café, in ___ wir uns getroffen haben?", a: [["der"], ["die"], ["dem"]] },
      { k: "mc", say: "Der Mann, dessen Hund gestern weggelaufen ist, hat ihn heute im Park wiedergefunden.", q: "Hör zu. Was ist passiert?", o: ["Der Hund wurde wiedergefunden.", "Der Mann ist weggelaufen.", "Der Hund wurde verkauft."] },
      { k: "order", a: "Die Frau, mit der ich gesprochen habe, ist meine Nachbarin." }
    ] },
    /* Paket 9 */ { t: "Adjektivendungen", z: "Ich kann Adjektivendungen nach bestimmtem, unbestimmtem und ohne Artikel bilden.", w: { de: "die Endung", es: "la terminación" }, ex: [
      { k: "mc", q: "Wir haben ein ___ Wochenende verbracht.", o: ["schönes", "schöne", "schönen"] },
      { k: "cat", c: ["-e", "-en", "-er", "-es"], items: [["eine nett__ Frau", 0], ["der neu__ Film", 0], ["mit dem alt__ Auto", 1], ["die rot__ Äpfel", 1], ["ein groß__ Garten", 2], ["mit kalt__ Milch", 2], ["ein klein__ Kind", 3], ["frisch__ Brot", 3]] },
      { k: "gap", q: "Ich wünsche mir ein ___ Fahrrad. (nuevo) Wir wohnen in einer ___ Wohnung. (pequeña) Er trinkt gern ___ Kaffee. (negro)", a: [["neues"], ["kleinen"], ["schwarzen"]] },
      { k: "tf", q: "Ist die Endung korrekt?", s: [["Ich habe einen guten Freund.", true], ["Das ist ein interessantes Buch.", true], ["Wir sprechen mit den neue Schülern.", false], ["Bei schlechtem Wetter bleiben wir drinnen.", true]] },
      { k: "order", a: "Wir haben in einem kleinen italienischen Restaurant gegessen." }
    ] },
    /* Paket 10 */ { t: "Verben mit Präpositionen", z: "Ich kenne 8 Verben mit festen Präpositionen.", w: { de: "sich kümmern um", es: "ocuparse de" }, ex: [
      { k: "pair", p: [["denken", "an"], ["träumen", "von"], ["Angst haben", "vor"], ["sich ärgern", "über"], ["sich kümmern", "um"], ["sich beschäftigen", "mit"]] },
      { k: "mc", q: "Ich warte schon seit einer Stunde ___ dich!", o: ["auf", "für", "an"] },
      { k: "gap", q: "Ich interessiere mich ___ Geschichte. Wir haben lange ___ das Problem diskutiert. Hast du schon ___ deine Mutter gedacht?", a: [["für"], ["über"], ["an"]] },
      { k: "tf", q: "Richtig oder falsch?", s: [["Ich freue mich auf die Ferien. (sie kommen noch)", true], ["Ich freue mich über das Geschenk. (ich habe es bekommen)", true], ["Sie hat Angst von Spinnen.", false], ["Er nimmt an dem Kurs teil.", true]] },
      { k: "order", a: "Ich habe mich sehr über deine Nachricht gefreut." }
    ] },
    /* Paket 11 */ { t: "Woran? Daran!", z: "Ich kann Fragen mit wo(r)- stellen, mit da(r)- antworten und weiß, wann man „an wen?“ fragt.", w: { de: "darüber", es: "sobre eso" }, ex: [
      { k: "mc", q: "___ denkst du? – An meine Prüfung.", o: ["Woran", "Worüber", "Wofür"] },
      { k: "pair", p: [["an", "daran"], ["für", "dafür"], ["mit", "damit"], ["über", "darüber"], ["auf", "darauf"], ["von", "davon"]] },
      { k: "gap", q: "___ ärgerst du dich? – Über den Lärm. Freust du dich auf die Party? – Ja, ich freue mich sehr ___. Ich habe keine Lust ___, heute aufzuräumen.", a: [["Worüber"], ["darauf"], ["dazu"]] },
      { k: "tf", q: "Person oder Sache – ist die Frage richtig?", s: [["An wen denkst du? – An meinen Opa.", true], ["Woran denkst du? – An meinen Opa.", false], ["Wofür interessierst du dich? – Für Politik.", true]] },
      { k: "order", a: "Worüber habt ihr euch gestern so lange unterhalten?" }
    ] },
    /* Paket 12 */ { t: "Infinitiv mit zu, um … zu, ohne … zu", z: "Ich weiß, wann man „zu“ braucht, und kann um … zu, ohne … zu, statt … zu benutzen.", w: { de: "versuchen", es: "intentar" }, ex: [
      { k: "mc", q: "Ich lerne Deutsch, ___ in Österreich zu studieren.", o: ["um", "damit", "für"] },
      { k: "cat", i: "Braucht der Satz „zu“?", c: ["mit zu", "ohne zu"], items: [["Ich habe vor, … reisen.", 0], ["Es ist schwer, … verstehen.", 0], ["Ich vergesse oft, … trinken.", 0], ["Ich muss … arbeiten.", 1], ["Wir wollen … essen.", 1], ["Lass mich … schlafen!", 1]] },
      { k: "gap", q: "Er ging aus dem Haus, ohne die Tür ab___schließen. Statt ___ lernen, hat sie den ganzen Tag gespielt.", a: [["zu"], ["zu"]] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Er ging, ohne sich zu verabschieden.", true], ["Ich möchte morgen ins Kino zu gehen.", false], ["Es macht Spaß, mit Freunden zu kochen.", true]] },
      { k: "order", a: "Ich versuche, jeden Tag mindestens zehn Minuten Deutsch zu sprechen." }
    ] },
    /* Paket 13 */ { t: "Gegensätze: obwohl, trotzdem, trotz", z: "Ich kann Gegensätze mit obwohl, trotzdem und trotz ausdrücken.", w: { de: "obwohl", es: "aunque" }, ex: [
      { k: "mc", q: "___ des schlechten Wetters sind wir wandern gegangen.", o: ["Trotz", "Obwohl", "Trotzdem"] },
      { k: "gap", q: "___ es kalt war, sind wir schwimmen gegangen. Es war kalt. ___ sind wir schwimmen gegangen. ___ der Kälte sind wir schwimmen gegangen.", a: [["Obwohl"], ["Trotzdem"], ["Trotz"]] },
      { k: "pair", i: "Welche Satzteile passen zusammen?", p: [["Obwohl sie wenig Zeit hat,", "hilft sie mir immer."], ["Weil der Zug Verspätung hatte,", "kam ich zu spät."], ["Ich habe viel gelernt,", "trotzdem war die Prüfung schwer."], ["Es war sehr heiß,", "deshalb sind wir schwimmen gegangen."]] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Obwohl ich müde bin, lerne ich weiter.", true], ["Ich bin müde, trotzdem ich lerne weiter.", false], ["Trotz meiner Müdigkeit lerne ich weiter.", true]] },
      { k: "order", a: "Obwohl ich kaum geschlafen hatte, fühlte ich mich fit.", alt: ["Ich fühlte mich fit, obwohl ich kaum geschlafen hatte."] }
    ] },
    /* Paket 14 */ { t: "Vorzeitigkeit: Plusquamperfekt", z: "Ich kann mit nachdem, bevor und als die richtige Zeitenfolge bilden.", w: { de: "vorher", es: "antes" }, ex: [
      { k: "mc", q: "Nachdem ich gegessen ___, ging ich spazieren.", o: ["hatte", "habe", "war"] },
      { k: "pair", p: [["ich esse", "ich hatte gegessen"], ["ich gehe", "ich war gegangen"], ["ich schreibe", "ich hatte geschrieben"], ["ich fahre", "ich war gefahren"], ["ich stehe auf", "ich war aufgestanden"]] },
      { k: "gap", q: "Bevor wir losfuhren, ___ wir alles eingepackt. Nachdem sie die Prüfung bestanden ___, feierte sie mit Freunden. Als ich ankam, ___ der Zug schon abgefahren.", a: [["hatten"], ["hatte"], ["war"]] },
      { k: "tf", q: "Lies: Nachdem Paul die Hausaufgaben gemacht hatte, rief er Tom an. Tom war aber schon ins Bett gegangen.", s: [["Paul machte zuerst die Hausaufgaben.", true], ["Tom ging nach dem Anruf ins Bett.", false], ["Tom lag schon im Bett, als Paul anrief.", true]] },
      { k: "order", a: "Nachdem sie angekommen war, rief sie sofort ihre Mutter an." }
    ] },
    /* Paket 15 */ { t: "Zukunft und Vermutungen", z: "Ich kann Pläne und Vermutungen mit „werden“ und Modalwörtern ausdrücken.", w: { de: "wahrscheinlich", es: "probablemente" }, ex: [
      { k: "mc", q: "Wo ist Tom? – Er ___ wohl noch im Stau stehen.", o: ["wird", "würde", "ist"] },
      { k: "cat", i: "Wie sicher ist das?", c: ["sehr sicher", "unsicher"], items: [["bestimmt", 0], ["sicher", 0], ["zweifellos", 0], ["garantiert", 0], ["vielleicht", 1], ["eventuell", 1], ["möglicherweise", 1], ["unter Umständen", 1]] },
      { k: "gap", q: "In zehn Jahren ___ ich hoffentlich Ärztin sein. Morgen ___ es bestimmt regnen. Die Kinder ___ wohl schon schlafen.", a: [["werde"], ["wird"], ["werden"]] },
      { k: "tf", q: "Richtig oder falsch?", s: [["„Er wird jetzt wohl zu Hause sein.“ ist eine Vermutung.", true], ["„Ich werde dich morgen anrufen.“ ist eine Vermutung über die Gegenwart.", false], ["„Sie wird wohl krank sein.“ bedeutet: Ich vermute, sie ist krank.", true]] },
      { k: "order", a: "Ich nehme an, dass er den Termin vergessen hat." }
    ] },
    /* Paket 16 */ { t: "Genitiv und Präpositionen mit Genitiv", z: "Ich kann den Genitiv und 6 Präpositionen mit Genitiv benutzen.", w: { de: "wegen", es: "debido a" }, ex: [
      { k: "mc", q: "___ der Ferien arbeite ich in einem Café.", o: ["Während", "Wegen", "Statt"] },
      { k: "pair", p: [["während", "durante"], ["trotz", "a pesar de"], ["wegen", "debido a"], ["statt", "en lugar de"], ["innerhalb", "dentro de"], ["außerhalb", "fuera de"]] },
      { k: "gap", q: "Wegen ___ Streiks fuhren keine Züge. (la huelga) Das ist das Fahrrad ___ Bruders. (de mi) Trotz ___ Regens gingen wir raus. (la lluvia)", a: [["des"], ["meines"], ["des"]] },
      { k: "tf", q: "Ist der Satz korrekt (Standardsprache)?", s: [["Das ist das Auto meines Vaters.", true], ["Die Farbe des Hauses ist grün.", true], ["Das ist der Name meine Lehrerin.", false], ["Während des Films hat er geschlafen.", true]] },
      { k: "order", a: "Innerhalb einer Woche müssen wir die Bewerbung abschicken." }
    ] },
    /* Paket 17 */ { t: "Medien und Internet", z: "Ich kenne 6 Wörter zum Thema Medien und kann einen kurzen Sachtext verstehen.", w: { de: "die Nachricht", es: "la noticia / el mensaje" }, ex: [
      { k: "pair", p: [["herunterladen", "descargar"], ["teilen", "compartir"], ["posten", "publicar"], ["sich anmelden", "iniciar sesión"], ["das Passwort", "la contraseña"], ["der Datenschutz", "la protección de datos"]] },
      { k: "mc", q: "Was sind „Fake News“?", o: ["absichtlich falsche Nachrichten", "ganz neue Nachrichten", "Nachrichten aus dem Ausland"] },
      { k: "gap", q: "Ich habe das Foto auf Instagram ___. (compartido) Man sollte sein Passwort niemals weiter___. (dar a otros)", a: [["geteilt"], ["geben"]] },
      { k: "tf", q: "Lies: Laut einer Studie verbringen Jugendliche in Deutschland durchschnittlich über drei Stunden täglich online. Am meisten nutzen sie Messenger-Dienste und Videoplattformen.", s: [["Jugendliche sind im Durchschnitt weniger als zwei Stunden online.", false], ["Messenger werden häufig genutzt.", true], ["Laut der Studie schauen Jugendliche kaum Videos.", false]] },
      { k: "order", a: "Viele Jugendliche verbringen zu viel Zeit in sozialen Netzwerken." }
    ] },
    /* Paket 18 */ { t: "Umwelt und Klima", z: "Ich kenne 6 Wörter zum Thema Umwelt und kann Vorschläge im Konjunktiv II machen.", w: { de: "der Müll", es: "la basura" }, ex: [
      { k: "cat", i: "Gut oder schlecht für die Umwelt?", c: ["gut 🌱", "schlecht 🏭"], items: [["mit dem Fahrrad fahren", 0], ["Müll trennen", 0], ["Second-Hand-Kleidung kaufen", 0], ["Leitungswasser trinken", 0], ["Plastiktüten kaufen", 1], ["das Licht anlassen", 1], ["kurze Strecken fliegen", 1], ["Lebensmittel wegwerfen", 1]] },
      { k: "pair", p: [["der Klimawandel", "el cambio climático"], ["die Umwelt", "el medio ambiente"], ["recyceln", "reciclar"], ["verschwenden", "desperdiciar"], ["die Erderwärmung", "el calentamiento global"], ["erneuerbare Energien", "energías renovables"]] },
      { k: "gap", q: "Wir müssen mehr Energie ___ (ahorrar) und weniger Plastik ___. (usar) Alte Flaschen kann man ___. (reciclar)", a: [["sparen"], ["benutzen", "verwenden", "verbrauchen"], ["recyceln"]] },
      { k: "mc", say: "Seit letztem Jahr fahre ich nur noch mit dem Fahrrad zur Arbeit. Das ist gesünder, billiger und besser für das Klima.", q: "Hör zu. Welchen Vorteil nennt die Person NICHT?", o: ["Es ist schneller.", "Es ist gesünder.", "Es ist billiger."] },
      { k: "order", a: "Wenn jeder weniger Fleisch essen würde, wäre das gut für das Klima." }
    ] },
    /* Paket 19 */ { t: "Bewerbung und Arbeit", z: "Ich kenne 6 Wörter rund um die Bewerbung und kann formelle Sätze schreiben.", w: { de: "das Praktikum", es: "las prácticas" }, ex: [
      { k: "mc", q: "Wie endet ein formeller Brief?", o: ["Mit freundlichen Grüßen", "Liebe Grüße", "Bis bald"] },
      { k: "pair", p: [["der Lebenslauf", "el currículum"], ["das Vorstellungsgespräch", "la entrevista de trabajo"], ["die Stellenanzeige", "la oferta de empleo"], ["die Erfahrung", "la experiencia"], ["der Arbeitgeber", "el empleador"], ["die Bewerbung", "la solicitud"]] },
      { k: "gap", q: "Ich ___ mich um die Stelle als Kellner. (solicito) Ich habe Ihre Anzeige im Internet ___. (leído) Über eine Einladung zu einem Vorstellungsgespräch ___ ich mich sehr freuen.", a: [["bewerbe"], ["gelesen"], ["würde"]] },
      { k: "tf", q: "Passt der Satz in eine formelle Bewerbung?", s: [["Hey, ich will den Job!", false], ["Ich verfüge über gute Englischkenntnisse.", true], ["Ich bin teamfähig und zuverlässig.", true], ["Schreib mir mal zurück!", false]] },
      { k: "order", a: "Hiermit bewerbe ich mich um einen Praktikumsplatz in Ihrem Unternehmen." }
    ] },
    /* Paket 20 */ { t: "Reisen", z: "Ich kenne 6 Reisewörter, verstehe Durchsagen und frage höflich nach.", w: { de: "die Unterkunft", es: "el alojamiento" }, ex: [
      { k: "mc", say: "Achtung bitte: Der Zug nach München hat circa zwanzig Minuten Verspätung. Wir bitten um Ihr Verständnis.", q: "Hör zu. Was ist los?", o: ["Der Zug kommt später.", "Der Zug fällt aus.", "Der Zug fährt von einem anderen Gleis."] },
      { k: "pair", p: [["die Abfahrt", "la salida"], ["die Ankunft", "la llegada"], ["die Verspätung", "el retraso"], ["umsteigen", "hacer transbordo"], ["die Rückfahrkarte", "el billete de ida y vuelta"], ["das Gleis", "la vía"]] },
      { k: "gap", q: "Ich möchte ein Zimmer für zwei Nächte ___. (reservar) Ist das Frühstück im Preis ___? (incluido)", a: [["reservieren", "buchen"], ["inbegriffen", "enthalten", "inklusive"]] },
      { k: "tf", q: "Lies: Unser Zug hatte 40 Minuten Verspätung. Deshalb haben wir den Anschluss in Frankfurt verpasst und mussten zwei Stunden warten.", s: [["Der Zug kam pünktlich an.", false], ["Sie mussten in Frankfurt umsteigen.", true], ["Sie haben sofort den nächsten Zug bekommen.", false]] },
      { k: "order", a: "Könnten Sie mir bitte sagen, wann der nächste Zug nach Salzburg fährt?" }
    ] },
    /* Paket 21 */ { t: "Gesundheit", z: "Ich kann beim Arzt Beschwerden beschreiben und einen Beipackzettel verstehen.", w: { de: "Gute Besserung!", es: "¡Que te mejores!" }, ex: [
      { k: "mc", q: "Beim Arzt: „Was fehlt Ihnen?“ bedeutet …", o: ["Welche Beschwerden haben Sie?", "Was haben Sie vergessen?", "Was möchten Sie kaufen?"] },
      { k: "pair", p: [["das Fieber", "la fiebre"], ["der Husten", "la tos"], ["das Rezept", "la receta"], ["sich erkälten", "resfriarse"], ["verschreiben", "recetar"], ["die Nebenwirkung", "el efecto secundario"]] },
      { k: "gap", q: "Ich habe mir beim Fußball den Fuß ___. (torcido) Die Ärztin hat mir ein Medikament ___. (recetado)", a: [["verstaucht", "verletzt"], ["verschrieben"]] },
      { k: "tf", q: "Lies den Beipackzettel: Nehmen Sie dreimal täglich eine Tablette nach dem Essen. Nicht zusammen mit Alkohol einnehmen. Für Kinder unter 12 Jahren nicht geeignet.", s: [["Man nimmt die Tabletten vor dem Essen.", false], ["Pro Tag nimmt man drei Tabletten.", true], ["Das Medikament ist für Zehnjährige geeignet.", false]] },
      { k: "order", a: "Sie sollten sich ein paar Tage ausruhen und viel trinken." }
    ] },
    /* Paket 22 */ { t: "Redewendungen", z: "Ich kenne 6 deutsche Redewendungen und kann sie passend einsetzen.", w: { de: "Ich drücke dir die Daumen!", es: "¡Cruzo los dedos por ti!" }, ex: [
      { k: "mc", q: "„Das ist mir Wurst.“ bedeutet …", o: ["Das ist mir egal.", "Ich habe Hunger.", "Das schmeckt gut."] },
      { k: "pair", p: [["die Nase voll haben", "estar harto"], ["Schwein haben", "tener suerte"], ["ins Fettnäpfchen treten", "meter la pata"], ["Tomaten auf den Augen haben", "no ver lo evidente"], ["jemandem auf den Wecker gehen", "sacar de quicio a alguien"], ["die Daumen drücken", "desear suerte"]] },
      { k: "mc", q: "„Da haben wir den Salat!“ bedeutet …", o: ["Jetzt haben wir ein Problem.", "Das Essen ist fertig.", "Wir essen gesund."] },
      { k: "gap", q: "Ich verstehe nur ___. Du gehst mir echt auf den ___!", a: [["Bahnhof"], ["Wecker", "Keks", "Geist", "Senkel"]] },
      { k: "order", a: "Jetzt geht es um die Wurst." }
    ] },
    /* Paket 23 */ { t: "Folge und Zweck: deshalb, sodass, damit", z: "Ich kann Folgen und Ziele mit deshalb, sodass und damit ausdrücken.", w: { de: "die Folge", es: "la consecuencia" }, ex: [
      { k: "mc", q: "Ich spreche langsam, ___ alle mich verstehen.", o: ["damit", "deshalb", "trotzdem"] },
      { k: "pair", i: "Was drückt das Wort aus?", p: [["deshalb", "Folge (consecuencia)"], ["weil", "Grund (causa)"], ["obwohl", "Gegengrund (concesión)"], ["damit", "Ziel (finalidad)"]] },
      { k: "gap", q: "Es regnete stark, ___ wir zu Hause blieben. (de modo que) Ich war krank, ___ konnte ich nicht kommen. (por eso)", a: [["sodass", "so dass"], ["deshalb", "darum", "deswegen", "daher"]] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Ich lerne viel, damit ich die Prüfung bestehe.", true], ["Ich lerne viel, um ich die Prüfung bestehe.", false], ["Er war müde, sodass er früh schlafen ging.", true]] },
      { k: "order", a: "Ich habe verschlafen, deshalb habe ich den Bus verpasst." }
    ] },
    /* Paket 24 */ { t: "Je … desto", z: "Ich kann Zusammenhänge mit „je … desto/umso“ ausdrücken.", w: { de: "je … desto", es: "cuanto más … más" }, ex: [
      { k: "mc", q: "Je mehr ich übe, ___ besser spreche ich.", o: ["desto", "je", "als"] },
      { k: "pair", i: "Grundform und Komparativ", p: [["gut", "besser"], ["viel", "mehr"], ["gern", "lieber"], ["hoch", "höher"], ["nah", "näher"], ["teuer", "teurer"]] },
      { k: "gap", q: "Je länger ich warte, ___ nervöser werde ich. Je ___ man liest, desto größer wird der Wortschatz. (más)", a: [["desto", "umso"], ["mehr"]] },
      { k: "tf", q: "Lies: Je älter mein Opa wird, desto mehr Zeit verbringt er im Garten.", s: [["Mit dem Alter ist der Opa weniger im Garten.", false], ["Mit dem Alter verbringt er mehr Zeit im Garten.", true]] },
      { k: "order", a: "Je mehr ich übe, desto sicherer fühle ich mich beim Sprechen." }
    ] },
    /* Paket 25 */ { t: "Indirekte Fragen", z: "Ich kann höfliche indirekte Fragen mit ob und W-Wort stellen.", w: { de: "ob", es: "si (pregunta indirecta)" }, ex: [
      { k: "mc", q: "Weißt du, ___ der Zug pünktlich ist?", o: ["ob", "dass", "wenn"] },
      { k: "pair", p: [["Wann kommt er?", "… wann er kommt."], ["Kommt er?", "… ob er kommt."], ["Wo wohnt sie?", "… wo sie wohnt."], ["Hat sie Zeit?", "… ob sie Zeit hat."], ["Wie viel kostet das?", "… wie viel das kostet."]] },
      { k: "gap", q: "Können Sie mir sagen, wo der Bahnhof ___? Ich weiß nicht, ___ er heute kommt. (si) Wissen Sie, wann der Laden ___? (abre)", a: [["ist"], ["ob"], ["öffnet", "aufmacht"]] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Weißt du, wo er wohnt?", true], ["Ich frage mich, warum ist er so traurig.", false], ["Können Sie mir sagen, ob es hier WLAN gibt?", true]] },
      { k: "order", a: "Ich frage mich, warum er sich nicht gemeldet hat." }
    ] },
    /* Paket 26 */ { t: "Passiv: Vergangenheit und Modalverben", z: "Ich kann das Passiv im Präteritum, Perfekt und mit Modalverben bilden.", w: { de: "erfinden", es: "inventar" }, ex: [
      { k: "mc", q: "Das Telefon ___ 1876 erfunden.", o: ["wurde", "wird", "hatte"] },
      { k: "pair", p: [["Man baut das Haus.", "Das Haus wird gebaut."], ["Man baute das Haus.", "Das Haus wurde gebaut."], ["Man muss das Haus bauen.", "Das Haus muss gebaut werden."], ["Man hat das Haus gebaut.", "Das Haus ist gebaut worden."]] },
      { k: "gap", q: "Das Rathaus ___ 1890 gebaut. Die Hausaufgaben müssen bis Freitag gemacht ___. Der Dieb ist gestern ___ worden. (detenido)", a: [["wurde"], ["werden"], ["verhaftet", "festgenommen"]] },
      { k: "mc", say: "Der Fernseher wurde 1926 zum ersten Mal öffentlich vorgeführt. Seitdem wurde er ständig weiterentwickelt.", q: "Hör zu. Was passierte 1926?", o: ["Der Fernseher wurde zum ersten Mal öffentlich gezeigt.", "Der Fernseher wurde verboten.", "Der erste Farbfernseher wurde verkauft."] },
      { k: "order", a: "Die Brücke musste wegen der Schäden gesperrt werden." }
    ] },
    /* Paket 27 */ { t: "Nomen-Verb-Verbindungen", z: "Ich kenne 8 Nomen-Verb-Verbindungen.", w: { de: "eine Entscheidung treffen", es: "tomar una decisión" }, ex: [
      { k: "mc", q: "eine Frage …", o: ["stellen", "machen", "geben"] },
      { k: "pair", p: [["Rücksicht", "nehmen"], ["Bescheid", "sagen"], ["eine Rolle", "spielen"], ["einen Vorschlag", "machen"], ["in Frage", "kommen"], ["zur Verfügung", "stehen"]] },
      { k: "gap", q: "Bis morgen muss ich eine Entscheidung ___. Kannst du mir ___ geben, wenn du ankommst?", a: [["treffen"], ["Bescheid"]] },
      { k: "tf", q: "Ist die Verbindung korrekt?", s: [["eine Frage stellen", true], ["eine Entscheidung machen", false], ["Kritik üben", true], ["Abschied nehmen", true]] },
      { k: "order", a: "Er hat sich große Mühe gegeben, aber es hat nicht geklappt." }
    ] },
    /* Paket 28 */ { t: "Wortbildung: -ung, -heit, -keit", z: "Ich kann Nomen mit -ung, -heit und -keit bilden.", w: { de: "die Freiheit", es: "la libertad" }, ex: [
      { k: "cat", i: "Welche Endung bekommt das Nomen?", c: ["-ung", "-heit", "-keit"], items: [["wohnen", 0], ["lösen", 0], ["bilden", 0], ["gesund", 1], ["frei", 1], ["krank", 1], ["freundlich", 2], ["möglich", 2], ["schwierig", 2]] },
      { k: "gap", q: "Aus „möglich“ wird die ___. Aus „entscheiden“ wird die ___. Aus „sicher“ wird die ___.", a: [["Möglichkeit"], ["Entscheidung"], ["Sicherheit"]] },
      { k: "mc", q: "Welches Wort ist KEIN Nomen?", o: ["freundlich", "die Freundschaft", "die Freundlichkeit"] },
      { k: "word", a: "Gesundheit", h: "la salud" },
      { k: "order", a: "Die Lösung dieser Aufgabe ist nicht einfach." }
    ] },
    /* Paket 29 */ { t: "Diskutieren", z: "Ich kann in einer Diskussion zustimmen, widersprechen und abwägen.", w: { de: "einerseits … andererseits", es: "por un lado … por otro" }, ex: [
      { k: "mc", q: "Wie widersprichst du höflich?", o: ["Da bin ich anderer Meinung.", "Das ist Quatsch!", "Du hast keine Ahnung."] },
      { k: "pair", p: [["Ich stimme dir zu.", "Estoy de acuerdo contigo."], ["Das sehe ich anders.", "Lo veo de otra manera."], ["Da hast du recht.", "Tienes razón."], ["Ich bin mir nicht sicher.", "No estoy seguro."], ["Das kommt darauf an.", "Depende."]] },
      { k: "gap", q: "Meiner ___ nach sollte die Schule später beginnen. ___ ist das Handy praktisch, andererseits macht es süchtig.", a: [["Meinung"], ["Einerseits"]] },
      { k: "tf", q: "Ist das Zustimmung?", s: [["Da hast du völlig recht.", true], ["Das sehe ich ganz anders.", false], ["Genau meine Meinung!", true], ["Da muss ich dir widersprechen.", false]] },
      { k: "order", a: "Einerseits ist das Handy praktisch, andererseits macht es süchtig." }
    ] },
    /* Paket 30 */ { t: "Finale: Alles im Mix", z: "Ich wiederhole die wichtigste B1-Grammatik.", w: { de: "durchhalten", es: "perseverar" }, ex: [
      { k: "mc", q: "Welcher Satz ist korrekt?", o: ["Obwohl es schwer war, habe ich durchgehalten.", "Obwohl es war schwer, habe ich durchgehalten.", "Obwohl es schwer war, ich habe durchgehalten."] },
      { k: "pair", i: "Welche Grammatik ist das?", p: [["Das Haus wurde gebaut.", "Passiv"], ["Ich hätte gern mehr Zeit.", "Konjunktiv II"], ["Der Mann, dem ich helfe …", "Relativsatz"], ["Nachdem ich gegessen hatte, …", "Plusquamperfekt"], ["Obwohl es regnete, …", "Konzessivsatz"]] },
      { k: "gap", q: "Wenn ich mehr Zeit ___, würde ich noch mehr lesen. Das ist die Schule, ___ Direktorin sehr nett ist. Nachdem ich alle Übungen beendet ___, war ich stolz.", a: [["hätte"], ["deren"], ["hatte"]] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Wegen des Regens fiel das Konzert aus.", true], ["Ich weiß nicht, ob er kommt.", true], ["Das Haus wurde im Jahr 2000 gebaut worden.", false], ["Ich freue mich darauf, dich zu sehen.", true]] },
      { k: "order", a: "Ich bin stolz darauf, dass ich es geschafft habe." }
    ] }
  ],
  /* ================= B2 ================= */
  b2: [
    /* Paket 1 */ { t: "Zweiteilige Konnektoren", typ: "Grammatik", z: "Ich kann sowohl … als auch, weder … noch, entweder … oder, nicht nur … sondern auch und zwar … aber sicher verwenden.", w: { de: "weder … noch", es: "ni … ni" }, ex: [
      { k: "pair", p: [["sowohl", "… als auch"], ["weder", "… noch"], ["entweder", "… oder"], ["nicht nur", "… sondern auch"], ["zwar", "… aber"], ["je", "… desto"]] },
      { k: "mc", q: "Ich habe ___ Zeit ___ Lust, heute auszugehen.", o: ["weder … noch", "sowohl … als auch", "entweder … oder"] },
      { k: "gap", q: "Das Hotel ist ___ teuer, ___ der Service ist ausgezeichnet. Wir fahren ___ mit dem Zug ___ mit dem Auto – beides ist möglich.", a: [["zwar"], ["aber"], ["entweder"], ["oder"]] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Sie spricht nicht nur Englisch, sondern auch Chinesisch.", true], ["Weder mein Bruder noch ich haben den Film gesehen.", true], ["Entweder kommst du jetzt oder ich gehe allein.", true], ["Er ist sowohl intelligent und auch fleißig.", false]] },
      { k: "order", a: "Das Projekt war zwar anstrengend, aber es hat sich gelohnt." }
    ] },
    /* Paket 2 */ { t: "Nominalstil", typ: "Grammatik", z: "Ich kann Nebensätze in den Nominalstil umformen (weil → wegen, wenn → bei, obwohl → trotz).", w: { de: "die Umformung", es: "la transformación" }, ex: [
      { k: "pair", i: "Welcher Ausdruck hat die gleiche Bedeutung?", p: [["weil es regnete", "wegen des Regens"], ["wenn es schneit", "bei Schnee"], ["obwohl er krank war", "trotz seiner Krankheit"], ["nachdem sie angekommen war", "nach ihrer Ankunft"], ["während wir studierten", "während unseres Studiums"]] },
      { k: "mc", q: "„Bevor man abreist, muss man packen.“ – Nominalstil:", o: ["Vor der Abreise muss man packen.", "Vor dem Abreisen man muss packen.", "Bei der Abreise muss man packen."] },
      { k: "gap", q: "Nach der ___ des Vertrags (unterschreiben) beginnt die Arbeit. Bei der ___ der Aufgabe (lösen) hat er mir geholfen.", a: [["Unterzeichnung", "Unterschrift"], ["Lösung"]] },
      { k: "cat", i: "Verbalstil oder Nominalstil?", c: ["Verbalstil", "Nominalstil"], items: [["weil die Preise steigen", 0], ["wenn man ihn benutzt", 0], ["um Energie zu sparen", 0], ["aufgrund steigender Preise", 1], ["bei der Benutzung", 1], ["zur Energieeinsparung", 1]] },
      { k: "order", a: "Wegen der hohen Nachfrage wurde das Angebot verlängert." }
    ] },
    /* Paket 3 */ { t: "Partizipien als Adjektive", typ: "Grammatik", z: "Ich kann Partizip I und II als Adjektiv verwenden (die lachenden Kinder, das gelesene Buch).", w: { de: "das Partizip", es: "el participio" }, ex: [
      { k: "mc", q: "Die Kinder lachen. → die ___ Kinder", o: ["lachenden", "gelachten", "lachende"] },
      { k: "pair", p: [["das Buch, das gelesen wurde", "das gelesene Buch"], ["der Zug, der ankommt", "der ankommende Zug"], ["die Tür, die geschlossen ist", "die geschlossene Tür"], ["das Kind, das schläft", "das schlafende Kind"], ["die Methode, die empfohlen wird", "die empfohlene Methode"]] },
      { k: "gap", q: "Vorsicht vor dem ___ Hund! (beißen) Wir haben das ___ Auto zurückgebracht. (reparieren)", a: [["bissigen", "beißenden"], ["reparierte"]] },
      { k: "tf", q: "Partizip I (aktiv, gleichzeitig) oder II (passiv/abgeschlossen) – richtig erkannt?", s: [["„der fallende Schnee“ – Partizip I, der Schnee fällt gerade.", true], ["„die gekochten Kartoffeln“ – die Kartoffeln kochen gerade.", false], ["„das gestohlene Fahrrad“ – Partizip II, passiv.", true]] },
      { k: "order", a: "Die von vielen Experten empfohlene Methode ist leider sehr teuer." }
    ] },
    /* Paket 4 */ { t: "Indirekte Rede (Konjunktiv I)", typ: "Grammatik", z: "Ich kann Aussagen anderer mit Konjunktiv I wiedergeben.", w: { de: "laut", es: "según" }, ex: [
      { k: "pair", p: [["er ist", "er sei"], ["er hat", "er habe"], ["er kann", "er könne"], ["er kommt", "er komme"], ["er wird", "er werde"], ["er muss", "er müsse"]] },
      { k: "mc", q: "Der Minister sagt: „Ich habe keine Zeit.“ → Der Minister sagt, er ___ keine Zeit.", o: ["habe", "hat gehabt", "hätte gehabt"] },
      { k: "gap", q: "Die Sprecherin erklärte, das Unternehmen ___ (sein) in einer schwierigen Lage. Man ___ (müssen) sparen.", a: [["sei"], ["müsse"]] },
      { k: "tf", q: "Ist die indirekte Rede korrekt?", s: [["Sie sagt, sie komme morgen.", true], ["Er behauptet, er sei gestern zu Hause gewesen.", true], ["Laut Polizei hätte der Täter geflohen.", false], ["Die Zeitung berichtet, es gebe neue Pläne.", true]] },
      { k: "order", a: "Der Trainer erklärte, die Mannschaft habe hervorragend gespielt." }
    ] },
    /* Paket 5 */ { t: "Modalverben: Vermutung und Behauptung", typ: "Grammatik", z: "Ich kann Modalverben subjektiv verwenden: muss (sicher), dürfte (wahrscheinlich), soll (Gerücht), will (Behauptung).", w: { de: "das Gerücht", es: "el rumor" }, ex: [
      { k: "pair", i: "Was bedeutet der Satz?", p: [["Er muss krank sein.", "Ich bin mir fast sicher."], ["Er dürfte krank sein.", "Das ist wahrscheinlich."], ["Er könnte krank sein.", "Das ist möglich."], ["Er soll krank sein.", "Das habe ich gehört."], ["Er will krank sein.", "Das behauptet er selbst."]] },
      { k: "mc", q: "„Man sagt, dass sie sehr reich ist.“ =", o: ["Sie soll sehr reich sein.", "Sie will sehr reich sein.", "Sie muss sehr reich sein."] },
      { k: "gap", q: "Das Licht ist an. Er ___ zu Hause sein. (seguro) Der Zeuge ___ den Täter gesehen haben – das sagt er jedenfalls. (afirma)", a: [["muss"], ["will"]] },
      { k: "tf", q: "Richtig oder falsch?", s: [["„Sie soll gestern abgereist sein.“ – Das ist eine Information aus zweiter Hand.", true], ["„Er will Millionär sein.“ – Das ist sicher wahr.", false], ["„Das dürfte teuer werden.“ – Das ist wahrscheinlich.", true]] },
      { k: "order", a: "Der Schauspieler soll bald einen neuen Film drehen." }
    ] },
    /* Paket 6 */ { t: "Passiversatz", typ: "Grammatik", z: "Ich kann Passiv-Alternativen benutzen: sich lassen, -bar, sein + zu.", w: { de: "machbar", es: "factible" }, ex: [
      { k: "pair", i: "Welcher Satz hat die gleiche Bedeutung?", p: [["Das Problem kann gelöst werden.", "Das Problem ist lösbar."], ["Die Tür kann leicht geöffnet werden.", "Die Tür lässt sich leicht öffnen."], ["Die Regeln müssen beachtet werden.", "Die Regeln sind zu beachten."], ["Das Wasser kann nicht getrunken werden.", "Das Wasser ist nicht trinkbar."]] },
      { k: "mc", q: "„Dieser Fehler kann nicht vermieden werden.“ =", o: ["Dieser Fehler ist unvermeidbar.", "Dieser Fehler lässt vermeiden.", "Dieser Fehler ist vermeiden."] },
      { k: "gap", q: "Der Text lässt ___ gut übersetzen. Die Formulare ___ bis Montag abzugeben.", a: [["sich"], ["sind"]] },
      { k: "cat", i: "Kann man das Adjektiv auf -bar bilden?", c: ["-bar richtig", "-bar falsch"], items: [["essbar", 0], ["lesbar", 0], ["erreichbar", 0], ["waschbar", 0], ["schlafbar", 1], ["gehbar", 1]] },
      { k: "order", a: "Diese Aufgabe lässt sich leider nicht in einer Stunde lösen." }
    ] },
    /* Paket 7 */ { t: "Präpositionen der Schriftsprache", typ: "Grammatik", z: "Ich kenne 6 Präpositionen mit Genitiv aus der Schriftsprache (aufgrund, angesichts, hinsichtlich …).", w: { de: "angesichts", es: "ante / en vista de" }, ex: [
      { k: "pair", p: [["aufgrund", "debido a"], ["angesichts", "en vista de"], ["hinsichtlich", "con respecto a"], ["mithilfe", "con ayuda de"], ["infolge", "a consecuencia de"], ["zugunsten", "a favor de"]] },
      { k: "mc", q: "___ der hohen Kosten wurde das Projekt gestoppt.", o: ["Aufgrund", "Mithilfe", "Zugunsten"] },
      { k: "gap", q: "Infolge ___ Unfalls war die Straße gesperrt. (el) ___ einer App kann man Vokabeln lernen. (con ayuda de)", a: [["des", "eines"], ["Mithilfe", "Mit Hilfe"]] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Angesichts der Lage müssen wir handeln.", true], ["Hinsichtlich dem Termin gibt es Fragen.", false], ["Zugunsten der Umwelt verzichten wir auf Plastik.", true]] },
      { k: "order", a: "Infolge des starken Regens wurden mehrere Straßen überflutet." }
    ] },
    /* Paket 8 */ { t: "Grafiken beschreiben", typ: "Schreiben", z: "Ich kann eine Grafik mit 6 Redemitteln beschreiben (steigen, sinken, sich verdoppeln …).", w: { de: "der Anstieg", es: "el aumento" }, ex: [
      { k: "cat", i: "Mehr oder weniger?", c: ["mehr ↗", "weniger ↘"], items: [["steigen", 0], ["zunehmen", 0], ["sich verdoppeln", 0], ["wachsen", 0], ["sinken", 1], ["abnehmen", 1], ["zurückgehen", 1], ["sich halbieren", 1]] },
      { k: "mc", q: "Von 20 % auf 40 %: Der Anteil hat sich …", o: ["verdoppelt", "halbiert", "verringert"] },
      { k: "gap", q: "Die Grafik ___ die Entwicklung der Handynutzung. Die Zahl der Nutzer ist ___ 2015 um 30 % gestiegen.", a: [["zeigt", "stellt", "veranschaulicht"], ["seit"]] },
      { k: "tf", q: "Lies: Im Jahr 2010 lasen 60 % der Jugendlichen täglich Zeitung, 2020 nur noch 15 %. Die Online-Nutzung stieg im gleichen Zeitraum von 40 % auf 95 %.", s: [["Die Zeitungslektüre ist stark zurückgegangen.", true], ["Die Online-Nutzung hat sich mehr als verdoppelt.", true], ["2020 lasen mehr Jugendliche Zeitung als 2010.", false]] },
      { k: "order", a: "Aus der Grafik geht hervor, dass immer mehr Menschen online einkaufen." }
    ] },
    /* Paket 9 */ { t: "Verben mit über-, unter-, um-", typ: "Wortschatz", z: "Ich kann trennbare und untrennbare Verben mit über-, unter-, um- unterscheiden.", w: { de: "übersetzen", es: "traducir" }, ex: [
      { k: "mc", q: "Kannst du mir den Brief ins Spanische ___?", o: ["übersetzen", "übersetzt", "über setzen"] },
      { k: "pair", p: [["übersetzen (Text)", "traducir"], ["übersetzen (Fluss)", "cruzar en barca"], ["umfahren (Hindernis)", "rodear"], ["umfahren (Schild)", "atropellar"], ["unterhalten (sich)", "conversar"], ["überlegen (sich)", "pensarse"]] },
      { k: "gap", q: "Er hat das Schild aus Versehen ___. (umfahren, trennbar) Wir haben die Stadt ___, um den Stau zu vermeiden. (umfahren, untrennbar)", a: [["umgefahren"], ["umfahren"]] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Ich habe mir das gut überlegt.", true], ["Der Fährmann hat uns übergesetzt.", true], ["Sie hat den Text übergesetzt.", false], ["Wir haben uns lange unterhalten.", true]] },
      { k: "order", a: "Ich muss mir das noch einmal gründlich überlegen." }
    ] },
    /* Paket 10 */ { t: "Formelle Beschwerde", typ: "Schreiben", z: "Ich kann eine formelle Beschwerde mit passenden Redemitteln schreiben.", w: { de: "die Beschwerde", es: "la reclamación" }, ex: [
      { k: "cat", i: "Formell oder informell?", c: ["formell", "informell"], items: [["Sehr geehrte Damen und Herren,", 0], ["Ich wende mich an Sie, weil …", 0], ["Ich bitte Sie, …", 0], ["Mit freundlichen Grüßen", 0], ["Hallo zusammen,", 1], ["Das ist echt mies!", 1], ["Meldet euch!", 1], ["Liebe Grüße", 1]] },
      { k: "mc", q: "Wie formulierst du eine Forderung höflich, aber bestimmt?", o: ["Ich erwarte eine Rückerstattung des vollen Betrags.", "Gebt mir sofort mein Geld zurück!", "Vielleicht könnten Sie eventuell etwas tun."] },
      { k: "gap", q: "Hiermit möchte ich mich über Ihren Service ___. Leider ___ das Gerät nicht wie beschrieben. Ich ___ Sie, den Betrag zu erstatten.", a: [["beschweren"], ["funktioniert"], ["bitte", "ersuche"]] },
      { k: "tf", q: "Gehört das in eine formelle Beschwerde?", s: [["eine genaue Beschreibung des Problems", true], ["eine klare Forderung mit Frist", true], ["Beleidigungen gegenüber dem Personal", false]] },
      { k: "order", a: "Ich bitte Sie, mir bis zum 15. März eine Lösung vorzuschlagen." }
    ] }
  ],

  /* ================= C1 ================= */
  c1: [
    /* Paket 1 */ { t: "Funktionsverbgefüge", typ: "Wortschatz", z: "Ich kenne 8 Funktionsverbgefüge und kann sie im Nominalstil einsetzen.", w: { de: "in Betracht ziehen", es: "tomar en consideración" }, ex: [
      { k: "pair", p: [["zur Sprache", "bringen"], ["in Betracht", "ziehen"], ["zur Verfügung", "stellen"], ["in Kraft", "treten"], ["Anwendung", "finden"], ["zum Ausdruck", "kommen"]] },
      { k: "mc", q: "„Das Gesetz gilt ab Januar.“ =", o: ["Das Gesetz tritt im Januar in Kraft.", "Das Gesetz kommt im Januar zur Sprache.", "Das Gesetz findet im Januar Betracht."] },
      { k: "gap", q: "Das Thema wurde in der Sitzung zur ___ gebracht. Diese Methode findet in vielen Schulen ___.", a: [["Sprache"], ["Anwendung"]] },
      { k: "tf", q: "Ist das Funktionsverbgefüge korrekt?", s: [["eine Entscheidung treffen", true], ["Kritik üben", true], ["in Frage stellen", true], ["einen Beitrag machen", false], ["Bezug nehmen auf", true]] },
      { k: "order", a: "Wir sollten auch andere Lösungen in Betracht ziehen." }
    ] },
    /* Paket 2 */ { t: "Konnektoren für die Erörterung", typ: "Schreiben", z: "Ich kann Argumente mit folglich, hingegen, wohingegen, indem und insofern verknüpfen.", w: { de: "hingegen", es: "en cambio" }, ex: [
      { k: "pair", i: "Was drückt der Konnektor aus?", p: [["folglich", "Folge"], ["hingegen", "Gegensatz"], ["indem", "Art und Weise"], ["sofern", "Bedingung"], ["zumal", "zusätzlicher Grund"]] },
      { k: "mc", q: "Viele Jugendliche lesen kaum Bücher, ___ verbringen sie Stunden in sozialen Medien.", o: ["hingegen", "indem", "sofern"] },
      { k: "gap", q: "Man verbessert seine Aussprache, ___ man viel laut liest. Die Kosten sind gestiegen; ___ müssen die Preise erhöht werden.", a: [["indem"], ["folglich", "demzufolge", "daher", "deshalb", "somit"]] },
      { k: "cat", i: "Wo steht das Verb nach diesem Konnektor?", c: ["Verb am Ende (Nebensatz)", "Verb auf Position 2"], items: [["wohingegen", 0], ["indem", 0], ["sofern", 0], ["zumal", 0], ["folglich", 1], ["hingegen", 1], ["demzufolge", 1], ["dennoch", 1]] },
      { k: "order", a: "Das Argument überzeugt insofern, als es auf aktuellen Daten beruht." }
    ] },
    /* Paket 3 */ { t: "Erweiterte Partizipialattribute", typ: "Grammatik", z: "Ich kann erweiterte Partizipialattribute verstehen und in Relativsätze umformen.", w: { de: "das Attribut", es: "el atributo" }, ex: [
      { k: "mc", q: "„die seit Jahren steigenden Mieten“ =", o: ["die Mieten, die seit Jahren steigen", "die Mieten, die seit Jahren gestiegen wurden", "die Mieten, die seit Jahren steigend sind gewesen"] },
      { k: "pair", p: [["der im Jahr 1990 gegründete Verein", "der Verein, der 1990 gegründet wurde"], ["die vor dem Haus spielenden Kinder", "die Kinder, die vor dem Haus spielen"], ["das von allen erwartete Ergebnis", "das Ergebnis, das alle erwartet haben"], ["der noch zu klärende Punkt", "der Punkt, der noch geklärt werden muss"]] },
      { k: "gap", q: "Die von der Regierung ___ Maßnahmen (beschließen) treten morgen in Kraft. Das ist ein nicht zu ___ Problem. (unterschätzen)", a: [["beschlossenen"], ["unterschätzendes"]] },
      { k: "tf", q: "Ist die Umformung korrekt?", s: [["„die zu erledigenden Aufgaben“ = die Aufgaben, die erledigt werden müssen", true], ["„der schlafende Hund“ = der Hund, der geschlafen wurde", false], ["„die gestern eröffnete Ausstellung“ = die Ausstellung, die gestern eröffnet wurde", true]] },
      { k: "order", a: "Die in der Studie befragten Lehrkräfte wünschen sich mehr Zeit." }
    ] },
    /* Paket 4 */ { t: "Stilebenen", typ: "Wortschatz", z: "Ich kann umgangssprachliche Wörter durch gehobene Synonyme ersetzen.", w: { de: "gehoben", es: "culto / elevado" }, ex: [
      { k: "pair", i: "Umgangssprache → gehobene Sprache", p: [["kriegen", "erhalten"], ["kaputt", "defekt"], ["kapieren", "verstehen"], ["klauen", "entwenden"], ["abhauen", "sich entfernen"], ["ziemlich", "verhältnismäßig"]] },
      { k: "mc", q: "Welche Formulierung passt in einen wissenschaftlichen Text?", o: ["Die Ergebnisse legen nahe, dass …", "Die Ergebnisse zeigen voll, dass …", "Es ist total klar, dass …"] },
      { k: "gap", q: "Das Gerät ist leider ___. (kaputt, formell) Wir haben Ihre Nachricht ___. (gekriegt, formell)", a: [["defekt"], ["erhalten"]] },
      { k: "cat", i: "Welche Stilebene?", c: ["umgangssprachlich", "neutral", "gehoben"], items: [["pennen", 0], ["Kohle (Geld)", 0], ["schlafen", 1], ["Geld", 1], ["nächtigen", 2], ["finanzielle Mittel", 2]] },
      { k: "order", a: "Ich möchte Sie höflich ersuchen, mir die Unterlagen zukommen zu lassen." }
    ] },
    /* Paket 5 */ { t: "Irreales: als ob und hätte … sollen", typ: "Grammatik", z: "Ich kann irreale Vergleiche (als ob) und Vorwürfe (hätte … sollen) formulieren.", w: { de: "der Vorwurf", es: "el reproche" }, ex: [
      { k: "mc", q: "Er tut so, als ___ er alles ___.", o: ["ob … wüsste", "ob … weiß", "wenn … gewusst"] },
      { k: "pair", i: "Welcher Vorwurf passt?", p: [["Du bist zu spät gekommen.", "Du hättest früher losfahren sollen."], ["Du hast die Prüfung nicht bestanden.", "Du hättest mehr lernen sollen."], ["Du hast dich erkältet.", "Du hättest eine Jacke anziehen sollen."], ["Du hast dein Handy verloren.", "Du hättest besser aufpassen sollen."]] },
      { k: "gap", q: "Sie sieht aus, als ___ sie die ganze Nacht nicht geschlafen. Das ___ du mir früher sagen müssen!", a: [["hätte"], ["hättest"]] },
      { k: "tf", q: "Ist der Satz korrekt?", s: [["Er redet, als wäre er der Chef.", true], ["Du hättest mich anrufen können.", true], ["Sie tut so, als hätte sie nichts gehört.", true], ["Er tut so, als ob er krank wäre gewesen.", false], ["Ich hätte das machen gesollt.", false]] },
      { k: "order", a: "Wir hätten das Problem schon viel früher ansprechen sollen." }
    ] }
  ]
};
/* ===== Ende der Übungspakete ===== */
