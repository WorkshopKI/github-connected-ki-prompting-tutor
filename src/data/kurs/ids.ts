/* ── Kennungen der Module und Gruppenaufgaben ──
 * Eine Liste für alle Kurse. Die Fahrpläne (`tage.ts` je Kurs) verweisen nur über diese Typen
 * auf Module und Gruppenaufgaben, ein Tippfehler im Fahrplan scheitert also beim typecheck.
 * Neues Modul: ID hier ergänzen, Inhalt in lernpfad.ts oder lernpfadErweitert.ts.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.2)
 */

export const MODUL_IDS = [
  // vorhanden (lernpfad.ts)
  "konto-einrichten",
  "wie-sprachmodelle-arbeiten",
  "fragen-mit-acta",
  "recherche",
  "grenzen-und-recht",
  "sprechen-und-sehen",
  "bilder",
  "gestalten",
  "artefakte",
  "steuern",
  "delegieren",
  "spezifizieren",
  "ki-im-betrieb",
  "mini-projekte",
  // neu für den 3-Tage-Kurs (lernpfadErweitert.ts)
  "bilder-gezielt",
  "video",
  "musik-und-stimme",
  "notebooklm",
  "mini-app",
  "automatisieren",
  "projekt",
  "transfer",
] as const;

export type ModulId = (typeof MODUL_IDS)[number];

export const GRUPPEN_IDS = [
  // vorhanden (gruppenarbeit.ts)
  "prompt-labor",
  "tool-vergleich",
  "eigener-anwendungsfall",
  "steuern-duell",
  "lernvideo",
  "praesentation",
  "agenten-aufgabe",
  // neu für den 3-Tage-Kurs
  "ki-assistent",
  "tools-kombinieren",
  "ergebnisse-bewerten",
  "projektphase",
] as const;

export type GruppenId = (typeof GRUPPEN_IDS)[number];
