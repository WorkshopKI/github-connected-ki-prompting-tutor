/* ── Ausfüllbare Kursblätter im Browser speichern ──
 * Für Projekt-Steckbrief und Transferplan (3-Tage-Kurs): Textfelder, die bei jeder Eingabe im Browser
 * landen, je Kurs getrennt (`kursSchluessel`). Ohne gespeicherten Stand sind alle Felder leer.
 * Kein Abgleich mit Supabase. Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.3)
 */
import { useCallback, useState } from "react";
import { useKurs } from "@/contexts/KursContext";
import type { JeKursSchluessel } from "@/data/kurs/kurse";
import { loadFromStorage, removeFromStorage, saveToStorage } from "@/lib/storage";

export interface KursNotiz<F extends string> {
  /** Gespeicherte Werte; fehlende Felder sind leer. */
  werte: Partial<Record<F, string>>;
  /** Setzt ein Feld und speichert sofort. */
  setze: (feld: F, wert: string) => void;
  /** Löscht alle Felder dieses Blatts im Browser. */
  leeren: () => void;
}

export function useKursNotiz<F extends string>(key: JeKursSchluessel): KursNotiz<F> {
  const { kursSchluessel } = useKurs();
  const speicher = kursSchluessel(key);
  const [werte, setWerte] = useState<Partial<Record<F, string>>>(() => loadFromStorage<Partial<Record<F, string>>>(speicher, {}));

  const setze = useCallback(
    (feld: F, wert: string) =>
      setWerte((alt) => {
        const neu = { ...alt, [feld]: wert };
        try {
          saveToStorage(speicher, neu);
        } catch {
          // Speicher voll oder gesperrt: Eingabe bleibt bis zum Neuladen sichtbar.
        }
        return neu;
      }),
    [speicher],
  );

  const leeren = useCallback(() => {
    removeFromStorage(speicher);
    setWerte({});
  }, [speicher]);

  return { werte, setze, leeren };
}
