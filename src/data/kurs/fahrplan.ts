/* ── Kurs-Fahrplan ──
 * Eine Quelle für Folien und App: Tage → Blöcke → Stationen → Folien, je Kurs in dessen fahrplan.json
 * (liest auch scripts/folien/folien.py für Fußzeilen und QR-Codes). Welche Module an welchem Tag dran sind,
 * steht in tage.ts des Kurses. `fahrplanVon(kurs)` liefert die Helfer; in Komponenten `useKurs().fp`.
 * Spec: docs/specs/2026-11-22-kurs-fahrplan-live.md, docs/specs/2026-11-29-kurs-intensiv.md
 */
import type { KursDef } from "./kurse";
import { foliensatzVon } from "./folien";

export type StationTyp = "vortrag" | "demo" | "uebung" | "gruppe" | "gespraech";

export interface Block {
  id: string;
  tag: number;
  nr: number;
  titel: string;
}

export interface Station {
  id: string;
  block: string;
  titel: string;
  typ: StationTyp;
  minuten: number;
  /** Erste und letzte Folie; fehlt, solange der Foliensatz eines Kurses noch nicht steht. */
  folien?: [number, number];
  pfad: string;
  /** Bei Zeitmangel verzichtbar. */
  optional?: boolean;
}

export const TYP_LABEL: Record<StationTyp, string> = {
  vortrag: "Vortrag",
  demo: "Live-Demo",
  uebung: "Übung",
  gruppe: "Gruppenarbeit",
  gespraech: "Gespräch",
};

/** Bei diesen Stationen arbeiten Teilnehmende selbst in der App (Übung oder Gruppenarbeit). */
export const ist_mitmach = (s: Station) => s.typ === "uebung" || s.typ === "gruppe";

/** Stationstitel ohne vorangestelltes „Gruppe: “ (der Typ steht daneben). */
export const stationKurztitel = (s: Station) => s.titel.replace(/^Gruppe:\s*/, "");

/** „Folie 22“ oder „Folien 22–25“; ohne Folien leer. */
export function folienLabel(s: Station): string {
  if (!s.folien) return "";
  const [a, b] = s.folien;
  return a === b ? `Folie ${a}` : `Folien ${a}–${b}`;
}

export interface Fahrplan {
  /** Code der Live-Sitzung (nur Kurse mit Leitstand). */
  kursCode?: string;
  bloecke: Block[];
  stationen: Station[];
  /** Kurstage in Reihenfolge, z. B. [1, 2, 3]. */
  tage: number[];
  /** Animation → Folie oder Station (fahrplan.json → "animationen"). */
  animationen: Record<string, number | string>;
  blockById: (id: string) => Block;
  bloeckeJeTag: (tag: number) => number;
  stationById: (id: string | undefined) => Station | undefined;
  stationIndex: (s: Station) => number;
  naechsteStation: (s: Station) => Station | undefined;
  stationFuerFolie: (nr: number) => Station;
  /** Seite in der App, die zu einer Folie gehört: eigener Link oder der der Station. */
  linkFuerFolie: (nr: number) => string;
  /**
   * Station zu einer App-Seite, für die Du-bist-hier-Leiste.
   * - Anker zählt: …/gruppen#steuern-duell ist die Station „Steuern-Duell“, nicht die erste Gruppenübung.
   * - Teilen sich mehrere Stationen eine Seite (z. B. …/check an mehreren Tagen), gewinnt `bevorzugt`
   *   (die zuletzt besuchte Station), sonst die erste.
   * - Seiten, deren Stationen alle per Anker unterschieden werden (Gruppenarbeit), haben ohne passenden
   *   Anker keine eigene Station.
   */
  stationFuerPfad: (pathname: string, hash?: string, bevorzugt?: string) => Station | undefined;
  /** Anzahl der Klicks einer Station (Folien × Aufbauschritte). */
  stationsSchritte: (s: Station) => number;
  /** Geplante Minuten von Kursbeginn (des Tages) bis zum Start der Station. */
  geplanterStart: (s: Station) => number;
  /** „Tag 1 · Block 3/4“ */
  blockLabel: (s: Station) => string;
  /** „Tag 1 · Block 3/4 · Prompting Basics“, genau wie die Fußzeile der Folien am Beamer. */
  themaLabel: (s: Station) => string;
}

function erstelle(kurs: KursDef): Fahrplan {
  const daten = kurs.fahrplan;
  const BLOECKE = daten.bloecke;
  const STATIONEN = daten.stationen;
  const LINKS = daten.links;
  const fs = foliensatzVon(kurs);

  const blockById = (id: string) => BLOECKE.find((b) => b.id === id)!;
  const bloeckeJeTag = (tag: number) => BLOECKE.filter((b) => b.tag === tag).length;
  const stationById = (id: string | undefined) => (id ? STATIONEN.find((s) => s.id === id) : undefined);
  const stationIndex = (s: Station) => STATIONEN.findIndex((x) => x.id === s.id);
  const stationFuerFolie = (nr: number) => STATIONEN.find((s) => s.folien && nr >= s.folien[0] && nr <= s.folien[1]) ?? STATIONEN[0];
  const linkFuerFolie = (nr: number) => LINKS[String(nr)] ?? stationFuerFolie(nr).pfad;
  const blockLabel = (s: Station) => {
    const b = blockById(s.block);
    return `Tag ${b.tag} · Block ${b.nr}/${bloeckeJeTag(b.tag)}`;
  };

  function stationFuerPfad(pathname: string, hash = "", bevorzugt?: string): Station | undefined {
    const p = pathname.replace(/\/$/, "") || "/";
    if (p === kurs.basis) return undefined;
    const anker = hash.replace(/^#/, "");
    const aufSeite = STATIONEN.filter((s) => s.pfad.split("#")[0] === p);
    if (aufSeite.length) {
      const genau = anker ? aufSeite.find((s) => s.pfad === `${p}#${anker}`) : undefined;
      if (genau) return genau;
      const vorher = aufSeite.find((s) => s.id === bevorzugt);
      if (vorher) return vorher;
      return aufSeite.every((s) => s.pfad.includes("#")) ? undefined : aufSeite.find((s) => !s.pfad.includes("#"));
    }
    if (p.startsWith(kurs.erklaert + "/")) {
      // Animation mit fester Station (Kurs ohne Folien) oder Folie, die auf die Animation verlinkt
      const ziel = daten.animationen[p.slice(kurs.erklaert.length + 1)];
      if (typeof ziel === "string") return stationById(ziel);
      return STATIONEN.find((s) => {
        if (!s.folien) return false;
        for (let n = s.folien[0]; n <= s.folien[1]; n++) if (LINKS[String(n)] === p) return true;
        return false;
      });
    }
    return STATIONEN.find((s) => s.folien && linkFuerFolie(s.folien[0]).split("#")[0] === p);
  }

  return {
    kursCode: daten.kursCode,
    bloecke: BLOECKE,
    stationen: STATIONEN,
    tage: [...new Set(BLOECKE.map((b) => b.tag))],
    animationen: daten.animationen,
    blockById,
    bloeckeJeTag,
    stationById,
    stationIndex,
    naechsteStation: (s) => STATIONEN[stationIndex(s) + 1],
    stationFuerFolie,
    linkFuerFolie,
    stationFuerPfad,
    stationsSchritte(s) {
      if (!s.folien) return 0;
      let n = 0;
      for (let f = s.folien[0]; f <= s.folien[1]; f++) n += fs.folie(f)?.schritte ?? 1;
      return n;
    },
    geplanterStart(s) {
      const tag = blockById(s.block).tag;
      let min = 0;
      for (const x of STATIONEN) {
        if (x.id === s.id) break;
        if (blockById(x.block).tag === tag) min += x.minuten;
      }
      return min;
    },
    blockLabel,
    themaLabel: (s) => `${blockLabel(s)} · ${blockById(s.block).titel}`,
  };
}

const cache = new Map<string, Fahrplan>();

export function fahrplanVon(kurs: KursDef): Fahrplan {
  let fp = cache.get(kurs.id);
  if (!fp) cache.set(kurs.id, (fp = erstelle(kurs)));
  return fp;
}
