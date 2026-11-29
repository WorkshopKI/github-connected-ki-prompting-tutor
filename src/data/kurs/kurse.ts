/* ── Kurs-Register ──
 * Die Kurse im Kurs-Auftritt, je mit Pfad, Fahrplan, Tagen, Foliensatz, rotem Faden, Wissenscheck und Padlet.
 * Der 2-Tage-Kurs nutzt die vorhandenen Dateien an ihrem Ort (folien.py und alte Commits bleiben gültig),
 * der 3-Tage-Kurs liegt in ./intensiv/. In Komponenten: `useKurs()` aus src/contexts/KursContext.tsx.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.1)
 */
import type { Disziplin } from "./lernpfad";
import type { Block, Station } from "./fahrplan";
import type { Folie } from "./folien";
import type { CheckFrage } from "./wissenscheck";
import type { GruppenId, ModulId } from "./ids";
import { KURS_HAUPTDOMAIN } from "@/lib/edition";
import { KURS_PADLET, LS_KEYS } from "@/lib/constants";
import fahrplanMitKi from "./fahrplan.json";
import folienMitKi from "./folien.json";
import { WISSENSCHECK } from "./wissenscheck";
import { TAGE_MIT_KI } from "./tage";
import fahrplanIntensiv from "./intensiv/fahrplan.json";
import folienIntensiv from "./intensiv/folien.json";
import { TAGE_INTENSIV } from "./intensiv/tage";
import { WISSENSCHECK_INTENSIV } from "./intensiv/wissenscheck";

export type KursId = "mit-ki-arbeiten" | "intensiv";

/** Ein Kurstag: welche Module und Gruppenaufgaben dran sind. Die Reihenfolge ist die der Übersicht. */
export interface KursTag {
  tag: number;
  titel: string;
  /** Kurzbeschreibung auf der Tageskarte der Übersicht. */
  text: string;
  module: readonly ModulId[];
  gruppen: readonly GruppenId[];
  /** Was in diesem Kurs bei Zeitmangel entfallen kann; den Hinweistext trägt das Modul. */
  optional?: readonly (ModulId | GruppenId)[];
}

/** Ein Schritt des roten Fadens über den Tageskarten. */
export interface FadenSchritt {
  id: Disziplin;
  nr: number;
  name: string;
  text: string;
  tag: number;
}

/** Inhalt einer fahrplan.json; liest auch scripts/folien/folien.py. */
export interface FahrplanDaten {
  stand: string;
  foliensatz: string;
  /** Code der Live-Sitzung, nur mit Leitstand. */
  kursCode?: string;
  bloecke: Block[];
  /** Im 3-Tage-Kurs bis S6 ohne `folien`. */
  stationen: Station[];
  links: Record<string, string>;
  /** Animation → Folie (Nummer) oder, solange es keine Folien gibt, → Station (ID). */
  animationen: Record<string, number | string>;
  qr: number[];
}

export interface KursDef {
  id: KursId;
  titel: string;
  untertitel: string;
  /** Zusatz zur Wortmarke „KI-Kurs“. */
  zusatz?: string;
  basis: "/kurs" | "/intensiv";
  /** Übersicht „KI erklärt“ dieses Kurses; die Animationen liegen darunter (`<erklaert>/<slug>`). */
  erklaert: "/erklaert" | "/intensiv/erklaert";
  /** Adresse für Teilnehmende, ohne https://. */
  app: string;
  padlet: string;
  fahrplan: FahrplanDaten;
  tage: readonly KursTag[];
  folien: { version: string; folien: Folie[] };
  /** Ordner der Folienbilder unter public/. */
  folienBasis: string;
  /** Sprechernotizen, nur für den Leitstand nachgeladen. */
  notizen?: () => Promise<Record<string, string>>;
  faden: readonly FadenSchritt[];
  wissenscheck: Record<number, CheckFrage[]>;
  /** Präsentation verbindet sich mit dem Leitstand (Supabase Realtime). */
  leitstand: boolean;
  /** Kurzlinks /f/:nr und QR-Codes auf den Folien. */
  kurzlinks: boolean;
  /** Links zur Werkstatt und zum Lernpfad mit Anmeldung (Organisations-App). */
  werkstatt: boolean;
  /** Wird an Schlüssel für Position, Wissenscheck und Projekt gehängt; leer = alte Schlüssel. */
  speicherSuffix: string;
}

/* JSON liefert `typ` als string und `folien` als number[]; der Inhalt wird wie bisher per Cast übernommen.
 * Was der typecheck prüfen soll (Modul- und Gruppen-IDs je Tag), steht deshalb in tage.ts. */
const alsFahrplan = (json: unknown) => json as FahrplanDaten;

export const KURSE: Record<KursId, KursDef> = {
  "mit-ki-arbeiten": {
    id: "mit-ki-arbeiten",
    titel: "Mit KI arbeiten: vom Fragen zum Delegieren",
    untertitel: "2-Tage-Kurs",
    basis: "/kurs",
    erklaert: "/erklaert",
    app: `${KURS_HAUPTDOMAIN}/kurs`,
    padlet: KURS_PADLET,
    fahrplan: alsFahrplan(fahrplanMitKi),
    tage: TAGE_MIT_KI,
    folien: folienMitKi as KursDef["folien"],
    folienBasis: "/folien",
    notizen: () => import("./folien-notizen.json").then((m) => m.notizen as Record<string, string>),
    faden: [
      { id: "fragen", nr: 1, name: "Fragen", text: "präzise mit ACTA", tag: 1 },
      { id: "gestalten", nr: 2, name: "Gestalten", text: "Kontext einrichten", tag: 2 },
      { id: "steuern", nr: 3, name: "Steuern", text: "Ziel statt Regeln", tag: 2 },
      { id: "spezifizieren", nr: 4, name: "Spezifizieren", text: "an Agenten abgeben", tag: 2 },
    ],
    wissenscheck: WISSENSCHECK,
    leitstand: true,
    kurzlinks: true,
    werkstatt: true,
    speicherSuffix: "",
  },
  intensiv: {
    id: "intensiv",
    titel: "Generative KI in Beruf und Alltag",
    untertitel: "3-Tage-Intensivkurs",
    zusatz: "Intensiv",
    basis: "/intensiv",
    erklaert: "/intensiv/erklaert",
    app: `${KURS_HAUPTDOMAIN}/intensiv`,
    // Padlet-Link des 3-Tage-Kurses fehlt noch (Spec §7); bis dahin keine Padlet-Angabe.
    padlet: "",
    fahrplan: alsFahrplan(fahrplanIntensiv),
    tage: TAGE_INTENSIV,
    // Bis zum ersten `folien.py export --kurs intensiv` ein leerer Platzhalter (Foliensatz und Liste: docs/kurs-intensiv-folienliste.md).
    folien: folienIntensiv as KursDef["folien"],
    folienBasis: "/folien/intensiv",
    faden: [
      { id: "fragen", nr: 1, name: "Fragen", text: "präzise mit ACTA", tag: 1 },
      { id: "gestalten", nr: 2, name: "Gestalten", text: "Kontext und Medien", tag: 2 },
      { id: "steuern", nr: 3, name: "Steuern", text: "Ziel statt Regeln", tag: 2 },
      { id: "spezifizieren", nr: 4, name: "Spezifizieren", text: "Apps und Agenten beauftragen", tag: 3 },
    ],
    wissenscheck: WISSENSCHECK_INTENSIV,
    leitstand: false,
    kurzlinks: false,
    werkstatt: false,
    speicherSuffix: "-intensiv",
  },
};

export const KURS_IDS = Object.keys(KURSE) as KursId[];
export const STANDARD_KURS: KursId = "mit-ki-arbeiten";

/**
 * Pfad im Kurs. Daten und Module schreiben Links kursneutral als „/kurs/…“ und „/erklaert/…“;
 * hier werden sie auf den Kurs umgesetzt. Relative Angaben („check“, „folien?f=3“) hängen an der Basis.
 * Andere absolute Pfade (z. B. /onboarding) und Adressen bleiben, wie sie sind.
 */
export function kursPfad(kurs: KursDef, pfad = ""): string {
  if (!pfad) return kurs.basis;
  if (/^\/kurs(?=$|[/?#])/.test(pfad)) return kurs.basis + pfad.slice("/kurs".length);
  if (/^\/erklaert(?=$|[/?#])/.test(pfad)) return kurs.erklaert + pfad.slice("/erklaert".length);
  if (pfad.startsWith("/") || /^[a-z]+:/i.test(pfad)) return pfad;
  return `${kurs.basis}/${pfad}`;
}

/**
 * Schlüssel, die je Kurs getrennt gespeichert werden; `KURS_UEBUNGEN` und `KURS_KONTO` gelten für beide.
 */
export type JeKursSchluessel = (typeof LS_KEYS)["KURS_POSITION" | "KURS_CHECK" | "KURS_PROJEKT" | "KURS_TRANSFER"];

/** 2-Tage-Kurs: der alte Schlüssel; 3-Tage-Kurs: Schlüssel mit „-intensiv“. */
export const kursSchluessel = (kurs: KursDef, key: JeKursSchluessel) => key + kurs.speicherSuffix;

/** Gehört der Pfad zu einem Kurs mit eigener Basis (`/intensiv/…`)? Sonst der 2-Tage-Kurs. */
export function kursFuerPfad(pathname: string): KursDef {
  return KURS_IDS.map((id) => KURSE[id]).find((k) => k.basis !== "/kurs" && (pathname === k.basis || pathname.startsWith(k.basis + "/"))) ?? KURSE[STANDARD_KURS];
}
