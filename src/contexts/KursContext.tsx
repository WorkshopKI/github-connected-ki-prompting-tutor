/* ── Kurs-Kontext ──
 * Welcher Kurs gerade offen ist (`/kurs/*` oder `/intensiv/*`), dazu sein Fahrplan (`fp`) und Foliensatz (`fs`).
 * Seiten im Kursbereich bauen Pfade mit `kursPfad` statt mit festem `/kurs/…` und speichern Position,
 * Wissenscheck und Projekt mit `kursSchluessel`.
 * Ohne Provider (z. B. /erklaert/:slug, /f/:nr, Offline-Fassung) gilt der 2-Tage-Kurs, damit alte Links weiter gehen.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.1, §3.3)
 */
import { createContext, useContext, type ReactNode } from "react";
import { KURSE, STANDARD_KURS, kursPfad, kursSchluessel, type JeKursSchluessel, type KursDef, type KursId } from "@/data/kurs/kurse";
import { fahrplanVon, type Fahrplan } from "@/data/kurs/fahrplan";
import { foliensatzVon, type Foliensatz } from "@/data/kurs/folien";

export interface KursKontext {
  kurs: KursDef;
  fp: Fahrplan;
  fs: Foliensatz;
  /** Pfad im Kurs: `kursPfad("check")` → „/intensiv/check“, „/kurs/…“ wird umgesetzt, ohne Argument die Übersicht. */
  kursPfad: (pfad?: string) => string;
  /** 2-Tage-Kurs: der alte Schlüssel; 3-Tage-Kurs: Schlüssel mit „-intensiv“. */
  kursSchluessel: (key: JeKursSchluessel) => string;
}

const cache = new Map<KursId, KursKontext>();

/** Kontext eines Kurses, auch außerhalb von React (z. B. Offline-Fassung). */
export function kursKontext(id: KursId): KursKontext {
  let k = cache.get(id);
  if (!k) {
    const kurs = KURSE[id];
    k = {
      kurs,
      fp: fahrplanVon(kurs),
      fs: foliensatzVon(kurs),
      kursPfad: (pfad) => kursPfad(kurs, pfad),
      kursSchluessel: (key) => kursSchluessel(kurs, key),
    };
    cache.set(id, k);
  }
  return k;
}

const KursContext = createContext<KursKontext>(kursKontext(STANDARD_KURS));

export function KursProvider({ kurs, children }: { kurs: KursId; children: ReactNode }) {
  return <KursContext.Provider value={kursKontext(kurs)}>{children}</KursContext.Provider>;
}

/** Der offene Kurs; ohne Provider der 2-Tage-Kurs. */
export const useKurs = () => useContext(KursContext);
