/* ── Stand-Seite: aktuelle Modelle und Tools ──
 * Monatlich prüfen. Quellen u. a. the-decoder.de, Herstellerseiten, openrouter.ai/models.
 * Spec: docs/specs/2026-11-22-kurs-auftritt.md
 */

export const STAND_DATUM = "03.12.2026";

export interface ModellKlasse {
  klasse: string;
  wofuer: string;
  beispiele: string[];
}

export const MODELL_KLASSEN: ModellKlasse[] = [
  { klasse: "Schnell & günstig", wofuer: "Alltagsfragen, Umformulieren, Zusammenfassen", beispiele: ["GPT-6 Luna", "Claude Haiku 5.5", "Gemini Flash"] },
  { klasse: "Ausgewogen", wofuer: "Berufliche Aufgaben, längere Texte, Analysen", beispiele: ["GPT-6.2 Sol", "Claude Sonnet 5.5", "Gemini 4 Hydrogen", "Mistral Medium 3.5"] },
  { klasse: "Stark", wofuer: "Schwierige Analysen, lange Recherchen und Agenten-Aufgaben", beispiele: ["GPT-6.2 Astra", "Claude Opus 5.5", "Claude Fable 5.2", "Gemini 4 Neon"] },
];

/* ── Offene Modelle (Open Weights) ──
 * Rangliste: artificialwatch.com/open-weights (Stand 30.11.2026); kleine Modelle: morphllm.com/best-open-source-llm.
 * Lizenzen laut Rangliste bzw. Hugging Face. IDs für die Werkstatt in src/data/models.ts (OPEN_SOURCE_MODELS).
 */

export interface OffenesModell {
  name: string;
  anbieter: string;
  sitz: string;
  lizenz: string;
  wofuer: string;
  betrieb: string;
}

export const OFFENE_MODELLE_QUELLE = "https://artificialwatch.com/open-weights";

export const OFFENE_MODELLE: OffenesModell[] = [
  { name: "Kimi K3.1 Pro", anbieter: "Moonshot AI", sitz: "China", lizenz: "eigene Lizenz", wofuer: "Stärkstes offenes Modell in der aktuellen Rangliste.", betrieb: "Nur im Rechenzentrum (2,8 Bio. Parameter)" },
  { name: "DeepSeek V4.1 Flash", anbieter: "DeepSeek", sitz: "China", lizenz: "MIT", wofuer: "Stark und sehr günstig, freie Lizenz.", betrieb: "Rechenzentrum oder großer Server" },
  { name: "Mistral Large 4", anbieter: "Mistral AI", sitz: "Frankreich (EU)", lizenz: "eigene Lizenz", wofuer: "Starkes offenes Modell aus Europa.", betrieb: "Rechenzentrum oder großer Server" },
  { name: "GPT-OSS 120B", anbieter: "OpenAI", sitz: "USA", lizenz: "Apache 2.0", wofuer: "Solides Allround-Modell, freie Lizenz.", betrieb: "Ein Server mit großer Grafikkarte" },
  { name: "Qwen3.8 27B", anbieter: "Alibaba", sitz: "China", lizenz: "Apache 2.0", wofuer: "Bestes Modell für eine einzelne Grafikkarte.", betrieb: "Eigener PC mit 16–20 GB Grafikspeicher" },
  { name: "Gemma 4", anbieter: "Google", sitz: "USA", lizenz: "Apache 2.0", wofuer: "Viele Größen, vom Handy bis zur Grafikkarte.", betrieb: "Laptop (12B) oder sogar Smartphone (E2B, E4B)" },
];

/* Die Tools (Gratis-Umfang, Konto, Sitz) stehen im Tool-Atlas: src/data/kurs/tools.ts. */

export interface Neuigkeit {
  datum: string;
  text: string;
  quelle: string;
}

/** Neueste zuerst. */
export const NEUIGKEITEN: Neuigkeit[] = [
  { datum: "02.12.2026", text: "EU verbietet KI-Systeme für Nacktbilder echter Personen ohne Einwilligung. Ältere KI-Generatoren müssen ihre Inhalte jetzt maschinenlesbar markieren.", quelle: "https://www.blogspan.net/nudifier-verbot-ki-wasserzeichen-frist/" },
  { datum: "02.12.2026", text: "ChatGPT Dots starten in Deutschland: dauerhafte Assistenten, die im Hintergrund arbeiten. Ab dem Plus-Abo.", quelle: "https://stadt-bremerhaven.de/chatgpt-proaktiver-assistent-dots-startet-fuer-plus-nutzer-und-in-europa/" },
  { datum: "30.11.2026", text: "Anthropic verschiebt das Training seines nächsten Modells um etwa sechs Wochen, um mehr zu prüfen.", quelle: "https://www.macrumors.com/2026/11/30/anthropic-ai-development-delay/" },
  { datum: "23.11.2026", text: "GPT-6.2 kommt in ChatGPT, aber nur in den bezahlten Abos. Free und Go bleiben beim alten Modell.", quelle: "https://www.itmagazine.ch/artikel/88542/OpenAI_stattet_ChatGPT_mit_GPT-6_2_aus_aber_nicht_gratis.html" },
  { datum: "18.11.2026", text: "Google bringt Gemini 4 Neon, das vierte Gemini-4-Modell in zwei Monaten.", quelle: "https://www.mind-verse.de/news/google-gemini-4-neon-modell-unternehmen-7384a9c5521b" },
  { datum: "17.11.2026", text: "OpenAI veröffentlicht GPT-6.2 Astra und Sol mit sinkenden Preisen.", quelle: "https://the-decoder.de/" },
  { datum: "09.11.2026", text: "Anthropic veröffentlicht Claude Fable 5.2; für die meisten Aufgaben empfiehlt Anthropic weiter Opus 5.5.", quelle: "https://sdtimes.com/?p=61724" },
  { datum: "22.09.2026", text: "Claude Opus 5.5 erscheint: Niveau von Fable 5.1, deutlich günstiger.", quelle: "https://anthropic.com/news/claude-opus-5-5" },
];
