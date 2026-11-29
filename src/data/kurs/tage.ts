/* ── Tage des 2-Tage-Kurses „Mit KI arbeiten“ ──
 * Welche Module und Gruppenaufgaben an welchem Tag dran sind und was bei Zeitmangel entfallen kann.
 * Steht in TypeScript statt in fahrplan.json, damit unbekannte IDs beim typecheck scheitern
 * (aus JSON kommen IDs nur als `string`). Blöcke und Stationen bleiben in fahrplan.json.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.2)
 */
import type { KursTag } from "./kurse";

export const TAGE_MIT_KI: readonly KursTag[] = [
  {
    tag: 1,
    titel: "Verstehen und Fragen",
    text: "Konto, Grundlagen, ACTA, Recherche, Grenzen, Bilder",
    module: [
      "konto-einrichten",
      "wie-sprachmodelle-arbeiten",
      "fragen-mit-acta",
      "recherche",
      "grenzen-und-recht",
      "sprechen-und-sehen",
      "bilder",
    ],
    gruppen: ["prompt-labor", "tool-vergleich", "eigener-anwendungsfall"],
    optional: ["sprechen-und-sehen", "tool-vergleich"],
  },
  {
    tag: 2,
    titel: "Gestalten, Delegieren, Prüfen",
    text: "Kontext, Artefakte, Steuerung, Agenten, Projekte",
    module: ["gestalten", "artefakte", "steuern", "delegieren", "spezifizieren", "ki-im-betrieb", "mini-projekte"],
    gruppen: ["steuern-duell", "lernvideo", "praesentation", "agenten-aufgabe"],
    optional: ["ki-im-betrieb", "steuern-duell"],
  },
];
