/* ── Tool-Atlas für beide Kurse ──
 * Je Tool: Kategorie, Anbieter und Sitz, Gratis-Umfang, günstigstes Abo, ob ein Konto nötig ist,
 * wofür gut, Nutzungsrechte, Link und an welchen Kurstagen es vorkommt.
 * Daten aus docs/specs/2026-11-29-kurs-intensiv-tools.md (Quellen dort); was dort ungeklärt ist, steht als
 * „ohne feste Zahl“. Monatlich prüfen wie stand.ts (dort Modelle und Neuigkeiten).
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.7)
 */
import type { KursId } from "./kurse";

export const TOOL_STAND_DATUM = "29.11.2026";

export type ToolKategorie =
  | "text"
  | "recherche"
  | "bild"
  | "video"
  | "musik-stimme"
  | "praesentation"
  | "app-bau"
  | "assistenten"
  | "agenten";

export const TOOL_KATEGORIE_LABEL: Record<ToolKategorie, string> = {
  text: "Text",
  recherche: "Recherche",
  bild: "Bild",
  video: "Video",
  "musik-stimme": "Musik und Stimme",
  praesentation: "Präsentation",
  "app-bau": "App-Bau",
  assistenten: "Assistenten",
  agenten: "Agenten und Automatisierung",
};

export const TOOL_KATEGORIEN = Object.keys(TOOL_KATEGORIE_LABEL) as ToolKategorie[];

export type ToolKonto = "keins" | "eigenes" | "google" | "microsoft";

export const KONTO_LABEL: Record<ToolKonto, string> = {
  keins: "ohne Konto",
  eigenes: "eigenes Konto",
  google: "Google-Konto",
  microsoft: "privates Microsoft-Konto",
};

export interface AtlasTool {
  name: string;
  kategorie: ToolKategorie;
  anbieter: string;
  /** Sitz des Anbieters, z. B. „USA“ oder „Frankreich (EU)“. */
  sitz: string;
  /** Was ohne Abo geht; „ohne feste Zahl“, wenn der Anbieter kein Limit nennt. */
  gratis: string;
  /** Günstigstes Abo mit Preis, falls es eins gibt. */
  abo?: string;
  konto: ToolKonto;
  /** Nur ab 18 Jahren. */
  ab18?: boolean;
  wofuer: string;
  /** Nutzungsrechte und Kennzeichnung, z. B. „Gratis nur privat, kein Download“. */
  rechte?: string;
  /** Wichtige Änderung oder Stolperstein. */
  hinweis?: string;
  url: string;
  /** In welchem Kurs an welchem Tag. */
  kurstage: Partial<Record<KursId, number[]>>;
}

export const TOOL_ATLAS: AtlasTool[] = [
  /* ── Text ── */
  {
    name: "ChatGPT", kategorie: "text", anbieter: "OpenAI", sitz: "USA", konto: "eigenes",
    gratis: "mit Werbung und Tageslimit (ohne feste Zahl); Training ist standardmäßig an",
    abo: "Go 8 €/Monat, Plus 23 €/Monat (DE)",
    wofuer: "Allrounder: Texte, Bilder, Sprachmodus, Agent „Work“",
    url: "https://chatgpt.com", kurstage: { "mit-ki-arbeiten": [1, 2], intensiv: [1, 2, 3] },
  },
  {
    name: "Claude", kategorie: "text", anbieter: "Anthropic", sitz: "USA", konto: "eigenes",
    gratis: "mit Tageslimit (ohne feste Zahl), Projekte und Artifacts inklusive",
    abo: "Pro (Preis nicht geprüft)",
    wofuer: "lange Texte, Analysen, Programmieren; erzeugt keine Fotos",
    url: "https://claude.ai", kurstage: { "mit-ki-arbeiten": [1, 2], intensiv: [1, 2, 3] },
  },
  {
    name: "Gemini", kategorie: "text", anbieter: "Google", sitz: "USA", konto: "google",
    gratis: "mit „Standard limits“ (ohne feste Zahl)",
    abo: "Google AI Plus 4,99 €/Monat (DE)",
    wofuer: "in Google-Dienste eingebunden; Bilder, Musik, im Abo Video",
    url: "https://gemini.google.com", kurstage: { "mit-ki-arbeiten": [1], intensiv: [1, 2] },
  },
  {
    name: "Mistral Vibe", kategorie: "text", anbieter: "Mistral AI", sitz: "Frankreich (EU)", konto: "eigenes",
    gratis: "Chat, Websuche, einfache Aufgaben (ohne feste Zahl)",
    abo: "Pro 14,99 $ bzw. 17,99 € (Angaben widersprüchlich)",
    wofuer: "europäische Alternative mit Work-Modus für Büroaufgaben",
    hinweis: "Hieß bis 28.05.2026 „Le Chat“.",
    url: "https://chat.mistral.ai", kurstage: { "mit-ki-arbeiten": [1], intensiv: [1] },
  },

  /* ── Recherche ── */
  {
    name: "Perplexity", kategorie: "recherche", anbieter: "Perplexity AI", sitz: "USA", konto: "keins",
    gratis: "Basissuche ohne festes Limit, 3 Pro-Suchen am Tag, 1 Research-Anfrage im Monat",
    abo: "Pro 20 $/Monat",
    wofuer: "Antworten mit Quellenangaben zum Nachprüfen",
    url: "https://www.perplexity.ai", kurstage: { "mit-ki-arbeiten": [1], intensiv: [1] },
  },
  {
    name: "NotebookLM", kategorie: "recherche", anbieter: "Google", sitz: "USA", konto: "google",
    gratis: "100 Notebooks mit je 50 Quellen; Audio- und Video-Überblicke mit Tageslimit (laut Hilfe je 3)",
    abo: "über Google AI Plus 4,99 €/Monat",
    wofuer: "eigene Unterlagen als Podcast, Erklärvideo oder Folien zusammenfassen; Audio-Überblick auf Deutsch",
    url: "https://notebooklm.google", kurstage: { "mit-ki-arbeiten": [2], intensiv: [1, 2, 3] },
  },
  {
    name: "Elicit", kategorie: "recherche", anbieter: "Elicit Research", sitz: "USA", konto: "google",
    gratis: "Suche in über 138 Mio. Fachartikeln, Zusammenfassungen und Chat ohne Limit",
    abo: "Pro 49 $/Monat bei Jahreszahlung",
    wofuer: "Studienlage zu einer Frage schnell überblicken",
    url: "https://elicit.com", kurstage: {},
  },
  {
    name: "SciSpace", kategorie: "recherche", anbieter: "SciSpace", sitz: "Indien/USA", konto: "google",
    gratis: "Basic mit 100 Agent-Credits im Monat",
    abo: "Premium 12 $/Monat bei Jahreszahlung",
    wofuer: "Fachartikel finden, PDFs erklären lassen",
    url: "https://scispace.com", kurstage: {},
  },

  /* ── Bild ── */
  {
    name: "ChatGPT Bilder", kategorie: "bild", anbieter: "OpenAI", sitz: "USA", konto: "eigenes",
    gratis: "im Gratistarif enthalten (ohne feste Zahl)",
    abo: "Go 8 €/Monat, Plus 23 €/Monat (DE)",
    wofuer: "Bilder im Chat erzeugen und Schritt für Schritt ändern; stark bei Text im Bild, auch GIFs",
    url: "https://chatgpt.com", kurstage: { "mit-ki-arbeiten": [1], intensiv: [2] },
  },
  {
    name: "Gemini Bilder (Nano Banana 2)", kategorie: "bild", anbieter: "Google", sitz: "USA", konto: "google",
    gratis: "mit „Standard limits“ (ohne feste Zahl); Nano Banana Pro nur im Abo",
    abo: "Google AI Plus 4,99 €/Monat (DE)",
    wofuer: "Fotos bearbeiten, Figuren über mehrere Bilder gleich halten",
    rechte: "unsichtbares SynthID-Wasserzeichen; kommerzielle Nutzung ungeklärt",
    url: "https://gemini.google.com", kurstage: { "mit-ki-arbeiten": [1], intensiv: [2] },
  },
  {
    name: "Bing Image Creator", kategorie: "bild", anbieter: "Microsoft", sitz: "USA", konto: "microsoft",
    gratis: "15 schnelle Bilder am Tag, danach langsamer",
    wofuer: "Einstieg ohne Google-Konto: Grußkarte, Social-Media-Bild",
    rechte: "nur privat, nicht kommerziell; Arbeits- und Schulkonten gehen nicht",
    url: "https://www.bing.com/create", kurstage: { intensiv: [2] },
  },
  {
    name: "Adobe Firefly", kategorie: "bild", anbieter: "Adobe", sitz: "USA", konto: "eigenes",
    gratis: "begrenzte Generierungen am Tag (ohne feste Zahl)",
    abo: "Standard 10,98 €/Monat (ca. 400 Bilder)",
    wofuer: "rechtlich vorsichtige Bilder für den Beruf",
    rechte: "Firefly-Modelle laut Adobe sicher für kommerzielle Nutzung; Partnermodelle selbst prüfen",
    url: "https://firefly.adobe.com", kurstage: { intensiv: [2] },
  },
  {
    name: "Ideogram", kategorie: "bild", anbieter: "Ideogram AI", sitz: "Kanada", konto: "eigenes",
    gratis: "30 Credits pro Woche, nur mit Google- oder Apple-Login",
    abo: "Plus 20 $/Monat",
    wofuer: "Bilder mit gut lesbarem Text: Plakat, Einladung, Logo-Entwurf",
    rechte: "Gratis-Bilder sind öffentlich sichtbar",
    hinweis: "Mit E-Mail-Anmeldung gibt es keine Gratis-Credits.",
    url: "https://ideogram.ai", kurstage: {},
  },
  {
    name: "Midjourney", kategorie: "bild", anbieter: "Midjourney", sitz: "USA", konto: "eigenes",
    gratis: "kein Gratistarif",
    abo: "Basic 10 $/Monat",
    wofuer: "sehr ästhetische, künstlerische Bilder",
    url: "https://www.midjourney.com", kurstage: {},
  },

  /* ── Video ── */
  {
    name: "Google Flow", kategorie: "video", anbieter: "Google", sitz: "USA", konto: "google", ab18: true,
    gratis: "50 Credits am Tag, etwa 5 Clips à 10 s in 360p",
    abo: "Google AI Plus 4,99 €/Monat: 200 Credits",
    wofuer: "kurze Clips mit Ton aus Text oder Bild, danach im Gespräch nachbessern",
    rechte: "SynthID und C2PA; kommerzielle Nutzung ungeklärt",
    hinweis: "Veo 3.1 Fast und Quality werden am 05.12.2026 abgeschaltet; Omni Flash und Veo 3.1 Lite bleiben.",
    url: "https://labs.google/flow", kurstage: { intensiv: [2] },
  },
  {
    name: "Google Vids", kategorie: "video", anbieter: "Google", sitz: "USA", konto: "google", ab18: true,
    gratis: "6 KI-Clips im Monat",
    abo: "Google AI Plus 4,99 €/Monat",
    wofuer: "Videos aus Folien und Clips zusammenstellen",
    rechte: "SynthID und C2PA; Avatare im EWR nicht verfügbar",
    url: "https://vids.google.com", kurstage: { intensiv: [2] },
  },
  {
    name: "Kling", kategorie: "video", anbieter: "Kuaishou", sitz: "China", konto: "eigenes",
    gratis: "tägliche Credits, Zahl umstritten; mit Wasserzeichen",
    abo: "Standard etwa 7–10 $/Monat",
    wofuer: "realistische Bewegungen, Bild zu Video",
    rechte: "gratis nicht kommerziell",
    hinweis: "Chinesischer Anbieter: keine persönlichen Fotos hochladen.",
    url: "https://klingai.com", kurstage: { intensiv: [2] },
  },
  {
    name: "Runway", kategorie: "video", anbieter: "Runway AI", sitz: "USA", konto: "eigenes",
    gratis: "125 Credits einmalig, nur ältere Modelle",
    abo: "Standard ab 12 $/Monat (evtl. Aktionspreis)",
    wofuer: "Videos mit KI schneiden, verlängern und umgestalten",
    rechte: "gratis mit Wasserzeichen",
    url: "https://runway.com", kurstage: { intensiv: [2] },
  },
  {
    name: "Hedra", kategorie: "video", anbieter: "Hedra", sitz: "USA", konto: "eigenes",
    gratis: "Credits im Monat (100 oder 300, Angaben uneinheitlich)",
    abo: "Basic 20 $/Monat",
    wofuer: "Foto plus Stimme ergibt einen sprechenden Avatar",
    rechte: "gratis nicht kommerziell",
    url: "https://www.hedra.com", kurstage: {},
  },

  /* ── Musik und Stimme ── */
  {
    name: "Suno", kategorie: "musik-stimme", anbieter: "Suno", sitz: "USA", konto: "eigenes",
    gratis: "50 Credits am Tag, nur v6-mini, kein Download",
    abo: "Pro 10 $/Monat mit 20 Downloads",
    wofuer: "ganzer Song mit Gesang aus einer Idee",
    rechte: "gratis nicht kommerziell; GEMA-Urteil LG München I vom 31.07.2026 (nicht rechtskräftig)",
    url: "https://suno.com", kurstage: { intensiv: [2] },
  },
  {
    name: "Gemini-App Musik (Lyria 3.5)", kategorie: "musik-stimme", anbieter: "Google", sitz: "USA", konto: "google", ab18: true,
    gratis: "für alle Konten; Länge im Gratistarif ohne feste Angabe",
    abo: "Google AI Plus 4,99 €/Monat",
    wofuer: "Song erzeugen und als MP3 oder MP4 mit Cover herunterladen",
    rechte: "SynthID-Wasserzeichen; kommerzielle Nutzung ungeklärt",
    url: "https://gemini.google.com", kurstage: { intensiv: [2] },
  },
  {
    name: "Google Flow Music", kategorie: "musik-stimme", anbieter: "Google", sitz: "USA", konto: "google", ab18: true,
    gratis: "tägliche Credits (ohne feste Zahl)",
    abo: "Starter etwa 6–8 $/Monat",
    wofuer: "Songs im Dialog mit einem „Producer“ entwickeln, auch Musikvideos",
    rechte: "kommerzielle Nutzung ungeklärt",
    hinweis: "Früher Producer.ai bzw. Riffusion.",
    url: "https://www.flowmusic.app", kurstage: { intensiv: [2] },
  },
  {
    name: "ElevenLabs", kategorie: "musik-stimme", anbieter: "ElevenLabs", sitz: "USA/UK", konto: "eigenes",
    gratis: "10.000 Credits im Monat, etwa 10 Minuten Sprache",
    abo: "Starter 6 $/Monat mit kommerzieller Lizenz",
    wofuer: "natürliche Vorlesestimmen in vielen Sprachen",
    rechte: "gratis nicht kommerziell, mit Namensnennung; Musik gratis ohne Download",
    url: "https://elevenlabs.io", kurstage: { intensiv: [2] },
  },

  /* ── Präsentation ── */
  {
    name: "Gamma", kategorie: "praesentation", anbieter: "Gamma", sitz: "USA", konto: "google",
    gratis: "400 Credits einmalig",
    abo: "Plus etwa 8–12 $/Monat",
    wofuer: "aus Stichpunkten in Minuten fertige Folien, Dokumente, Webseiten",
    rechte: "gratis mit Badge „Made with Gamma“",
    url: "https://gamma.app", kurstage: { "mit-ki-arbeiten": [2], intensiv: [2] },
  },

  /* ── App-Bau ── */
  {
    name: "Lovable", kategorie: "app-bau", anbieter: "Lovable", sitz: "Schweden (EU)", konto: "eigenes",
    gratis: "5 Credits am Tag, höchstens 30 im Monat",
    abo: "Pro 25 $/Monat",
    wofuer: "Web-App mit Datenbank und Login im Chat bauen",
    rechte: "keine echten Daten eingeben",
    url: "https://lovable.dev", kurstage: { intensiv: [3] },
  },
  {
    name: "Claude Artifacts", kategorie: "app-bau", anbieter: "Anthropic", sitz: "USA", konto: "eigenes",
    gratis: "auch im Gratistarif",
    abo: "Pro (Preis nicht geprüft)",
    wofuer: "kleine Werkzeuge, Rechner, Quiz direkt im Chat",
    url: "https://claude.ai", kurstage: { "mit-ki-arbeiten": [2], intensiv: [2, 3] },
  },
  {
    name: "Google AI Studio (Build)", kategorie: "app-bau", anbieter: "Google", sitz: "USA", konto: "google",
    gratis: "Build-Modus gratis, bis zu 2 Apps gleichzeitig online",
    wofuer: "kleine Web-App beschreiben, bauen lassen und online stellen",
    rechte: "Gratis-Eingaben dürfen zur Produktverbesserung genutzt werden; keine echten Daten",
    hinweis: "Workspace-Konten von Firmen können gesperrt sein.",
    url: "https://aistudio.google.com", kurstage: { intensiv: [3] },
  },
  {
    name: "Bolt", kategorie: "app-bau", anbieter: "StackBlitz", sitz: "USA", konto: "eigenes",
    gratis: "1 Mio. Token im Monat, etwa 3 Prompts am Tag",
    abo: "Pro 25 $/Monat",
    wofuer: "Prototypen und Web-Apps direkt im Browser",
    url: "https://bolt.new", kurstage: {},
  },
  {
    name: "v0", kategorie: "app-bau", anbieter: "Vercel", sitz: "USA", konto: "eigenes",
    gratis: "7 Nachrichten am Tag plus 5 $ Startguthaben",
    abo: "Plus 30 $/Monat",
    wofuer: "schöne Webseiten und Landingpages",
    url: "https://v0.app", kurstage: {},
  },

  /* ── Assistenten ── */
  {
    name: "Claude-Projekte", kategorie: "assistenten", anbieter: "Anthropic", sitz: "USA", konto: "eigenes",
    gratis: "bis zu 5 Projekte; erweitertes Projektwissen nur im Abo",
    abo: "Pro (Preis nicht geprüft)",
    wofuer: "fester Arbeitsraum mit Anweisungen und Dokumenten",
    rechte: "Teilen nur in Team und Enterprise",
    url: "https://claude.ai/projects", kurstage: { "mit-ki-arbeiten": [2], intensiv: [2] },
  },
  {
    name: "ChatGPT-Projekte", kategorie: "assistenten", anbieter: "OpenAI", sitz: "USA", konto: "eigenes",
    gratis: "nicht geprüft",
    abo: "Plus 23 €/Monat (DE)",
    wofuer: "Chats, Dateien und Anweisungen zu einem Vorhaben bündeln",
    hinweis: "Custom GPTs werden am 11.12.2026 abgeschaltet; im Kurs keine GPTs mehr bauen.",
    url: "https://chatgpt.com", kurstage: { "mit-ki-arbeiten": [2], intensiv: [2] },
  },
  {
    name: "Gemini Skills (ehem. Gems)", kategorie: "assistenten", anbieter: "Google", sitz: "USA", konto: "google", ab18: true,
    gratis: "gratis; bei Gratiskonten noch nicht überall sichtbar",
    abo: "mehr Kontingent ab Google AI Plus",
    wofuer: "wiederkehrende Aufgaben als Vorlage speichern und teilen",
    hinweis: "Gems sind seit 17.11.2026 schreibgeschützt und werden am 17.12.2026 zu Skills.",
    url: "https://gemini.google.com", kurstage: {},
  },

  /* ── Agenten und Automatisierung ── */
  {
    name: "ChatGPT Work", kategorie: "agenten", anbieter: "OpenAI", sitz: "USA", konto: "eigenes",
    gratis: "begrenzt, nur in der Desktop-App",
    abo: "Plus 23 €/Monat (DE)",
    wofuer: "lange Aufgaben: Dokumente, Tabellen, Präsentationen, Web-Apps; mit Plan und Rückfrage",
    hinweis: "Ersetzt seit 09.07.2026 den Agent-Modus.",
    url: "https://chatgpt.com", kurstage: { "mit-ki-arbeiten": [2], intensiv: [3] },
  },
  {
    name: "n8n", kategorie: "agenten", anbieter: "n8n", sitz: "Deutschland (EU)", konto: "eigenes",
    gratis: "Community Edition selbst hosten (eigener Server); Cloud-Test mit 1.000 Ausführungen",
    abo: "Cloud Starter 20 €/Monat bei Jahreszahlung",
    wofuer: "Abläufe zwischen Apps verbinden, z. B. Mail → KI → Tabelle",
    url: "https://n8n.io", kurstage: { intensiv: [3] },
  },
  {
    name: "Manus", kategorie: "agenten", anbieter: "Manus", sitz: "Singapur", konto: "google",
    gratis: "300 Credits am Tag, höchstens 1.500 im Monat, nur „Lite“",
    abo: "ab 20 $/Monat",
    wofuer: "Recherche- oder Bauaufträge im Hintergrund erledigen lassen",
    hinweis: "Eigentümer wechselten 2026; Nutzerdaten wurden teils gelöscht. Nur mit Vorbehalt nutzen.",
    url: "https://manus.im", kurstage: {},
  },
  {
    name: "Gumloop", kategorie: "agenten", anbieter: "Gumloop", sitz: "USA", konto: "google",
    gratis: "kein Gratisplan, 14 Tage Test",
    abo: "Pro 37 $/Monat",
    wofuer: "KI-Abläufe per Drag-and-drop ohne Server",
    url: "https://www.gumloop.com", kurstage: {},
  },
];

/** Tools einer Kategorie, ohne Kategorie alle. */
export function toolsNachKategorie(kategorie?: ToolKategorie): AtlasTool[] {
  return kategorie ? TOOL_ATLAS.filter((t) => t.kategorie === kategorie) : TOOL_ATLAS;
}

/** Bester Weg je Kreativ-Aufgabe: mit ChatGPT- oder Claude-Abo und ohne Abo (Recherche §2). */
export const BESTER_WEG: { aufgabe: string; mitAbo: string; gratis: string }[] = [
  { aufgabe: "Bild", mitAbo: "ChatGPT Bilder. Claude erzeugt keine Fotos.", gratis: "Mit Google-Konto Gemini, sonst Bing Image Creator; für den Beruf Adobe Firefly." },
  { aufgabe: "Video", mitAbo: "Kein Weg im Abo: Sora ist eingestellt, Claude kann kein Video.", gratis: "Google Flow (Google-Konto, ab 18) oder Google Vids; ohne Google Kling oder Runway." },
  { aufgabe: "Musik", mitAbo: "Beide schreiben nur den Songtext.", gratis: "Gemini-App mit Lyria 3.5 (mit Download); ohne Google Suno (kein Download)." },
  { aufgabe: "Stimme", mitAbo: "Skript mit ChatGPT oder Claude schreiben.", gratis: "ElevenLabs; Podcast aus eigenen Unterlagen mit NotebookLM." },
  { aufgabe: "Präsentation", mitAbo: "ChatGPT Work oder Claude Design (ab Pro).", gratis: "Gamma oder NotebookLM." },
  { aufgabe: "App", mitAbo: "Claude Artifacts; ChatGPT Work erstellt Web-Apps.", gratis: "Lovable, Google AI Studio Build oder Claude Artifacts." },
];

/** Nicht mehr verfügbar, damit niemand danach sucht. */
export const EINGESTELLT: { name: string; text: string }[] = [
  { name: "Sora", text: "App und Web seit 26.04.2026 eingestellt, ChatGPT hat kein eigenes Videomodell mehr." },
  { name: "Custom GPTs", text: "werden am 11.12.2026 abgeschaltet; Ersatz sind Projekte und Plugins." },
  { name: "Producer.ai, Riffusion", text: "heißen jetzt Google Flow Music." },
  { name: "Udio", text: "erlaubt auf keinem Plan mehr Downloads." },
];
