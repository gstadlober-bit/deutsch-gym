/* =====================================================================
   NEWS – „10 Minuten News“ (Lesen, B1/B2) und „Hören und Sprechen“ (A2/B1).
   Neue Nachrichten einfach OBEN in die Liste einfügen (neueste zuerst).
   ---------------------------------------------------------------------
   Eine Nachricht:
   {
     id: "kurzname",                 // für die Adresse: uebungen/news/#kurzname-lesen
     datum: "2026-12-21",
     thema: "Kurzer Titel",          // Kachel auf der Startseite
     titel: "Überschrift des Lesetexts",
     quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
     einstieg: "Frage zum Einstieg",
     text: ["Absatz 1 mit **fett** markierten Wörtern", "Absatz 2"],
     wortschatz: [["Deutsch", "Español"], …],
     uebungen: [                     // Lückensätze mit Auswahl; [Lösung] markiert die Lücke
       { titel: "Textverständnis", extra: ["Ablenker", "Ablenker"], s: ["Satz mit [Lösung]."] }
     ],
     hoeren: {                       // optional: Hörfassung A2/B1 (Dateien in audio/)
       audio: "audio/kurzname-hoertext.mp3",
       fragenAudio: "audio/kurzname-fragen.mp3",
       transkript: ["Absatz 1", "Absatz 2"],
       fragen: [["Frage", "ganze Antwort", "Satzteile / mit / Schrägstrich", "audio/kurzname-frage-1.mp3"]],
       frei: ["Frage zum freien Antworten"]
     }
   }
   Die Schreibaufgabe („Deine Meinung“) des Arbeitsblatts kommt bewusst NICHT auf die Webseite.
   ===================================================================== */
const NEWS = [
{
  id: "serbien-wahl",
  datum: "2026-12-28",
  thema: "Studentenbewegung gewinnt Wahl in Serbien",
  titel: "Studentenbewegung gewinnt Wahl in Serbien",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Ab welchem Alter darf man in Guatemala wählen? Wie können junge Menschen in ihrem Land etwas verändern?",
  text: [
    "Ein Professor für Chemie wird Präsident: In Serbien hat Radomir Saicic die **Wahl** mit fast 85 Prozent der **Stimmen** gewonnen. Das Besondere daran ist, dass der 65-Jährige vorher nie in der Politik gearbeitet hat.",
    "Saicic war der Kandidat der Studentenbewegung, die es erst seit zwei Jahren gibt. Damals gingen viele Menschen auf die Straße, weil sie der alten **Regierung** **Korruption** vorwarfen. Aus den Protesten wurde eine politische **Bewegung**, und im Oktober gewann sie sogar die Parlamentswahl. Eine neue Regierung gibt es allerdings noch nicht.",
    "Nicht alle haben bei der Präsidentenwahl mitgemacht. Die Partei des bisherigen Präsidenten Aleksandar Vucic hat sie **boykottiert**, also keinen eigenen Kandidaten geschickt. Die beiden anderen Bewerber bekamen zusammen nur rund 13 Prozent.",
    "Nun warten große Aufgaben auf den Wahlsieger. Serbien möchte **Mitglied** der Europäischen Union werden. Dafür verlangt die EU jedoch, dass sich alle an die **Gesetze** halten, auch der Staat selbst. Ob das gelingt, ist noch offen. Klar ist aber: Was als Protest auf der Straße begann, hat die Politik des Landes verändert."
  ],
  wortschatz: [["die Wahl, -en", "la elección"], ["die Bewegung, -en", "el movimiento"], ["die Stimme, -n", "el voto"], ["das Mitglied, -er", "el miembro"], ["die Regierung, -en", "el gobierno"], ["das Gesetz, -e", "la ley"], ["die Korruption (kein Pl.)", "la corrupción"], ["boykottieren", "boicotear"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze. Zwei Wörter passen nicht.", extra: ["Physik", "September"], s: [
      "Radomir Saicic ist Professor für [Chemie].",
      "Vor der Wahl hat er nie in der [Politik] gearbeitet.",
      "Die Studentenbewegung ist aus [Protesten] entstanden.",
      "Die Parlamentswahl hat sie schon im [Oktober] gewonnen.",
      "Die Partei von Vucic hat keinen [Kandidaten] geschickt.",
      "Serbien möchte in die EU [aufgenommen] werden."] },
    { titel: "Wortschatz: Ergänze die neuen Sätze. Zwei Wörter passen nicht.", extra: ["Regierung", "Bewegung"], s: [
      "Bei der [Wahl] zur Klassensprecherin hat Sofía gewonnen.",
      "Luis bekam nur eine [Stimme], nämlich seine eigene.",
      "Seit März bin ich [Mitglied] in einem Sportverein.",
      "Ein neues [Gesetz] verbietet Handys im Unterricht.",
      "Die Fans [boykottieren] das Konzert, weil es zu teuer ist.",
      "Wenn Politiker heimlich Geld annehmen, ist das [Korruption]."] }
  ]
},
{
  id: "harry-potter",
  datum: "2026-12-27",
  thema: "Streit um die neue Harry-Potter-Serie",
  titel: "Streit um die neue Harry-Potter-Serie",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Welche Serien sind bei Jugendlichen in Guatemala gerade beliebt? Kennst du ein Buch, das verfilmt wurde? Was war im Film anders?",
  text: [
    "An Weihnachten war es so weit: Die ersten zwei **Folgen** der neuen Harry-Potter-Serie sind erschienen. Jedes der sieben Bücher soll eine eigene **Staffel** bekommen. Doch im Internet diskutieren die Fans nicht nur über Zauberei.",
    "Der Grund dafür ist eine **Rolle**: Der Schauspieler Paapa Essiedu spielt den strengen Lehrer Severus Snape. In den alten Filmen wurde Snape von einem weißen Schauspieler dargestellt, Essiedu dagegen ist schwarz. Einige Fans schrieben deshalb, dass sie ihn in dieser Rolle nicht sehen wollen.",
    "Nun hat sich die Autorin J. K. Rowling gemeldet, die alle diese Figuren erfunden hat. Sie **verteidigt** den Schauspieler und nennt die Kritik rassistisch. Essiedu habe Snape sehr gut gespielt, und seine **Hautfarbe** sei egal.",
    "Der Streit zeigt, wie schwierig es ist, ein bekanntes Buch zu **verfilmen**. Wer eine Geschichte liebt, hat oft ein genaues Bild im Kopf. Natürlich darf man eine Serie kritisieren, zum Beispiel weil man sie langweilig findet. Wenn man aber jemanden nur wegen seiner Hautfarbe **ablehnt**, ist das keine Filmkritik, sondern **Rassismus**."
  ],
  wortschatz: [["die Folge, -n", "el episodio"], ["die Staffel, -n", "la temporada"], ["die Rolle, -n", "el papel (en una película)"], ["die Hautfarbe, -n", "el color de piel"], ["der Rassismus (kein Pl.)", "el racismo"], ["verteidigen", "defender"], ["verfilmen", "llevar a la pantalla"], ["ablehnen", "rechazar"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze. Zwei Wörter passen nicht.", extra: ["Schüler", "gelesen"], s: [
      "An Weihnachten sind die ersten zwei [Folgen] der Serie erschienen.",
      "Für jedes Buch soll es eine eigene [Staffel] geben.",
      "Paapa Essiedu spielt den strengen [Lehrer] Severus Snape.",
      "In den alten Filmen hat ein [weißer] Schauspieler Snape gespielt.",
      "J. K. Rowling hat die Figur Snape [erfunden].",
      "Sie findet die Kritik an Essiedu [rassistisch]."] },
    { titel: "Wortschatz: Ergänze die neuen Sätze. Zwei Wörter passen nicht.", extra: ["Hautfarbe", "erfinden"], s: [
      "Meine Lieblingsserie hat schon fünf [Staffeln] mit je zehn Folgen.",
      "Im Schultheater spielt Ana die [Rolle] der Königin.",
      "Der Roman war so erfolgreich, dass man ihn bald [verfilmen] will.",
      "Wenn andere über deine Freundin lachen, solltest du sie [verteidigen].",
      "Luis muss die Einladung leider [ablehnen], weil er krank ist.",
      "Gegen [Rassismus] in der Schule müssen wir alle etwas tun."] }
  ],
  hoeren: {
    audio: "audio/harry-potter-hoertext.mp3",
    fragenAudio: "audio/harry-potter-fragen.mp3",
    transkript: [
      "Hallo und herzlich willkommen!",
      "Heute geht es um Harry Potter. Kennst du die Bücher oder die Filme? Viele Jugendliche in Guatemala kennen die Geschichte von dem jungen Zauberer.",
      "Jetzt gibt es eine neue Serie. An Weihnachten sind die ersten zwei Folgen erschienen. Es gibt sieben Bücher. Für jedes Buch soll es eine eigene Staffel geben. Die Serie dauert also viele Jahre.",
      "Aber es gibt einen Streit. Es geht um den Lehrer Severus Snape. In der neuen Serie spielt ihn Paapa Essiedu. Er ist ein schwarzer Schauspieler. In den alten Filmen war Snape weiß. Einige Fans haben im Internet geschrieben: Wir wollen ihn in dieser Rolle nicht sehen.",
      "Dann hat die Autorin J. K. Rowling etwas gesagt. Sie hat die Geschichte geschrieben. Sie verteidigt den Schauspieler. Sie sagt: Er spielt Snape sehr gut. Seine Hautfarbe ist egal. Diese Kritik ist rassistisch.",
      "Man darf eine Serie natürlich kritisieren. Vielleicht findet man sie langweilig. Das ist in Ordnung. Aber man darf einen Menschen nicht wegen seiner Hautfarbe ablehnen. Das ist Rassismus.",
      "Und du? Muss eine Figur im Film genauso aussehen wie im Buch?",
      "Das war's für heute. Danke fürs Zuhören und bis zum nächsten Mal!"
    ],
    fragen: [
      ["Wann sind die ersten zwei Folgen erschienen?", "Sie sind an Weihnachten erschienen.", "sie / an Weihnachten / erscheinen (Perfekt)", "audio/harry-potter-frage-1.mp3"],
      ["Wie viele Staffeln soll die Serie bekommen?", "Sie soll sieben Staffeln bekommen.", "sie / sieben Staffeln / bekommen sollen", "audio/harry-potter-frage-2.mp3"],
      ["Wer spielt Severus Snape in der neuen Serie?", "Paapa Essiedu spielt Severus Snape.", "Paapa Essiedu / Severus Snape / spielen", "audio/harry-potter-frage-3.mp3"],
      ["Was sagt J. K. Rowling über die Kritik?", "Sie sagt, die Kritik ist rassistisch.", "sie / sagen // die Kritik / rassistisch sein", "audio/harry-potter-frage-4.mp3"]
    ],
    frei: ["Kennst du Harry Potter? Was gefällt dir (nicht)?", "Welche Serie schaust du gerade gern?", "Muss eine Figur im Film genauso aussehen wie im Buch? Warum (nicht)?"]
  }
},
{
  id: "supermond",
  datum: "2026-12-25",
  thema: "Der Supermond an Weihnachten",
  titel: "Der Supermond an Weihnachten",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Wann hast du über Guatemala zuletzt den Vollmond gesehen? Welche Geschichten über den Mond erzählt man in deiner Familie?",
  text: [
    "Hast du in den letzten Nächten zum Himmel geschaut? In der Nacht zum 24. Dezember war dort ein besonders heller **Vollmond** zu sehen, ein sogenannter Supermond.",
    "Von einem Supermond spricht man, wenn zwei Dinge zusammenkommen: Die Sonne **beleuchtet** die ganze Seite des Mondes, die wir sehen, und gleichzeitig ist er der Erde sehr nah. Weil seine **Umlaufbahn** kein perfekter Kreis ist, ändert sich die **Entfernung** ständig. Manchmal sind es mehr als 400.000 Kilometer, diesmal waren es nur rund 357.000.",
    "Ob der Mond wirklich größer ist als sonst, können wir mit bloßem Auge kaum **erkennen**. Auffällig ist vor allem sein helles Licht. Steht er aber tief am **Horizont**, direkt über Häusern oder Bäumen, **wirkt** er plötzlich riesig. Das ist eine optische **Täuschung**, die bei jedem Vollmond funktioniert.",
    "Auch in Guatemala konnte man den Supermond sehen, wenn keine Wolken am Himmel waren. Hier hat der Blick zum Mond eine lange Geschichte: Schon die Maya beobachteten ihn genau und berechneten, wann er wieder voll sein würde. Dafür brauchten sie weder ein Teleskop noch einen Computer, sondern vor allem viel Geduld."
  ],
  wortschatz: [["der Vollmond, -e", "la luna llena"], ["die Täuschung, -en", "la ilusión, el engaño"], ["die Umlaufbahn, -en", "la órbita"], ["beleuchten", "iluminar"], ["die Entfernung, -en", "la distancia"], ["erkennen", "reconocer, distinguir"], ["der Horizont, -e", "el horizonte"], ["wirken", "parecer, verse"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze. Zwei Wörter passen nicht.", extra: ["kleiner", "Sterne"], s: [
      "Bei Vollmond beleuchtet die [Sonne] die ganze Seite, die wir sehen.",
      "Die Umlaufbahn des Mondes ist kein perfekter [Kreis].",
      "Ein Supermond ist der Erde besonders [nah].",
      "Er fällt vor allem durch sein helles [Licht] auf.",
      "Am Horizont sieht der Mond [größer] aus als hoch am Himmel.",
      "Schon die Maya haben den Mond genau [beobachtet]."] },
    { titel: "Wortschatz: Ergänze die neuen Sätze. Zwei Wörter passen nicht.", extra: ["Vollmond", "Umlaufbahn"], s: [
      "Die [Entfernung] zwischen den zwei Städten beträgt 40 Kilometer.",
      "An Weihnachten [beleuchten] viele Kerzen den Raum.",
      "Mit der Maske konnte ich dich nicht [erkennen].",
      "Abends verschwindet die Sonne hinter dem [Horizont].",
      "Der Zaubertrick war nur eine geschickte [Täuschung].",
      "Du [wirkst] heute sehr müde. Hast du schlecht geschlafen?"] }
  ]
},
{
  id: "tesla",
  datum: "2026-12-24",
  thema: "Tesla-Autos fahren fast allein",
  titel: "Tesla-Autos fahren in Deutschland fast allein",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Stell dir vor, ein Auto fährt ohne Hilfe durch Guatemala-Stadt. Was wäre für den Computer besonders schwierig?",
  text: [
    "Fährt das Auto bald ganz ohne uns? So weit ist es noch nicht. Doch die US-Firma Tesla hat in Deutschland eine neue **Erlaubnis** bekommen: Ihre Autos dürfen dort jetzt mit einem **Assistenzsystem** unterwegs sein, das sie fast allein fahren lässt.",
    "Trotzdem kann sich niemand am **Steuer** einfach ausruhen. Der Mensch muss das System die ganze Zeit **überwachen**. Macht der Computer einen Fehler oder wird es gefährlich, muss man sofort selbst **lenken** und **bremsen**.",
    "In einigen Städten in den USA und in China ist man schon weiter: Dort gibt es Taxis, in denen gar kein Fahrer mehr sitzt. Auch deutsche Firmen entwickeln Autos, die selbst fahren können.",
    "Und in Guatemala? Hier müsste so ein Auto mit dichtem Verkehr, vielen Motorrädern und tiefen **Schlaglöchern** zurechtkommen. Einerseits wird ein Computer nie müde und schreibt beim Fahren keine Nachrichten, andererseits kann er eine Situation falsch verstehen. Deshalb bleibt die wichtigste Frage: Wie sehr wollen wir der Technik **vertrauen**?"
  ],
  wortschatz: [["die Erlaubnis, -se", "el permiso"], ["überwachen", "supervisar, vigilar"], ["das Assistenzsystem, -e", "el sistema de asistencia"], ["lenken", "manejar, dirigir"], ["das Steuer, -", "el volante, el timón"], ["bremsen", "frenar"], ["das Schlagloch, ¨-er", "el bache"], ["vertrauen (+ Dat.)", "confiar en"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze. Zwei Wörter passen nicht.", extra: ["Frankreich", "wach"], s: [
      "Tesla hat in [Deutschland] eine neue Erlaubnis bekommen.",
      "Mit dem System fahren die Autos [fast] allein.",
      "Der Mensch muss die ganze [Zeit] aufpassen.",
      "Bei Gefahr muss er selbst [lenken] und bremsen.",
      "In China gibt es schon Taxis ohne [Fahrer].",
      "Ein Computer wird nie [müde]."] },
    { titel: "Wortschatz: Ergänze die neuen Sätze. Zwei Wörter passen nicht.", extra: ["lenken", "Assistenzsystem"], s: [
      "Für den Ausflug brauchst du die [Erlaubnis] deiner Eltern.",
      "Am [Steuer] darf man kein Handy benutzen.",
      "Die Ampel ist rot. Du musst [bremsen]!",
      "In der Straße ist ein tiefes [Schlagloch].",
      "Meiner besten Freundin kann ich [vertrauen].",
      "Zwei Kameras [überwachen] den Eingang der Schule."] }
  ],
  hoeren: {
    audio: "audio/tesla-hoertext.mp3",
    fragenAudio: "audio/tesla-fragen.mp3",
    transkript: [
      "Hallo und herzlich willkommen!",
      "Heute geht es um Autos. Kann ein Auto ganz allein fahren? Ohne Menschen am Steuer? Das klingt wie in einem Film. Aber es ist schon fast so weit.",
      "Die Firma Tesla kommt aus den USA. Sie baut Elektroautos. Jetzt hat Tesla in Deutschland eine neue Erlaubnis bekommen. Die Autos dürfen dort mit einem besonderen System fahren. Mit diesem System fährt das Auto fast allein. Es lenkt, es bremst und es fährt wieder los.",
      "Aber Achtung: Der Mensch darf nicht schlafen. Er darf auch nicht am Handy spielen. Er muss die ganze Zeit aufpassen. Macht der Computer einen Fehler, muss der Mensch sofort selbst lenken und bremsen.",
      "In einigen Städten in den USA und in China gibt es schon Taxis ohne Fahrer. Man steigt ein, und niemand sitzt vorne. Viele Menschen finden das spannend. Andere haben Angst.",
      "Und in Guatemala? Hier wäre das sehr schwierig. Es gibt viel Verkehr, viele Motorräder und tiefe Schlaglöcher. Ein Computer wird nie müde. Das ist gut. Aber er kann eine Situation auch falsch verstehen. Das ist gefährlich.",
      "Und du? Würdest du in ein Auto ohne Fahrer steigen?",
      "Das war's für heute. Danke fürs Zuhören und bis zum nächsten Mal!"
    ],
    fragen: [
      ["Was hat Tesla in Deutschland bekommen?", "Tesla hat eine neue Erlaubnis bekommen.", "Tesla / eine neue Erlaubnis / bekommen (Perfekt)", "audio/tesla-frage-1.mp3"],
      ["Was muss der Mensch im Auto die ganze Zeit machen?", "Er muss die ganze Zeit aufpassen.", "er / die ganze Zeit / aufpassen müssen", "audio/tesla-frage-2.mp3"],
      ["Wo gibt es schon Taxis ohne Fahrer?", "In einigen Städten in den USA und in China.", "in einigen Städten / in den USA und in China", "audio/tesla-frage-3.mp3"],
      ["Warum wäre das in Guatemala schwierig?", "Es gibt viel Verkehr, viele Motorräder und tiefe Schlaglöcher.", "es / viel Verkehr, viele Motorräder und tiefe Schlaglöcher / geben", "audio/tesla-frage-4.mp3"]
    ],
    frei: ["Würdest du in ein Auto ohne Fahrer steigen? Warum (nicht)?", "Wie kommst du jeden Tag zur Schule?", "Was ist im Verkehr in Guatemala am gefährlichsten?"]
  }
},
{
  id: "uno-guyana",
  datum: "2026-12-23",
  thema: "Eine Frau aus Guyana soll die UNO leiten",
  titel: "Eine Frau aus Guyana soll die UNO leiten – für zwei Monate",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Was weißt du über die UNO? Was glaubst du: Welche Rolle hat sie 1996 beim Frieden in Guatemala gespielt?",
  text: [
    "Wer spricht bald für 193 Länder? Antonio Guterres, der zehn Jahre lang **Generalsekretär** der Vereinten Nationen (UNO) war, hört Ende Dezember auf. Weil sich die Länder noch nicht auf eine **Nachfolgerin** oder einen Nachfolger **einigen** konnten, gibt es nun eine **Übergangslösung**.",
    "Ab Januar soll Catherine Pollard aus Guyana das **Amt** für zwei Monate **übernehmen**. Die Diplomatin arbeitet schon lange für die UNO. Sie wäre die erste Frau an der Spitze der Organisation. Der Sicherheitsrat hat sich für sie ausgesprochen, doch auch die Generalversammlung muss zustimmen.",
    "Wie es im März weitergeht, ist unklar. Kandidaten **vorschlagen** darf nur der Sicherheitsrat, in dem fünf Länder ein Veto haben: Sagt eines von ihnen Nein, geht die Suche weiter.",
    "Auch für Guatemala war die UNO wichtig: Vor 30 Jahren, am 29. Dezember 1996, endete hier der Bürgerkrieg mit einem **Friedensvertrag**. Die UNO hatte bei den Gesprächen vermittelt und kontrollierte danach, ob die Versprechen eingehalten wurden."
  ],
  wortschatz: [["der Generalsekretär, -e", "el secretario general"], ["das Amt, ¨-er", "el cargo"], ["die Nachfolgerin, -nen", "la sucesora"], ["übernehmen", "asumir, encargarse de"], ["sich einigen (auf + Akk.)", "ponerse de acuerdo"], ["vorschlagen", "proponer"], ["die Übergangslösung, -en", "la solución provisional"], ["der Friedensvertrag, ¨-e", "el acuerdo de paz"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze. Zwei Wörter passen nicht.", extra: ["Wochen", "Portugal"], s: [
      "Antonio Guterres war [zehn] Jahre lang Generalsekretär.",
      "Catherine Pollard kommt aus [Guyana].",
      "Sie soll das Amt für zwei [Monate] übernehmen.",
      "Auch die [Generalversammlung] muss zustimmen.",
      "Im Sicherheitsrat haben fünf Länder ein [Veto].",
      "Der Bürgerkrieg in Guatemala endete [1996]."] },
    { titel: "Wortschatz: Ergänze die neuen Sätze. Zwei Wörter passen nicht.", extra: ["Generalsekretär", "streiten"], s: [
      "Das [Amt] der Präsidentin ist sehr anstrengend.",
      "Wir können uns nicht auf einen Film [einigen].",
      "Ich möchte einen Ausflug nach Antigua [vorschlagen].",
      "Frau López geht. Ihre [Nachfolgerin] beginnt im Januar.",
      "Kannst du heute den Küchendienst [übernehmen]?",
      "Nach dem Krieg gab es einen [Friedensvertrag]."] }
  ]
},
{
  id: "kuerzester-tag",
  datum: "2026-12-22",
  thema: "Der kürzeste Tag des Jahres",
  titel: "Der kürzeste Tag des Jahres – und warum viele ihn feiern",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Wann geht im Dezember in Guatemala die Sonne auf und wann geht sie unter? Was glaubst du: Wie viele Stunden ist es an diesen Tagen in Berlin hell?",
  text: [
    "Am 21. Dezember war auf der **Nordhalbkugel** der kürzeste Tag des Jahres. In Berlin bleibt es dann nicht einmal acht Stunden hell, in Guatemala dagegen rund elf. Fachleute nennen diesen Tag **Wintersonnenwende**, denn danach werden die Tage langsam wieder länger.",
    "Weil das Licht nun zurückkommt, wird an vielen Orten gefeiert. Im ostdeutschen Goseck treffen sich Menschen an einer besonderen Anlage, um den **Sonnenuntergang** zu **beobachten**. Schon vor 7.000 Jahren hat man dort die Sonne studiert. In Lettland zieht man Holzklötze durch die Straßen und **verbrennt** sie danach. Das bedeutet: Man soll seine **Sorgen** **loslassen**.",
    "Im Iran heißt das Fest Yalda-Nacht. Am Abend kommen die Menschen zusammen, lesen **Gedichte** und essen Nüsse, Granatäpfel und Wassermelonen. Die rote Farbe der Früchte erinnert an den Sonnenaufgang.",
    "Auch in Guatemala spielte die Sonne schon früh eine wichtige Rolle: In Uaxactún im Petén bauten die Maya Tempel, mit deren Hilfe sie den Lauf der Sonne verfolgen konnten."
  ],
  wortschatz: [["die Nordhalbkugel, -n","el hemisferio norte"],["verbrennen","quemar"],["die Wintersonnenwende, -n","el solsticio de invierno"],["die Sorge, -n","la preocupación"],["der Sonnenuntergang, ¨-e","la puesta del sol"],["loslassen","soltar, dejar ir"],["beobachten","observar"],["das Gedicht, -e","el poema"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze. Zwei Wörter passen nicht.", extra: ["längste","Sonnenuntergang"], s: [
      "Auf der Nordhalbkugel ist der 21. Dezember der [kürzeste] Tag.",
      "In Goseck hat man schon vor [7.000] Jahren die Sonne studiert.",
      "In Lettland zieht man Holzklötze durch die [Straßen].",
      "In der Yalda-Nacht liest man im Iran [Gedichte].",
      "Die roten Früchte erinnern an den [Sonnenaufgang].",
      "In Uaxactún haben die [Maya] Tempel gebaut."] },
    { titel: "Wortschatz: Ergänze die neuen Sätze. Zwei Wörter passen nicht.", extra: ["Nordhalbkugel","gekocht"], s: [
      "Am Strand von Monterrico ist der [Sonnenuntergang] wunderschön.",
      "Meine Oma macht sich oft [Sorgen] um mich.",
      "Mit dem Fernglas kann man im Wald Vögel [beobachten].",
      "Für den Deutschunterricht lerne ich ein [Gedicht] auswendig.",
      "Halt das Seil fest! Du darfst es noch nicht [loslassen].",
      "Wir haben das alte Holz im Garten [verbrannt]."] }
  ]
},
{
  id: "schnee",
  datum: "2026-12-21",
  thema: "Rekord-Schnee in den Alpen",
  titel: "Rekord-Schnee in den Alpen – gute Zeiten für Skigebiete",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Hast du schon einmal echten Schnee gesehen? In Guatemala gibt es fast nie Schnee – nur auf hohen Vulkanen wie dem Tajumulco ist es nachts manchmal unter null Grad. Würdest du lieber Ferien am Strand oder im Schnee machen? Warum?",
  text: [
    "In den Alpen hat es in den letzten Wochen so stark **geschneit** wie lange nicht mehr. An vielen Orten liegt der Schnee inzwischen höher als einen Meter. Besonders die Schweiz meldet Rekordwerte: Einen so schneereichen November hat das Land seit 40 Jahren nicht erlebt. Auch in Österreich und Italien sind große Mengen Schnee gefallen.",
    "Für den **Tourismus** ist das eine gute Nachricht. Die **Pisten** sind in einem sehr guten Zustand, und in vielen **Skigebieten** kann man schon Ski fahren – sogar in den Bergen von Bayern und Baden-Württemberg. Die **Betreiber** der Skigebiete freuen sich noch aus einem anderen Grund: Sie müssen kaum **Kunstschnee** produzieren. Dieser Schnee wird mit Maschinen hergestellt, braucht viel Wasser und Strom und ist deshalb ziemlich teuer. In diesem Winter können die Firmen also Geld **sparen**.",
    "Wer dagegen auf weiße Weihnachten in ganz Deutschland hofft, wird wohl enttäuscht. Laut **Wetterexperten** bleibt es außerhalb der Berge nämlich zu warm. Dort wird an den Feiertagen deshalb wahrscheinlich kein Schnee liegen. Für uns in Guatemala ist so viel Schnee ohnehin kaum vorstellbar."
  ],
  wortschatz: [["schneien","nevar"],["der Tourismus","el turismo"],["die Piste, -n","la pista (de esquí)"],["das Skigebiet, -e","la estación de esquí"],["der Betreiber, -","el operador"],["der Kunstschnee","la nieve artificial"],["sparen","ahorrar"],["der Wetterexperte, -n","el meteorólogo"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze. Zwei Wörter passen nicht.", extra: ["Spanien","kalt"], s: [
      "In den Alpen liegt oft mehr als ein [Meter] Schnee.",
      "Seit [40] Jahren hatte die Schweiz nicht so viel Novemberschnee.",
      "Auch in Österreich und [Italien] hat es viel geschneit.",
      "Kunstschnee wird mit [Maschinen] hergestellt.",
      "Mit wenig Kunstschnee kann man Geld [sparen].",
      "Außerhalb der Berge ist es an Weihnachten zu [warm]."] },
    { titel: "Wortschatz: Ergänze in der richtigen Form. Zwei Wörter passen nicht.", extra: ["Strand","gelaufen"], s: [
      "Tikal ist sehr wichtig für den [Tourismus] in Guatemala.",
      "Mein Bruder [spart] jeden Monat Geld für ein Fahrrad.",
      "Die [Betreiber] des Kinos haben die Preise erhöht.",
      "Am Wochenende war die [Piste] sehr voll.",
      "Die [Wetterexperten] sagen für morgen Regen voraus.",
      "Gestern hat es in den Bergen [geschneit]."] }
  ],
  hoeren: {
    audio: "audio/schnee-hoertext.mp3",
    fragenAudio: "audio/schnee-fragen.mp3",
    transkript: [
      "Hallo und herzlich willkommen!",
      "Heute geht es um Schnee. Hast du schon einmal echten Schnee gesehen? In Guatemala ist das sehr selten. Nur ganz oben auf hohen Vulkanen wie dem Tajumulco ist es nachts manchmal kälter als null Grad.",
      "In Europa ist es jetzt anders. In den Alpen hat es in den letzten Wochen sehr viel geschneit. An vielen Orten liegt mehr als ein Meter Schnee. Die Schweiz sagt: So viel Schnee im November gab es seit vierzig Jahren nicht mehr. Auch in Österreich und Italien ist viel Schnee gefallen.",
      "Das ist eine gute Nachricht für die Skigebiete. Die Pisten sind sehr gut, und viele Menschen können schon jetzt Ski fahren.",
      "Die Skigebiete freuen sich noch aus einem anderen Grund. Sie brauchen fast keinen Kunstschnee. Kunstschnee machen Maschinen. Dafür braucht man viel Wasser und viel Strom. Das ist teuer. In diesem Winter sparen die Skigebiete also Geld.",
      "Aber nicht überall gibt es Schnee. In Deutschland ist es außerhalb der Berge zu warm. An Weihnachten liegt dort wahrscheinlich kein Schnee. Viele Kinder sind darüber ein bisschen traurig.",
      "Und du? Möchtest du lieber Ferien am Strand machen oder im Schnee?",
      "Das war's für heute. Danke fürs Zuhören und bis zum nächsten Mal!"
    ],
    fragen: [
      ["Wie viel Schnee liegt an vielen Orten in den Alpen?","An vielen Orten liegt mehr als ein Meter Schnee.","an vielen Orten / liegen / mehr als ein Meter Schnee","audio/schnee-frage-1.mp3"],
      ["Warum ist der Schnee gut für die Skigebiete?","Die Pisten sind sehr gut, und viele Menschen können schon Ski fahren.","die Pisten / sehr gut sein // viele Menschen / schon Ski fahren können","audio/schnee-frage-2.mp3"],
      ["Warum ist Kunstschnee teuer?","Man braucht viel Wasser und viel Strom.","man / viel Wasser und viel Strom / brauchen","audio/schnee-frage-3.mp3"],
      ["Gibt es an Weihnachten in ganz Deutschland Schnee?","Nein, außerhalb der Berge ist es zu warm.","nein / außerhalb der Berge / zu warm sein","audio/schnee-frage-4.mp3"]
    ],
    frei: ["Hast du schon einmal echten Schnee gesehen? Wo?","Möchtest du lieber Ferien am Strand oder im Schnee machen? Warum?","Wie ist das Wetter in Guatemala im Dezember?"]
  }
},
{
  id: "tiktok",
  datum: "2026-12-18",
  thema: "Milliardenstrafe für TikTok",
  titel: "Zu viel TikTok? EU verhängt Rekordstrafe",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Wie viele Stunden pro Tag bist du auf TikTok, Instagram oder YouTube? Welche Videos schauen Jugendliche in Guatemala dort am liebsten?",
  text: [
    "Viele Jugendliche – auch in Guatemala – verbringen jeden Tag Stunden mit TikTok. Genau das hält die EU-Kommission für ein Problem. Sie hat entschieden, dass die **Plattform** eine hohe **Strafe** zahlen muss: 1,9 Milliarden Euro, so viel wie noch nie.",
    "Warum so viel Geld? Nach Ansicht der Kommission kann die App **süchtig** machen, vor allem Kinder und junge Menschen. Wer TikTok öffnet, sieht einen endlosen Strom von kurzen Videos. Gleichzeitig speichert die App, welche Clips man mag oder oft anschaut. Ein **Algorithmus** zeigt dann immer mehr ähnliche **Inhalte** – manchmal auch traurige Videos über Einsamkeit.",
    "Das kann gefährlich sein. Laut der Kommission fühlen sich manche **Nutzer** nach vielen solchen Videos schlechter. Einige finden sogar ihren eigenen Körper hässlich.",
    "Schon im Februar hatte die EU der Plattform vorgeworfen, gegen ein europäisches **Gesetz** für digitale Dienste zu verstoßen. TikTok sieht das anders und will vor Gericht **klagen**. Ob die Strafe bleibt, ist also noch offen. Sicher ist nur: Die Frage, wie viel Zeit am Bildschirm gesund ist, betrifft uns alle."
  ],
  wortschatz: [["die Plattform, -en","la plataforma"],["die Strafe, -n","la multa, la sanción"],["süchtig","adicto/a"],["der Algorithmus, Algorithmen","el algoritmo"],["der Inhalt, -e","el contenido"],["der Nutzer, - / die Nutzerin, -nen","el usuario / la usuaria"],["das Gesetz, -e","la ley"],["klagen (gegen)","demandar (a)"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze die Informationen aus dem Text. Zwei Wörter passen nicht.", extra: ["Dollar","Lehrer"], s: [
      "Die EU-Kommission will, dass TikTok 1,9 Milliarden [Euro] zahlt.",
      "Die App kann vor allem [Kinder] und junge Menschen süchtig machen.",
      "TikTok speichert, welche Clips man mag oder oft [anschaut].",
      "Danach zeigt der Algorithmus immer mehr [ähnliche] Inhalte.",
      "Manche Nutzer finden dann ihren eigenen [Körper] hässlich.",
      "TikTok will gegen die Entscheidung vor [Gericht] klagen."] },
    { titel: "Wortschatz: Ergänze die Wörter aus der Tabelle in der richtigen Form. Zwei Wörter passen nicht.", extra: ["Bildschirm","gesund"], s: [
      "Meine Schwester ist fast [süchtig] nach ihrem Handy.",
      "YouTube ist eine beliebte [Plattform] für Musikvideos.",
      "Der [Algorithmus] weiß genau, welche Videos mir gefallen.",
      "Ein neues [Gesetz] soll Kinder im Internet besser schützen.",
      "Wer zu schnell fährt, muss eine [Strafe] zahlen.",
      "Instagram hat Millionen [Nutzer] in Lateinamerika."] }
  ],
  hoeren: {
    audio: "audio/tiktok-hoertext.mp3",
    fragenAudio: "audio/tiktok-fragen.mp3",
    transkript: [
      "Hallo und herzlich willkommen!",
      "Heute geht es um TikTok. Kennst du die App? Bestimmt! Viele Jugendliche, auch in Guatemala, sind jeden Tag stundenlang auf TikTok.",
      "Jetzt hat die EU-Kommission entschieden: TikTok muss eine Strafe zahlen. Und zwar eine sehr hohe Strafe: eins Komma neun Milliarden Euro. So eine hohe Strafe gab es noch nie.",
      "Warum so viel Geld? Die Kommission sagt: Die App kann süchtig machen. Vor allem Kinder und junge Menschen. Wenn du TikTok öffnest, siehst du kurze Videos. Ein Video nach dem anderen, ohne Ende.",
      "Die App speichert auch, welche Clips du magst und welche du oft anschaust. Ein Algorithmus zeigt dir dann immer mehr ähnliche Videos. Manchmal sind das auch traurige Videos, zum Beispiel über Einsamkeit.",
      "Das kann gefährlich sein. Manche Nutzer fühlen sich nach vielen solchen Videos schlechter. Einige finden sogar ihren eigenen Körper hässlich.",
      "Und was sagt TikTok? TikTok sieht das anders. Die Firma will vor Gericht klagen. Ob die Strafe bleibt, wissen wir also noch nicht.",
      "Eine Frage ist für uns alle wichtig: Wie viel Zeit am Bildschirm ist gesund? Wie viele Stunden bist du jeden Tag am Handy?",
      "Das war's für heute. Danke fürs Zuhören und bis zum nächsten Mal!"
    ],
    fragen: [
      ["Wie hoch ist die Strafe für TikTok?","Die Strafe für TikTok ist eins Komma neun Milliarden Euro.","die Strafe für TikTok / sein / eins Komma neun Milliarden Euro","audio/tiktok-frage-1.mp3"],
      ["Warum muss TikTok die Strafe zahlen?","Die App kann süchtig machen, vor allem Kinder und junge Menschen.","die App / süchtig machen können / vor allem Kinder und junge Menschen","audio/tiktok-frage-2.mp3"],
      ["Was macht der Algorithmus?","Der Algorithmus zeigt immer mehr ähnliche Videos.","der Algorithmus / zeigen / immer mehr ähnliche Videos","audio/tiktok-frage-3.mp3"],
      ["Was will TikTok jetzt machen?","TikTok will vor Gericht klagen.","TikTok / wollen / vor Gericht klagen","audio/tiktok-frage-4.mp3"]
    ],
    frei: ["Wie viele Stunden bist du jeden Tag auf TikTok, Instagram oder YouTube?","Welche Videos schaust du am liebsten?","Findest du die Strafe für TikTok richtig? Warum oder warum nicht?"]
  }
},
{
  id: "euro-voegel",
  datum: "2026-12-17",
  thema: "Vögel auf den neuen Euro-Scheinen",
  titel: "Vögel auf dem Geld – Europa bekommt neue Euro-Scheine",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Welcher Vogel gibt dem Geld in Guatemala seinen Namen? Warum ist er für das Land so wichtig? Was ist sonst noch auf euren Geldscheinen zu sehen?",
  text: [
    "Wer in Guatemala bezahlt, hat oft einen Vogel in der Hand: Die **Währung** heißt Quetzal, genau wie der berühmte Nationalvogel. Bald sollen auch in Europa Vögel auf dem Geld zu sehen sein. Die Europäische **Zentralbank** (EZB) in Frankfurt hat nämlich Entwürfe für neue Euro-**Banknoten** vorgestellt.",
    "Auf der **Vorderseite** jedes Scheins ist ein anderer Vogel **abgebildet**. Den 10-Euro-Schein schmückt zum Beispiel ein bunter Eisvogel, auf dem 50-Euro-Schein sieht man einen Weißstorch. Warum gerade Vögel? Nach Meinung der EZB stehen sie für **Freiheit**, denn sie fliegen einfach über alle Grenzen – so wie die Idee eines gemeinsamen Europas.",
    "Auf der **Rückseite** zeigen die Scheine wichtige Gebäude der EU. Das Europäische Parlament findet man etwa auf dem 5-Euro-Schein.",
    "Bis man mit dem neuen Geld einkaufen kann, dauert es allerdings noch: Gedruckt werden die Scheine erst in rund vier Jahren. Den Euro selbst gibt es seit 2002. Damals wurde er in zwölf Ländern **eingeführt**, heute bezahlen die Menschen in 21 Ländern damit."
  ],
  wortschatz: [["die Währung, -en","la moneda"],["die Vorderseite, -n","el anverso"],["die Zentralbank, -en","el banco central"],["die Rückseite, -n","el reverso"],["die Banknote, -n","el billete"],["die Freiheit, -en","la libertad"],["abbilden","representar (en imagen)"],["einführen","introducir"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze die Informationen aus dem Text. Zwei Wörter passen nicht.", extra: ["Adler","zwei"], s: [
      "Die Währung in Guatemala hat den gleichen Namen wie ein [Vogel].",
      "Auf dem 50-Euro-Schein sieht man einen [Weißstorch].",
      "Auf der Rückseite sind wichtige [Gebäude] der EU zu sehen.",
      "Die neuen Scheine werden erst in etwa [vier] Jahren gedruckt.",
      "Heute bezahlt man in [21] Ländern mit dem Euro."] },
    { titel: "Wortschatz: Ergänze die Wörter aus der Tabelle in der richtigen Form. Zwei Wörter passen nicht.", extra: ["Vorderseite","Grenze"], s: [
      "Der Quetzal ist die [Währung] von Guatemala.",
      "Im Supermarkt bezahle ich mit einer [Banknote] von 100 Quetzales.",
      "Die Hausaufgabe steht hinten, also auf der [Rückseite] des Blattes.",
      "Viele Jugendliche wünschen sich mehr [Freiheit] und weniger Regeln.",
      "Auf dem Plakat ist der Vulkan Agua [abgebildet].",
      "Unsere Schule möchte nächstes Jahr eine neue Uniform [einführen]."] }
  ],
  hoeren: {
    audio: "audio/euro-hoertext.mp3",
    fragenAudio: "audio/euro-fragen.mp3",
    transkript: [
      "Hallo und herzlich willkommen!",
      "Heute geht es um Geld. Und um Vögel. Klingt komisch? Hör gut zu.",
      "In Guatemala, in Mittelamerika, heißt das Geld „Quetzal“. Der Quetzal ist auch ein Vogel. Er ist der Nationalvogel von Guatemala. Wenn du dort bezahlst, hast du also oft einen Vogel in der Hand.",
      "Und jetzt kommen die Vögel auch nach Europa. Die Europäische Zentralbank, kurz EZB, ist in Frankfurt. Die EZB hat neue Euro-Scheine gezeigt. Noch sind es nur Entwürfe, also erste Ideen.",
      "Auf jedem Schein ist vorne ein anderer Vogel. Zwei Beispiele: Auf dem Zehn-Euro-Schein ist ein Eisvogel. Er ist sehr bunt. Auf dem Fünfzig-Euro-Schein ist ein Weißstorch.",
      "Warum gerade Vögel? Die EZB sagt: Vögel sind frei. Sie fliegen über alle Grenzen. Und das passt gut zu Europa. Denn Europa will gemeinsam sein, ohne Grenzen.",
      "Und was siehst du hinten auf den Scheinen? Dort sind wichtige Gebäude der EU. Auf dem Fünf-Euro-Schein ist zum Beispiel das Europäische Parlament.",
      "Aber Achtung: Mit dem neuen Geld kannst du noch nicht einkaufen. Das dauert noch ungefähr vier Jahre. Erst dann druckt man die neuen Scheine.",
      "Zum Schluss noch etwas zur Geschichte: Den Euro gibt es seit dem Jahr zweitausendzwei. Am Anfang hatten zwölf Länder den Euro. Heute sind es einundzwanzig Länder.",
      "Das war's für heute. Danke fürs Zuhören und bis zum nächsten Mal!"
    ],
    fragen: [
      ["Wie heißt das Geld in Guatemala?","Das Geld in Guatemala heißt Quetzal.","das Geld in Guatemala / heißen / Quetzal","audio/euro-frage-1.mp3"],
      ["Welcher Vogel ist auf dem Zehn-Euro-Schein?","Auf dem Zehn-Euro-Schein ist ein Eisvogel.","auf dem Zehn-Euro-Schein / sein / ein Eisvogel","audio/euro-frage-2.mp3"],
      ["Warum sind Vögel auf den neuen Scheinen?","Vögel sind frei und fliegen über alle Grenzen, so wie die Idee von Europa.","Vögel / frei sein / über alle Grenzen fliegen","audio/euro-frage-3.mp3"],
      ["Wann kann man mit dem neuen Geld einkaufen?","Man kann in ungefähr vier Jahren mit dem neuen Geld einkaufen.","man / können / in ungefähr vier Jahren / einkaufen","audio/euro-frage-4.mp3"]
    ],
    frei: ["Welcher Vogel soll auf deinem Lieblingsschein sein? Warum?"]
  }
},
{
  id: "el-nino",
  datum: "2026-12-16",
  thema: "El Niño bringt Dürre nach Guatemala",
  titel: "El Niño – wenn der Regen in Guatemala ausbleibt",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Hast du schon einmal von „El Niño“ gehört? Was passiert in Guatemala, wenn es in der Regenzeit zu wenig regnet? Wer hat dann Probleme?",
  text: [
    "Fast jeder in Guatemala hat den Namen schon einmal gehört: El Niño. Dahinter steckt ein natürliches **Wetterphänomen**, das etwa alle zwei bis sieben Jahre auftritt. Dabei wird das Meerwasser vor der **Küste** Südamerikas ungewöhnlich warm. Das klingt harmlos, verändert aber das Wetter in vielen Teilen der Welt.",
    "In diesem Jahr ist El Niño besonders stark. Während es in manchen Ländern kaum regnet, fällt in anderen viel zu viel Wasser. In Guatemala, Somalia und Indonesien herrscht eine **Dürre**: Weil der Regen fehlt, **vertrocknen** die Pflanzen auf den Feldern. Ganz anders sieht es in Ecuador, Peru und Chile aus. Dort gibt es heftige Regenfälle, die zu **Überschwemmungen** und **Erdrutschen** führen.",
    "Besonders hart trifft das Phänomen Länder, die ohnehin schon mit vielen Problemen kämpfen. Deshalb wollen die Regierungen Wetterextreme in Zukunft früher **erkennen**. So sollen **betroffene** Menschen schneller in Sicherheit gebracht werden.",
    "Übrigens: Der Name kommt aus dem Spanischen und bedeutet „der Junge“. Für viele Familien in Mittelamerika ist dieser „Junge“ allerdings alles andere als ein willkommener Gast."
  ],
  wortschatz: [["das Wetterphänomen, -e","el fenómeno meteorológico"],["die Küste, -n","la costa"],["die Dürre, -n","la sequía"],["vertrocknen","secarse"],["die Überschwemmung, -en","la inundación"],["der Erdrutsch, -e","el deslave"],["erkennen","reconocer, detectar"],["betroffen sein (von)","estar afectado/-a (por)"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze die Informationen aus dem Text. Zwei Wörter passen nicht.", extra: ["kalt","Mädchen"], s: [
      "El Niño tritt etwa alle zwei bis [sieben] Jahre auf.",
      "Das Meerwasser vor Südamerika wird ungewöhnlich [warm].",
      "In Guatemala fehlt der [Regen], deshalb vertrocknen die Pflanzen.",
      "In Ecuador, Peru und [Chile] gibt es Erdrutsche.",
      "Die Regierungen wollen Menschen schneller in [Sicherheit] bringen.",
      "Der Name El Niño bedeutet auf Deutsch „der [Junge]“."] },
    { titel: "Wortschatz: Ergänze die Wörter aus der Tabelle in der richtigen Form. Zwei Wörter passen nicht.", extra: ["erkennen","Wetterphänomen"], s: [
      "Nach drei Monaten ohne Regen gibt es eine schlimme [Dürre].",
      "Ohne Wasser [vertrocknen] die Maispflanzen auf dem Feld.",
      "Nach dem Regen blockiert ein [Erdrutsch] die Straße nach Antigua.",
      "In den Ferien fahren wir an die [Küste] nach Monterrico.",
      "Viele Familien sind von der Trockenheit [betroffen].",
      "Der Fluss ist zu voll. Jetzt gibt es eine [Überschwemmung] im Dorf."] }
  ]
},
{
  id: "wohnen",
  datum: "2026-12-15",
  thema: "Wohnen wird zu teuer",
  titel: "Wohnen wird zu teuer – braucht Deutschland neue Miet-Regeln?",
  quelle: "nachrichtenleicht.de (Deutschlandfunk), Dezember 2026",
  einstieg: "Wohnt deine Familie zur Miete oder in einer eigenen Wohnung? Was glaubst du: Wie viel kostet eine Wohnung in Guatemala-Stadt pro Monat?",
  text: [
    "In Deutschland besitzen viele Menschen keine eigene Wohnung. Sie wohnen zur **Miete** und zahlen jeden Monat Geld an einen **Vermieter**. Doch in vielen Städten sind die Mieten in den letzten Jahren stark gestiegen. Für viele Familien, Studierende und ältere Menschen ist eine Wohnung kaum noch bezahlbar – sie können sie sich nicht mehr **leisten**.",
    "Deshalb hat eine Kommission ein Jahr lang über neue Regeln diskutiert. In der Gruppe saßen **Mieter** und Vermieter, aber auch Fachleute von Gewerkschaften und Städten. Jetzt hat sie 30 Vorschläge vorgelegt.",
    "Zwei Beispiele: Vermieter, die zu hohe Mieten verlangen, sollen öfter eine **Geldstrafe** zahlen. Außerdem soll ein Vermieter einem Mieter nur dann **kündigen** dürfen, wenn er selbst in die Wohnung **einziehen** möchte. Wer aus der Wohnung lieber eine Ferienwohnung für Touristen machen will, darf dem Mieter nicht kündigen.",
    "Die Justizministerin Stefanie Hubig möchte auf Grundlage der Vorschläge ein neues Miet**gesetz** schreiben. Ob alle Ideen wirklich Gesetz werden, ist noch offen. Klar ist nur: Die Frage „Wo kann ich mir das Wohnen leisten?“ beschäftigt Millionen Menschen – nicht nur in Deutschland."
  ],
  wortschatz: [["die Miete, -n","el alquiler"],["kündigen","rescindir el contrato"],["der/die Mieter(in), -","el inquilino / la inquilina"],["die Geldstrafe, -n","la multa"],["der Vermieter, -","el arrendador"],["einziehen","mudarse (a)"],["sich etw. leisten können","poder permitirse algo"],["das Gesetz, -e","la ley"]],
  uebungen: [
    { titel: "Textverständnis: Ergänze die Informationen aus dem Text.", extra: [], s: [
      "In vielen deutschen Städten sind die Mieten stark [gestiegen].",
      "Die Kommission hat [ein Jahr] lang über neue Regeln diskutiert.",
      "Sie hat insgesamt [30] Vorschläge vorgelegt.",
      "Wer zu hohe Mieten verlangt, soll öfter eine [Geldstrafe] zahlen.",
      "Aus einer Mietwohnung eine [Ferienwohnung] zu machen, ist kein Grund für eine Kündigung.",
      "Die Justizministerin möchte ein neues [Mietgesetz] schreiben."] },
    { titel: "Wortschatz: Ergänze die Wörter aus der Tabelle in der richtigen Form.", extra: [], s: [
      "Meine Eltern zahlen jeden Monat 4.000 Quetzales [Miete].",
      "Das Haus gehört dem [Vermieter].",
      "Mit meinem Taschengeld kann ich mir kein neues Handy [leisten].",
      "Nächste Woche [ziehen] wir in unsere neue Wohnung ein.",
      "Wer zu schnell fährt, muss eine [Geldstrafe] zahlen."] }
  ]
}
];
