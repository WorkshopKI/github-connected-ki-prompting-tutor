/* ── Neue Module für den 3-Tage-Kurs ──
 * Gehören wie alle Module zu keinem bestimmten Kurs; den Tag legt der Fahrplan fest (`tage.ts` je Kurs).
 * Je Modul: Ziel, Kernpunkte, Prompts, Übung, jeweils mit Plan B ohne Abo. Tool-Stand 29.11.2026:
 * docs/specs/2026-11-29-kurs-intensiv-tools.md (Zahlen dort mit Quellen; hier nur, was im Kurs zählt).
 *   Tag 2 (S4): bilder-gezielt (mit BildPromptBaukasten), video, musik-und-stimme
 *   Tag 3 (S5): notebooklm (statt spezifizieren, Nachtrag 30.11.2026), mini-app, automatisieren (optional, n8n-Vorführung), projekt (mit ProjektSteckbrief), transfer
 * Links kursneutral als „/kurs/…“ (siehe `kursLink`). Kurs-Übungen zu den Modulen: uebungen.ts.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.6)
 */
import type { KursModul } from "./lernpfad";

const MODULE_TAG2: KursModul[] = [
  {
    id: "bilder-gezielt",
    disziplin: "fragen",
    titel: "Bilder gezielt beschreiben",
    dauer: "25 Min",
    ziel: "Du steuerst Licht, Farbe, Stimmung und Bildaufbau bewusst und kommst mit wenigen Versuchen zu dem Bild, das du brauchst.",
    kernpunkte: [
      "Die vier S (Subjekt, Szene, Setting, Stil) legen fest, was zu sehen ist. Vier weitere Angaben legen fest, wie es wirkt.",
      "Licht: Tageszeit und Lichtquelle, z. B. weiches Morgenlicht, Gegenlicht, Kerzenschein, Studiolicht.",
      "Farbe: Palette und Sättigung, z. B. gedeckte Erdtöne, kräftige Grundfarben, Schwarz-Weiß.",
      "Stimmung: was man beim Ansehen fühlen soll, z. B. ruhig, festlich, geheimnisvoll.",
      "Komposition: Perspektive, Ausschnitt und Format, z. B. Vogelperspektive, Nahaufnahme, Querformat 16:9, freier Platz für Text.",
      "Text im Bild gelingt mit ChatGPT Bilder und Ideogram am besten. Den Wortlaut in Anführungszeichen setzen und danach jedes Wort prüfen.",
      "Ohne Abo: Gemini mit Google-Konto, Bing Image Creator mit privatem Microsoft-Konto (15 schnelle Bilder am Tag, nur privat). Für den Beruf: Adobe Firefly.",
      "Keine echten Personen, Marken oder Stile lebender Künstlerinnen und Künstler nachbauen lassen.",
    ],
    prompts: [
      {
        titel: "Alle acht Bausteine",
        text: "Ein kleines Café an einer Straßenecke, Menschen sitzen draußen mit Decken und heißen Getränken. Altstadt im Herbst, Kopfsteinpflaster, bunte Blätter. Stil: Aquarell-Illustration. Licht: tief stehende Nachmittagssonne, lange Schatten. Farben: warme Orange- und Brauntöne, wenig Blau. Stimmung: gemütlich, einladend. Bildaufbau: leicht von oben, Querformat 3:2, oben frei für den Schriftzug „Herbstfest am 12. Oktober“.",
      },
      {
        titel: "Nur einen Baustein ändern",
        text: "Behalte alles bei und ändere nur das Licht: Abenddämmerung, die Lichterketten am Café leuchten.",
        hinweis: "Immer nur einen Baustein ändern. Dann siehst du, was er bewirkt.",
      },
      {
        titel: "Ein Vorbild beschreiben lassen",
        text: "Beschreibe dieses Bild so genau, dass jemand es nachbauen kann: Subjekt, Szene, Setting, Stil, Licht, Farben, Stimmung und Bildaufbau. Gib die Beschreibung als einen Absatz aus, den ich als Bild-Prompt verwenden kann.",
        hinweis: "Dazu ein Foto hochladen, das dir gefällt, ohne erkennbare Personen.",
      },
    ],
    uebung: { aufgabe: "Bau im Baukasten einen Prompt für ein Bild, das du wirklich brauchst: Einladung, Plakat oder Titelbild. Erzeuge danach zwei Varianten, in denen du nur das Licht oder nur den Bildaufbau änderst." },
    mehr: [{ label: "Bild-Tools im Tool-Atlas", link: "/kurs/tools?k=bild" }],
    werkzeug: "bild-prompt",
  },
  {
    id: "video",
    disziplin: "anwenden",
    titel: "Video aus Text und Bild",
    dauer: "25 Min",
    ziel: "Du erzeugst kurze Clips aus einer Beschreibung oder einem Standbild und steuerst Kamera, Bewegung und Dauer.",
    kernpunkte: [
      "Text zu Video: Du beschreibst Szene, Handlung und Kamera. Bild zu Video: Du lädst ein Standbild hoch und beschreibst nur die Bewegung, dann bleiben Figuren und Stil gleich.",
      "Kamera: Totale, Nahaufnahme, langsame Kamerafahrt, Schwenk, Drohnenflug. Bewegung: Was bewegt sich, wie schnell?",
      "Dauer: Ein Clip ist meist 5 bis 10 Sekunden lang. Längere Filme entstehen aus mehreren Clips, die du zusammenschneidest.",
      "Ton: Google Flow erzeugt Geräusche und Sprache mit. Gesprochenen Text in Anführungszeichen setzen.",
      "Mit Google-Konto (ab 18): Google Flow, 50 Gratis-Credits am Tag, das reicht für etwa fünf Clips à 10 Sekunden in 360p. Ohne Google-Konto: Kling (mit Wasserzeichen, Anbieter in China) oder Runway (125 Credits einmalig).",
      "ChatGPT und Claude erzeugen keine Videos, Sora ist eingestellt. Beide helfen aber beim Drehbuch und beim Video-Prompt.",
      "Realistische KI-Videos von Menschen, Orten oder Ereignissen müssen als KI-erzeugt erkennbar sein (Art. 50 KI-Verordnung). Echte Personen nur mit Einwilligung.",
    ],
    erklaert: ["kennzeichnung"],
    prompts: [
      {
        titel: "Text zu Video",
        text: "Nahaufnahme: Eine Bäckerin zieht frühmorgens ein Blech mit dampfenden Brötchen aus dem Ofen und lächelt. Warmes, gelbliches Licht, Mehlstaub in der Luft. Die Kamera fährt langsam von links nach rechts. Ton: leises Knistern des Ofens, ein Radio in der Ferne. Querformat, 8 Sekunden.",
      },
      {
        titel: "Bild zu Video",
        text: "Die Szene bleibt, wie sie ist. Nur die Blätter fallen langsam, die Lichterketten flackern leicht, und die Kamera fährt sehr langsam heran. Keine neuen Personen, kein Text.",
        hinweis: "Dazu ein Standbild hochladen, etwa dein Bild aus „Bilder gezielt beschreiben“.",
      },
      {
        titel: "Video-Prompts vorbereiten lassen",
        text: "Ich will mit einem Video-Generator einen Clip von 8 Sekunden für {Zweck} erzeugen. Schlag mir drei ganz unterschiedliche Szenen vor. Schreib für jede einen Video-Prompt mit Kamera, Bewegung, Licht und Ton, höchstens 60 Wörter.",
        hinweis: "In ChatGPT oder Claude; den besten Vorschlag dann im Video-Tool einfügen.",
      },
    ],
    uebung: { aufgabe: "Mach aus deinem Bild aus „Bilder gezielt beschreiben“ einen Clip: einmal als Text zu Video, einmal als Bild zu Video. Was bleibt bei Bild zu Video stabiler?" },
    mehr: [
      { label: "Video-Tools im Tool-Atlas", link: "/kurs/tools?k=video" },
      { label: "Kennzeichnung und Recht", link: "/kurs/grenzen-und-recht" },
    ],
  },
  {
    id: "musik-und-stimme",
    disziplin: "anwenden",
    titel: "Musik und Stimme",
    dauer: "20 Min",
    ziel: "Du lässt einen Song mit Text und Gesang entstehen, erzeugst eine Vorlesestimme und weißt, was du mit dem Ergebnis machen darfst.",
    kernpunkte: [
      "Arbeitsteilung: Den Songtext schreibst du mit ChatGPT oder Claude. Die Musik erzeugt ein eigener Generator, ChatGPT und Claude können das nicht.",
      "Suno: 50 Gratis-Credits am Tag. Im Gratistarif gibt es seit 03.09.2026 keinen Download und keine kommerzielle Nutzung; anhören und teilen geht per Link.",
      "Mit Google-Konto (ab 18): die Gemini-App mit Lyria 3.5. Dort lädst du den Song als MP3 oder als MP4 mit Cover herunter. Die Tracks tragen ein unsichtbares SynthID-Wasserzeichen.",
      "Stil beschreiben statt Namen nennen: Genre, Tempo, Instrumente, Stimme, Stimmung, z. B. „ruhiger Akustik-Pop, Gitarre und Klavier, warme Frauenstimme“.",
      "Stimme: ElevenLabs liest Texte mit natürlichen Stimmen vor, gratis etwa 10 Minuten im Monat, nicht kommerziell. Einen Podcast aus eigenen Unterlagen macht NotebookLM (Audio-Überblick auf Deutsch, Google-Konto).",
      "Rechte: Das LG München I hat am 31.07.2026 entschieden, dass Suno mit dem Training auf GEMA-Repertoire Urheberrechte verletzt (nicht rechtskräftig). Vor einer Veröffentlichung die Bedingungen des Tools lesen.",
      "Keine fremden Stimmen klonen. Die eigene Stimme nur hochladen, wenn du weißt, wo sie gespeichert wird.",
    ],
    prompts: [
      {
        titel: "Songtext mit Stilbeschreibung",
        text: "Schreib einen Songtext auf Deutsch über {Thema} für {Anlass}. Aufbau: Strophe, Refrain, Strophe, Refrain. Der Refrain soll sich leicht mitsingen lassen, höchstens vier Zeilen. Gib dazu eine Stilbeschreibung für einen Musikgenerator in höchstens 15 Wörtern (Genre, Tempo, Instrumente, Stimme), ohne Namen echter Künstler.",
      },
      {
        titel: "Text zum Vorlesen",
        text: "Mach aus diesem Text ein Skript zum Vorlesen, höchstens eine Minute. Kurze Sätze, keine Klammern, Zahlen ausgeschrieben, Pausen mit „…“ markiert.\n\n{Text}",
        hinweis: "Das Skript dann in ElevenLabs einfügen und eine Stimme wählen.",
      },
    ],
    uebung: { aufgabe: "Schreib mit ChatGPT oder Claude einen Refrain für ein Geburtstagslied. Erzeuge in Suno oder der Gemini-App zwei Versionen, die sich nur im Stil unterscheiden." },
    mehr: [{ label: "Musik- und Stimm-Tools im Tool-Atlas", link: "/kurs/tools?k=musik-stimme" }],
  },
];

const MODULE_TAG3: KursModul[] = [
  {
    id: "notebooklm",
    disziplin: "anwenden",
    titel: "NotebookLM: Fragen an eigene Unterlagen",
    dauer: "20 Min",
    ziel: "Du lädst eigene Unterlagen in NotebookLM, bekommst Antworten mit Belegen und machst daraus einen Audio-Überblick, eine Mindmap oder ein Quiz.",
    kernpunkte: [
      "NotebookLM (Google) antwortet aus den Quellen, die du in ein Notizbuch lädst: PDFs, Websites, YouTube-Videos, Google-Dokumente oder eingefügter Text.",
      "Zu jeder Aussage steht eine Belegnummer. Ein Klick zeigt die Stelle in der Quelle. Das macht Antworten prüfbar, ersetzt das Prüfen aber nicht: Auch NotebookLM kann verkürzen oder falsch zusammenfassen.",
      "Was nicht in den Quellen steht, weiß NotebookLM nicht. „Steht nicht drin“ ist dann die richtige Antwort, frag ausdrücklich danach.",
      "Das Studio macht aus denselben Quellen einen Audio-Überblick (Gespräch zweier Stimmen, auch auf Deutsch), einen Video-Überblick, eine Mindmap, Lernkarten oder ein Quiz. Unter „Anpassen“ legst du Zielgruppe und Schwerpunkt fest.",
      "Gratis mit Google-Konto: 100 Notizbücher mit je 50 Quellen. Audio- und Video-Überblicke haben ein Tageslimit, darum erst im Chat prüfen, dann erzeugen.",
      "Gut für: lange Unterlagen verstehen, mehrere Dokumente vergleichen, Prüfungen vorbereiten, Material für dein Projekt sammeln.",
      "Keine vertraulichen Unterlagen ins private Konto. Für Dienstliches nur, wenn deine Organisation NotebookLM freigegeben hat.",
    ],
    prompts: [
      {
        titel: "Belegte Antwort",
        text: "{Frage}\nAntworte nur aus den Quellen und nenne zu jeder Aussage die Stelle. Wenn die Quellen dazu nichts sagen, schreib das ausdrücklich.",
        hinweis: "Im Chat des Notizbuchs. Danach zwei Belege anklicken und die Stelle lesen.",
      },
      {
        titel: "Quellen vergleichen",
        text: "Wo sagen die Quellen zu {Thema} Unterschiedliches? Stell es in einer Tabelle gegenüber: Quelle, Aussage, Stelle. Markiere, was nur in einer Quelle steht.",
      },
      {
        titel: "Audio-Überblick anpassen",
        text: "Zielgruppe: {wer, mit welchem Vorwissen}.\nSchwerpunkt: {was sie danach wissen oder tun können sollen}.\nSprache: einfach, Fachwörter beim ersten Vorkommen erklären.\nWeglassen: {was nicht wichtig ist}.",
        hinweis: "Im Studio beim Audio-Überblick auf „Anpassen“, Sprache Deutsch, Länge „Kürzer“.",
      },
      {
        titel: "Abfragen lassen",
        text: "Stell mir fünf Verständnisfragen zu den Quellen, eine nach der anderen. Sag mir nach jeder Antwort, ob sie stimmt, und zeig die Stelle.",
      },
    ],
    uebung: { aufgabe: "Leg ein Notizbuch zu einem Thema an, das dich gerade beschäftigt, etwa für dein Projekt: zwei bis drei Quellen, drei Fragen, zwei Belege nachgelesen. Erzeuge dann einen Audio-Überblick oder eine Mindmap und prüf eine Aussage daraus an der Quelle." },
    mehr: [{ label: "Recherche-Tools im Tool-Atlas", link: "/kurs/tools?k=recherche" }],
  },
  {
    id: "mini-app",
    disziplin: "spezifizieren",
    titel: "Eine Mini-App bauen",
    dauer: "35 Min",
    ziel: "Du beschreibst eine kleine Web-App so genau, dass ein App-Baukasten sie mit wenigen Aufträgen baut, und prüfst sie, bevor jemand sie nutzt.",
    kernpunkte: [
      "App-Baukästen wie Lovable bauen aus einer Beschreibung eine Web-App: Oberfläche, Logik, auf Wunsch Datenbank und Login. Du sprichst mit ihnen wie mit einem Chatbot.",
      "Erst spezifizieren, dann bauen: Zweck, Zielgruppe, drei bis fünf Funktionen, Aussehen und „fertig, wenn …“. Ein vollständiger erster Auftrag spart Credits.",
      "Lovable gratis: 5 Credits am Tag, höchstens 30 im Monat. Jeder Auftrag kostet Credits, darum Änderungen sammeln und gebündelt schicken.",
      "Alternativen: Claude Artifacts (direkt im Claude-Chat, auch im Gratistarif) und Google AI Studio Build (gratis mit privatem Google-Konto, bis zu zwei Apps online).",
      "Klein anfangen: eine Seite, die eine Sache gut macht, z. B. Rechner, Checkliste, Quiz, Schichtplan für den Verein.",
      "Grenzen im Kurs: keine echten Personendaten, keine Logins mit echten Passwörtern, keine Zahlungen. Eine App, die andere nutzen, braucht Prüfung und eine verantwortliche Person.",
    ],
    prompts: [
      {
        titel: "Auftrag vorher schärfen",
        text: "Ich will eine kleine Web-App bauen lassen: {Idee}. Stell mir fünf Rückfragen, die eine Entwicklerin stellen würde. Schreib danach aus meinen Antworten einen Auftrag mit Zweck, Funktionen, Aussehen und „fertig, wenn …“, höchstens 150 Wörter.",
        hinweis: "In ChatGPT oder Claude vorbereiten, erst dann im App-Baukasten einfügen. Das spart Credits.",
      },
      {
        titel: "Erster Auftrag an den App-Baukasten",
        text: "Baue eine Web-App „{Name}“ für {Zielgruppe}.\nZweck: {wofür, in einem Satz}\nFunktionen:\n1. {Funktion}\n2. {Funktion}\n3. {Funktion}\nAussehen: schlicht, große Schrift, gut auf dem Handy bedienbar.\nDaten: nur Beispieldaten, keine Anmeldung.\nFertig, wenn: {prüfbar, z. B. „ich kann einen Eintrag anlegen, abhaken und löschen“}",
      },
      {
        titel: "Änderungen bündeln",
        text: "Bitte drei Änderungen in einem Schritt:\n1. {Änderung}\n2. {Änderung}\n3. {Änderung}\nÄndere sonst nichts. Sag mir danach, wie ich jede Änderung prüfen kann.",
      },
    ],
    uebung: { aufgabe: "Bau eine Mini-App für eine kleine Aufgabe aus deinem Alltag: erst den Auftrag mit ChatGPT oder Claude schärfen, dann in Lovable, Claude Artifacts oder Google AI Studio bauen lassen. Höchstens drei Änderungsrunden." },
    mehr: [
      { label: "App-Bau-Tools im Tool-Atlas", link: "/kurs/tools?k=app-bau" },
      { label: "Spezifizieren: große Aufgaben zerlegen", link: "/kurs/spezifizieren" },
    ],
  },
  {
    id: "automatisieren",
    disziplin: "spezifizieren",
    titel: "Abläufe automatisieren",
    dauer: "15 Min",
    ziel: "Du unterscheidest einen festen Ablauf (Workflow) von einem Agenten und weißt, wann sich eine Automatisierung lohnt.",
    kernpunkte: [
      "Workflow: feste Schritte, die immer gleich laufen, z. B. neue Mail mit Rechnung → KI liest Betrag und Datum → Zeile in der Tabelle. Vorhersehbar und gut prüfbar.",
      "Agent: bekommt ein Ziel und wählt die Schritte selbst. Flexibel, aber schwerer zu kontrollieren.",
      "Faustregel: Was jedes Mal gleich abläuft, wird ein Workflow. Was jedes Mal anders ist, bleibt beim Menschen oder geht an einen Agenten mit Freigabe.",
      "n8n (Anbieter aus Deutschland) verbindet Apps im Baukasten: Auslöser, KI-Schritt, Aktion. Selbst betrieben kostenlos, in der Cloud ab 20 € im Monat. Die Einrichtung braucht API-Schlüssel, darum im Kurs nur als Vorführung.",
      "Es lohnt sich, wenn die Aufgabe häufig, gleichförmig und gut prüfbar ist. Vor alles, was nach außen geht, gehört ein Prüfschritt durch einen Menschen.",
      "Jede verbundene App ist ein Datenfluss: Speicherort und Auftragsverarbeitung klären, bevor echte Daten fließen.",
    ],
    optionalHinweis: "Vorführung; entfällt bei Zeitmangel. Die Kernpunkte lassen sich nachlesen.",
    prompts: [
      {
        titel: "Eine Automatisierung planen",
        text: "Ich erledige jede Woche diese Aufgabe: {Beschreibung}. Zerleg sie in Schritte und markiere jeden Schritt: immer gleich (automatisierbar), braucht Urteil (Mensch) oder braucht KI. Schlag einen Workflow mit Auslöser, Schritten und einem Prüfschritt durch einen Menschen vor. Nenne die Daten, die dabei fließen.",
      },
    ],
    uebung: { aufgabe: "Nimm eine wiederkehrende Aufgabe und lass sie mit dem Prompt zerlegen. Welche Schritte würdest du automatisieren, welche bewusst nicht?" },
    mehr: [{ label: "Agenten und Automatisierung im Tool-Atlas", link: "/kurs/tools?k=agenten" }],
  },
  {
    id: "projekt",
    disziplin: "anwenden",
    titel: "Projekt-Steckbrief",
    dauer: "20 Min",
    ziel: "Du planst ein eigenes KI-Vorhaben auf einer Seite: Problem, Ziel, Werkzeuge, Ablauf, Prüfung, Risiken und nächste Schritte.",
    kernpunkte: [
      "Ein gutes KI-Projekt löst ein echtes, wiederkehrendes Problem. „Wir sollten mal was mit KI machen“ ist noch kein Projekt.",
      "Der Ablauf Eingabe → KI → Ergebnis zeigt, wo Daten hineingehen und wo ein Mensch prüft.",
      "Prüfung und Risiken gehören in den Plan, nicht ans Ende: Wer prüft was, welche Daten dürfen in welches Tool?",
      "Klein starten: ein Team, ein Ablauf, zwei Wochen Testlauf, dann auswerten.",
      "Der Steckbrief speichert im Browser dieses PCs. Zum Mitnehmen drucken oder als PDF speichern.",
    ],
    prompts: [
      {
        titel: "Steckbrief gegenlesen lassen",
        text: "Hier ist der Steckbrief für mein KI-Projekt. Prüf ihn wie eine kritische Kollegin: Ist das Problem klar? Ist das Ziel messbar? Wo fehlen Prüfschritte oder Datenschutz? Nenne die drei größten Schwächen und je einen Vorschlag.\n\n{Steckbrief}",
      },
    ],
    uebung: { aufgabe: "Füll den Steckbrief für dein Projekt aus. In der Projektphase baust du daraus einen ersten Prototyp und stellst ihn in drei Minuten vor.", link: "/kurs/gruppen#projektphase", linkLabel: "Zur Projektphase" },
    werkzeug: "steckbrief",
  },
  {
    id: "transfer",
    disziplin: "anwenden",
    titel: "Meine nächsten 30 Tage",
    dauer: "30 Min",
    ziel: "Du nimmst drei konkrete Vorhaben, eine eigene Regel und einen festen Termin mit, damit das Gelernte im Alltag ankommt.",
    kernpunkte: [
      "Was in den ersten Wochen nach dem Kurs nicht genutzt wird, ist schnell vergessen. Drei kleine Vorhaben schlagen einen großen Plan.",
      "Gute Vorhaben sind konkret und wiederkehrend: „Protokolle der Teamrunde mit meinem ACTA-Prompt“ statt „mehr KI nutzen“.",
      "Eine eigene Regel schützt dich, z. B. „Zahlen und Zitate prüfe ich immer an der Quelle“ oder „Kundendaten nur im freigegebenen Tool“.",
      "Ein Termin in 30 Tagen im Kalender: Was hat sich bewährt, was nicht? Welche Vorlage behältst du?",
      "Dranbleiben: Lern-App, Prompt-Vorlagen, Tool-Atlas und Spickzettel bleiben online. Modelle und Tools ändern sich monatlich, den Stand zeigt „Aktuelle Modelle“.",
    ],
    prompts: [
      {
        titel: "Vorhaben finden",
        text: "Ich arbeite als {Beruf} und habe drei Tage KI-Kurs hinter mir: Prompting mit ACTA, Recherche, Bilder, eigene Assistenten, Agenten. Schlag mir zehn konkrete, wiederkehrende Aufgaben aus meinem Alltag vor, bei denen KI mir in den nächsten 30 Tagen Zeit sparen kann. Je Aufgabe: geschätzte Zeitersparnis pro Woche und ein Risiko, auf das ich achten muss.",
      },
    ],
    mehr: [
      { label: "Spickzettel zum Ausdrucken", link: "/kurs/spickzettel" },
      { label: "Kursskript", link: "/kurs/skript" },
    ],
    werkzeug: "transfer",
  },
];

export const KURS_MODULE_ERWEITERT: KursModul[] = [...MODULE_TAG2, ...MODULE_TAG3];
