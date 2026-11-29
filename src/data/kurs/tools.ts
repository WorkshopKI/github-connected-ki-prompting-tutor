/* ── Tool-Atlas für beide Kurse ──
 * Je Tool: Kategorie, Anbieter und Sitz, Gratis-Umfang, günstigstes Abo, ob ein Konto nötig ist,
 * wofür gut, Nutzungsrechte, Link und an welchen Kurstagen es vorkommt.
 * Daten aus docs/specs/2026-11-29-kurs-intensiv-tools.md (S3); was dort ungeklärt ist, steht als
 * „ohne feste Zahl“. Monatlich prüfen wie stand.ts; `TOOLS` aus stand.ts wandert hierher.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.7)
 */
import type { KursId } from "./kurse";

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
  konto: "keins" | "eigenes" | "google";
  wofuer: string;
  /** Nutzungsrechte und Kennzeichnung, z. B. „Gratis nur privat, kein Download“. */
  rechte?: string;
  url: string;
  /** In welchem Kurs an welchem Tag. */
  kurstage: Partial<Record<KursId, number[]>>;
}

export const TOOL_ATLAS: AtlasTool[] = [];

/** Tools einer Kategorie, ohne Kategorie alle. */
export function toolsNachKategorie(kategorie?: ToolKategorie): AtlasTool[] {
  throw new Error("Gerüst");
}
