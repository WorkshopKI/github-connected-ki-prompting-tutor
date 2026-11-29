/* ── Projekt-Steckbrief ──
 * Im Modul `projekt` (3-Tage-Kurs, Tag 3). Abschnitte: Problem, Ziel, Werkzeuge, Ablauf
 * Eingabe → KI → Ergebnis, Prüfung durch Menschen, Datenschutz und Risiken, Dos und Don'ts,
 * nächste Schritte. Speichert bei jeder Eingabe im Browser (neuer Schlüssel `KURS_PROJEKT`, je Kurs
 * über `kursSchluessel`), ohne gespeicherten Stand leer. Druckansicht ohne Navigation auf A4.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.3, §3.6)
 */
import type { ReactElement } from "react";

export type SteckbriefAbschnitt =
  | "problem"
  | "ziel"
  | "werkzeuge"
  | "ablauf"
  | "pruefung"
  | "risiken"
  | "regeln"
  | "naechste-schritte";

export type Steckbrief = Partial<Record<SteckbriefAbschnitt, string>>;

export const STECKBRIEF_ABSCHNITTE: { id: SteckbriefAbschnitt; titel: string; hilfe: string }[] = [];

export function ProjektSteckbrief(): ReactElement {
  throw new Error("Gerüst");
}
