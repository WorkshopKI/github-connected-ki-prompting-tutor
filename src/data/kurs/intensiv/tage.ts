/* ── Tage des 3-Tage-Kurses „Generative KI in Beruf und Alltag“ ──
 * Welche Module und Gruppenaufgaben an welchem Tag dran sind und was bei Zeitmangel entfallen kann.
 * Steht in TypeScript statt in fahrplan.json, damit unbekannte IDs beim typecheck scheitern.
 * Blöcke und Stationen: ./fahrplan.json. Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.5)
 */
import type { KursTag } from "../kurse";

export const TAGE_INTENSIV: readonly KursTag[] = [
  {
    tag: 1,
    titel: "Verstehen und Fragen",
    text: "Grundlagen, Text-KI im Vergleich, ACTA, Grenzen, eigene Szenarien",
    module: ["konto-einrichten", "wie-sprachmodelle-arbeiten", "recherche", "fragen-mit-acta", "grenzen-und-recht"],
    gruppen: ["tool-vergleich", "prompt-labor", "eigener-anwendungsfall"],
  },
  {
    tag: 2,
    titel: "Gestalten und Steuern",
    text: "Bild, Video, Musik, eigener Assistent, Tools kombinieren, bewerten",
    module: ["bilder", "bilder-gezielt", "video", "musik-und-stimme", "gestalten", "artefakte", "steuern"],
    gruppen: ["ki-assistent", "tools-kombinieren", "ergebnisse-bewerten"],
    optional: ["artefakte"],
  },
  {
    tag: 3,
    titel: "Spezifizieren und Anwenden",
    text: "Agenten, NotebookLM, Mini-App, eigenes Projekt, Transfer",
    module: ["delegieren", "notebooklm", "mini-app", "automatisieren", "projekt", "ki-im-betrieb", "transfer"],
    gruppen: ["agenten-aufgabe", "projektphase"],
    optional: ["automatisieren", "ki-im-betrieb"],
  },
];
