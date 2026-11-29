/* ── Inhalt eines Kurses ──
 * Module und Gruppenaufgaben in der Reihenfolge des Kurses, mit Tag, Nummer und Optional-Markierung
 * aus tage.ts. Module ohne Inhalt (noch im Aufbau) werden übersprungen.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.2)
 */
import { kursPfad, type KursDef } from "./kurse";
import { modulById, type KursModul } from "./lernpfad";
import { gruppeById, type Gruppenaufgabe } from "./gruppenarbeit";
import { uebungenFuer, type KursUebung } from "./uebungen";

export interface ModulImKurs {
  modul: KursModul;
  /** Laufende Nummer im Kurs, ab 1. */
  nr: number;
  tag: number;
  optional: boolean;
}

export interface GruppeImKurs {
  aufgabe: Gruppenaufgabe;
  tag: number;
  optional: boolean;
}

const modulCache = new Map<string, ModulImKurs[]>();

/** Alle Module des Kurses in Fahrplan-Reihenfolge. */
export function moduleImKurs(kurs: KursDef): ModulImKurs[] {
  let liste = modulCache.get(kurs.id);
  if (!liste) {
    liste = [];
    for (const t of kurs.tage) {
      for (const id of t.module) {
        const modul = modulById(id);
        if (modul) liste.push({ modul, nr: liste.length + 1, tag: t.tag, optional: !!t.optional?.includes(id) });
      }
    }
    modulCache.set(kurs.id, liste);
  }
  return liste;
}

export const modulImKurs = (kurs: KursDef, id: string) => moduleImKurs(kurs).find((x) => x.modul.id === id);

/** Gruppenaufgaben des Kurses, ohne `tag` alle in Fahrplan-Reihenfolge. */
export function gruppenImKurs(kurs: KursDef, tag?: number): GruppeImKurs[] {
  return kurs.tage
    .filter((t) => tag === undefined || t.tag === tag)
    .flatMap((t) =>
      t.gruppen.flatMap((id) => {
        const aufgabe = gruppeById(id);
        return aufgabe ? [{ aufgabe, tag: t.tag, optional: !!t.optional?.includes(id) }] : [];
      }),
    );
}

export const gruppeImKurs = (kurs: KursDef, id: string) => gruppenImKurs(kurs).find((x) => x.aufgabe.id === id);

/** Alle Kurs-Übungen zu den Modulen des Kurses, in Kursreihenfolge. */
export const uebungenImKurs = (kurs: KursDef): KursUebung[] => moduleImKurs(kurs).flatMap((x) => uebungenFuer(x.modul.id));

/**
 * Link aus kursneutralen Daten (Module, Gruppenaufgaben) für diesen Kurs, oder nichts, wenn das Ziel
 * im Kurs fehlt: ein Modul oder eine Gruppenaufgabe, die der Kurs nicht hat, oder eine Seite der
 * Organisations-App (Werkstatt, Lernpfad), die nur Kurse mit `werkstatt` verlinken.
 */
export function kursLink(kurs: KursDef, link: string): string | undefined {
  const m = /^\/kurs\/([^/?#]+)(?:#(.+))?$/.exec(link);
  if (m) {
    const [, seite, anker] = m;
    if (seite === "gruppen" && anker && !gruppeImKurs(kurs, anker)) return undefined;
    if (modulById(seite) && !modulImKurs(kurs, seite)) return undefined;
  }
  if (/^\/(kurs|erklaert)(?=$|[/?#])/.test(link)) return kursPfad(kurs, link);
  return kurs.werkstatt ? link : undefined;
}
