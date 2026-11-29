/* ── Kurs-Position: wo stehe ich im Kurs? ──
 *
 * Ersetzt für Teilnehmende den Live-Sync (entfernt 26.11.2026). Nur dieser Browser, kein Netz:
 * - Zuletzt besuchte Station (Kursseite oder Folie) in localStorage, je Kurs ein Schlüssel. Das
 *   `storage`-Ereignis trägt sie in den anderen Tab: Wer im Folien-Tab blättert, sieht im App-Tab auf
 *   Vorlagen & Co. „Zuletzt im Kurs“.
 * - Zwei benannte Tabs je Kurs: App und Folien. Links zwischen beiden öffnen den jeweils anderen Tab, statt den
 *   eigenen zu ersetzen oder immer neue Tabs zu öffnen (window.open mit Fensternamen). Die Namen tragen das
 *   Speicher-Suffix des Kurses, damit sich die Tabs zweier Kurse nicht gegenseitig ersetzen.
 * Spec: docs/specs/2026-11-26-kurs-orientierung.md, docs/specs/2026-11-29-kurs-intensiv.md (§3.3)
 */
import { useCallback, useSyncExternalStore } from "react";
import { LS_KEYS } from "@/lib/constants";
import { kursPfad, kursSchluessel, type KursDef } from "@/data/kurs/kurse";
import { useKurs } from "@/contexts/KursContext";

export interface KursPosition {
  station: string;
  /** Folie, falls im Folien-Tab geblättert wurde. */
  folie?: number;
  ts: number;
}

/* ───────────── Zuletzt besucht ───────────── */

const gelesen = new Map<string, { roh: string | null; wert: KursPosition | null }>();
const positionsSchluessel = (kurs: KursDef) => kursSchluessel(kurs, LS_KEYS.KURS_POSITION);

function lesen(schluessel: string): KursPosition | null {
  let neu: string | null = null;
  try {
    neu = localStorage.getItem(schluessel);
  } catch {
    return null;
  }
  const alt = gelesen.get(schluessel);
  if (alt && alt.roh === neu) return alt.wert;
  let wert: KursPosition | null = null;
  try {
    wert = neu ? (JSON.parse(neu) as KursPosition) : null;
  } catch {
    wert = null;
  }
  gelesen.set(schluessel, { roh: neu, wert });
  return wert;
}

const hoerer = new Set<() => void>();

export function merkePosition(kurs: KursDef, station: string, folie?: number) {
  const schluessel = positionsSchluessel(kurs);
  const alt = lesen(schluessel);
  if (alt?.station === station && alt.folie === folie) return;
  try {
    localStorage.setItem(schluessel, JSON.stringify({ station, folie, ts: Date.now() } satisfies KursPosition));
  } catch {
    return;
  }
  hoerer.forEach((h) => h());
}

function abonnieren(h: () => void) {
  hoerer.add(h);
  const ausAnderemTab = (e: StorageEvent) => {
    if (e.key?.startsWith(LS_KEYS.KURS_POSITION)) h();
  };
  window.addEventListener("storage", ausAnderemTab);
  return () => {
    hoerer.delete(h);
    window.removeEventListener("storage", ausAnderemTab);
  };
}

/** Zuletzt besuchte Station im offenen Kurs, auch aus dem anderen Tab. */
export function useZuletzt(): KursPosition | null {
  const { kurs } = useKurs();
  const schluessel = positionsSchluessel(kurs);
  const snapshot = useCallback(() => lesen(schluessel), [schluessel]);
  return useSyncExternalStore(abonnieren, snapshot, () => null);
}

/* ───────────── Zwei Tabs: App und Folien ───────────── */

const TAB = { app: "ki-werkstatt-kurs", folien: "ki-werkstatt-folien" } as const;
export type KursTab = keyof typeof TAB;
const tabName = (kurs: KursDef, tab: KursTab) => TAB[tab] + kurs.speicherSuffix;

export const istFolienSeite = (kurs: KursDef, pathname: string) => pathname.replace(/\/$/, "") === kursPfad(kurs, "folien");

/** Gibt dem eigenen Tab seinen Namen, damit der andere Tab ihn wiederfindet. */
export function tabBenennen(kurs: KursDef, pathname: string) {
  try {
    window.name = tabName(kurs, istFolienSeite(kurs, pathname) ? "folien" : "app");
  } catch {
    /* ohne Fensternamen öffnet der andere Tab eben einen neuen */
  }
}

/**
 * Öffnet `pfad` im App- oder Folien-Tab des Kurses (gibt es ihn noch nicht, entsteht er) und holt ihn nach vorn.
 * Blockt der Browser neue Tabs, öffnet sich die Seite im eigenen Tab.
 */
export function imTabOeffnen(kurs: KursDef, pfad: string, tab: KursTab) {
  const w = window.open(pfad, tabName(kurs, tab));
  if (w) w.focus();
  else window.location.assign(pfad);
}

export const folienPfad = (kurs: KursDef, nr?: number) => kursPfad(kurs, nr ? `folien?f=${nr}` : "folien");
