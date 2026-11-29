/* ── Neue Module für den 3-Tage-Kurs ──
 * Gehören wie alle Module zu keinem bestimmten Kurs; den Tag legt der Fahrplan fest (`tage.ts` je Kurs).
 * Je Modul: Ziel, Kernpunkte, Prompts, Übung, jeweils mit Plan B ohne Abo. Tool-Stand 29.11.2026:
 * docs/specs/2026-11-29-kurs-intensiv-tools.md (Zahlen dort mit Quellen; hier nur, was im Kurs zählt).
 *   Tag 2 (S4): bilder-gezielt (mit BildPromptBaukasten), video, musik-und-stimme
 *   Tag 3 (S5): mini-app, automatisieren (optional, n8n-Vorführung), projekt (mit ProjektSteckbrief), transfer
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

export const KURS_MODULE_ERWEITERT: KursModul[] = [...MODULE_TAG2];
