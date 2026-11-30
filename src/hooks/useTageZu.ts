import { useCallback, useEffect, useState } from "react";
import { kursSchluessel, type KursDef } from "@/data/kurs/kurse";
import { LS_KEYS } from "@/lib/constants";
import { loadArrayFromStorage, saveToStorage } from "@/lib/storage";

export interface TageZu {
  istZu: (tag: number) => boolean;
  umschalten: (tag: number) => void;
}

/** Meldet anderen Stellen derselben Seite, dass ein Tag ein- oder ausgeblendet wurde. */
const EREIGNIS = "kurs-tage-zu-geaendert";

/**
 * Ausgeblendete Kurstage, je Kurs im Browser gespeichert. Gilt auf allen Seiten mit Tagesabschnitten
 * (Übersicht, Gruppenarbeit, Wissenscheck, KI erklärt, Skript), damit vergangene Tage überall weg bleiben.
 * Nimmt den Kurs als Argument, weil „KI erklärt“ auch offline ohne Kurs-Provider läuft.
 */
export function useTageZu(kurs: KursDef): TageZu {
  const key = kursSchluessel(kurs, LS_KEYS.KURS_TAGE_ZU);
  const [zu, setZu] = useState<number[]>(() => loadArrayFromStorage<number>(key));
  useEffect(() => {
    const neuLaden = () => setZu(loadArrayFromStorage<number>(key));
    neuLaden();
    window.addEventListener(EREIGNIS, neuLaden);
    return () => window.removeEventListener(EREIGNIS, neuLaden);
  }, [key]);
  const umschalten = useCallback(
    (tag: number) => {
      const alt = loadArrayFromStorage<number>(key);
      saveToStorage(key, alt.includes(tag) ? alt.filter((t) => t !== tag) : [...alt, tag].sort((a, b) => a - b));
      window.dispatchEvent(new Event(EREIGNIS));
    },
    [key],
  );
  return { istZu: (tag) => zu.includes(tag), umschalten };
}
