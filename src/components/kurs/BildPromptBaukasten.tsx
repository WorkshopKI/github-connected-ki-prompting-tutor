/* ── Bild-Prompt-Baukasten ──
 * Im Modul `bilder-gezielt` (3-Tage-Kurs, Tag 2): Teilnehmende füllen Subjekt, Szene, Setting und Stil,
 * dazu Licht, Farbe, Stimmung und Komposition. Darunter steht der zusammengesetzte Prompt zum Kopieren
 * (`KopierKarte`). Leere Felder fallen weg. Kein Speichern, keine KI.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.6)
 */
import type { ReactElement } from "react";

export type BildFeld = "subjekt" | "szene" | "setting" | "stil" | "licht" | "farbe" | "stimmung" | "komposition";

export const BILD_FELDER: { id: BildFeld; label: string; beispiel: string }[] = [];

/** Setzt die gefüllten Felder in fester Reihenfolge zu einem Prompt zusammen. */
export function bildPrompt(werte: Partial<Record<BildFeld, string>>): string {
  throw new Error("Gerüst");
}

export function BildPromptBaukasten(): ReactElement {
  throw new Error("Gerüst");
}
