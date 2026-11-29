/* ── Wissenscheck des 3-Tage-Kurses ──
 * Tag 1 übernimmt die Fragen des 2-Tage-Kurses. Tag 2 (Bild, Video, Musik, Assistent, Bewerten) und
 * Tag 3 (Agenten, Mini-App, Projekt, Transfer) bekommen je mindestens sechs eigene Fragen (S4, S5).
 * Ergebnis bleibt nur im Browser, je Kurs getrennt (`kursSchluessel(LS_KEYS.KURS_CHECK)`).
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.2, §3.6)
 */
import { WISSENSCHECK, type CheckFrage } from "../wissenscheck";

export const WISSENSCHECK_INTENSIV: Record<1 | 2 | 3, CheckFrage[]> = {
  1: WISSENSCHECK[1],
  2: [],
  3: [],
};
