/* ── Animationen im Kursablauf ──
 * Ordnet jede Erklär-Animation der Lektion zu, in der sie im Kurs gezeigt wird:
 * fahrplan.json → "animationen" nennt die Folie (2-Tage-Kurs) oder, solange ein Kurs keine Folien hat,
 * die Station (3-Tage-Kurs). Daraus folgen Station und Block (Tag/Block) und die Module des Kurses,
 * die die Animation vertiefen. Grundlage für „KI erklärt“ (App und Offline-Fassung).
 */
import { ERKLAERT, type ErklaerEintrag } from "./erklaert";
import { fahrplanVon, type Block, type Station } from "./fahrplan";
import type { KursDef } from "./kurse";
import type { KursModul } from "./lernpfad";
import { moduleImKurs } from "./kursInhalt";

export interface ImKurs {
  /** Folie, auf der die Animation gezeigt wird; fehlt in Kursen ohne Foliensatz. */
  folie?: number;
  station: Station;
  block: Block;
  /** Module des Kurses, die die Animation verlinken. */
  module: KursModul[];
}

export function imKurs(kurs: KursDef, slug: string): ImKurs | undefined {
  const fp = fahrplanVon(kurs);
  const ziel = fp.animationen[slug];
  if (ziel === undefined) return undefined;
  const folie = typeof ziel === "number" ? ziel : undefined;
  const station = folie !== undefined ? fp.stationFuerFolie(folie) : fp.stationById(ziel as string);
  if (!station) return undefined;
  return {
    folie,
    station,
    block: fp.blockById(station.block),
    module: moduleImKurs(kurs)
      .map((x) => x.modul)
      .filter((m) => m.erklaert?.includes(slug)),
  };
}

/** „Tag 1 · Block 2/7 · Folie 11“, ohne Folien „Tag 1 · Block 2/4“ */
export function lektionLabel(kurs: KursDef, k: ImKurs): string {
  const tag = `Tag ${k.block.tag} · Block ${k.block.nr}/${fahrplanVon(kurs).bloeckeJeTag(k.block.tag)}`;
  return k.folie ? `${tag} · Folie ${k.folie}` : tag;
}

export interface LektionGruppe {
  block: Block | null;
  eintraege: { e: ErklaerEintrag; k?: ImKurs }[];
}

/** Animationen nach Kursablauf: je Block in Reihenfolge der Stationen und Folien; nicht zugeordnete am Ende. */
export function animationenNachLektion(kurs: KursDef): LektionGruppe[] {
  const fp = fahrplanVon(kurs);
  const mit = ERKLAERT.map((e) => ({ e, k: imKurs(kurs, e.slug) }));
  // Station, dann Folie, dann Reihenfolge in fahrplan.json → "animationen"
  const reihe = Object.keys(fp.animationen);
  const rang = (slug: string, k: ImKurs) => fp.stationIndex(k.station) * 1e6 + (k.folie ?? 0) * 1e3 + reihe.indexOf(slug);
  const gruppen: LektionGruppe[] = [];
  for (const x of mit.filter((m) => m.k).sort((a, b) => rang(a.e.slug, a.k!) - rang(b.e.slug, b.k!))) {
    const letzte = gruppen[gruppen.length - 1];
    if (letzte?.block?.id === x.k!.block.id) letzte.eintraege.push(x);
    else gruppen.push({ block: x.k!.block, eintraege: [x] });
  }
  const ohne = mit.filter((m) => !m.k);
  if (ohne.length) gruppen.push({ block: null, eintraege: ohne });
  return gruppen;
}
