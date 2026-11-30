/* ── Stand auf der Kurs-Startseite ──
 * Leitet aus der zuletzt besuchten Station (KURS_POSITION des offenen Kurses) ab, in welcher Lage jemand die
 * Übersicht öffnet: erster Besuch, mitten im Kurs oder danach. Kein neues Speicherformat.
 * Spec: docs/specs/2026-11-29-kurs-startseite.md (§3.1)
 */
import { useKurs } from "@/contexts/KursContext";
import { useZuletzt } from "@/lib/kursPosition";
import { modulById } from "@/data/kurs/lernpfad";
import type { Station } from "@/data/kurs/fahrplan";

export type StartZustand = "erster" | "live" | "danach";

export interface KursStand {
  zustand: StartZustand;
  /** Zuletzt besuchte Station (fehlt beim ersten Besuch). */
  station?: Station;
  /** Tag der Station, nur im Zustand „live“. */
  heute?: number;
  /** Modul, dessen Seite die Station ist; dann ist seine Zeile in der Tageskarte die Jetzt-Zeile. Nur „live“. */
  jetztModul?: string;
  /** Station ohne eigenes Modul: Modul, nach dessen Zeile die Station als eigene Zeile steht
   *  (letztes Modul desselben Tages davor; fehlt → ganz oben). Nur „live“. */
  nachModul?: string;
  /** 0 = noch kein Schritt erreicht, 1…n = aktueller Schritt, n + 1 = alle erledigt. */
  fadenSchritt: number;
}

/** Modul-ID, wenn der Pfad eine Modulseite des Kurses ist (…/<basis>/<modul>). */
export function modulDerStation(basis: string, pfad?: string): string | undefined {
  if (!pfad?.startsWith(basis + "/")) return undefined;
  const rest = pfad.slice(basis.length + 1);
  return /^[^/#?]+$/.test(rest) && modulById(rest) ? rest : undefined;
}

export function useKursStand(): KursStand {
  const { kurs, fp } = useKurs();
  const station = fp.stationById(useZuletzt()?.station);
  if (!station) return { zustand: "erster", fadenSchritt: 0 };

  const index = fp.stationIndex(station);
  if (index === fp.stationen.length - 1) return { zustand: "danach", station, fadenSchritt: kurs.faden.length + 1 };

  const heute = fp.blockById(station.block).tag;
  let fadenSchritt = 0;
  let nachModul: string | undefined;
  for (const s of fp.stationen.slice(0, index + 1)) {
    const id = modulDerStation(kurs.basis, s.pfad);
    if (!id) continue;
    const schritt = kurs.faden.find((f) => f.id === modulById(id)?.disziplin);
    if (schritt) fadenSchritt = Math.max(fadenSchritt, schritt.nr);
    if (s !== station && fp.blockById(s.block).tag === heute) nachModul = id;
  }
  const jetztModul = modulDerStation(kurs.basis, station.pfad);
  return { zustand: "live", station, heute, jetztModul, nachModul: jetztModul ? undefined : nachModul, fadenSchritt };
}
