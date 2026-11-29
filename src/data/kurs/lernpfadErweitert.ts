/* ── Neue Module für den 3-Tage-Kurs ──
 * Gehören wie alle Module zu keinem bestimmten Kurs; den Tag legt der Fahrplan fest (`tage.ts` je Kurs).
 * Je Modul: Ziel, Kernpunkte, Prompts, Übung, jeweils mit Plan B ohne Abo. Tool-Stand:
 * docs/specs/2026-11-29-kurs-intensiv-tools.md.
 *   Tag 2 (S4): bilder-gezielt (mit BildPromptBaukasten), video, musik-und-stimme
 *   Tag 3 (S5): mini-app, automatisieren (optional, n8n-Vorführung), projekt (mit ProjektSteckbrief), transfer
 * `KURS_MODULE` in lernpfad.ts vereint ab S1 beide Dateien.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.6)
 */
import type { KursModul } from "./lernpfad";

export const KURS_MODULE_ERWEITERT: KursModul[] = [];
