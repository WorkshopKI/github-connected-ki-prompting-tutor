import { useCallback, useEffect, useState } from "react";
import { LS_KEYS } from "@/lib/constants";
import { loadArrayFromStorage, saveToStorage } from "@/lib/storage";

export interface ErledigtState {
  erledigt: string[];
  istErledigt: (id: string) => boolean;
  markiere: (id: string) => void;
}

/** Meldet anderen Stellen derselben Seite (z. B. Stand am Modul und Fortschritt auf der Übersicht), dass sich etwas geändert hat. */
const EREIGNIS = "kurs-uebungen-geaendert";

/** Erledigte Kurs-Übungen, nur im Browser gespeichert (kein Login nötig). */
export function useErledigt(): ErledigtState {
  const [erledigt, setErledigt] = useState<string[]>(() => loadArrayFromStorage<string>(LS_KEYS.KURS_UEBUNGEN));
  useEffect(() => {
    const neuLaden = () => setErledigt(loadArrayFromStorage<string>(LS_KEYS.KURS_UEBUNGEN));
    window.addEventListener(EREIGNIS, neuLaden);
    return () => window.removeEventListener(EREIGNIS, neuLaden);
  }, []);
  const markiere = useCallback((id: string) => {
    const alt = loadArrayFromStorage<string>(LS_KEYS.KURS_UEBUNGEN);
    if (alt.includes(id)) return;
    saveToStorage(LS_KEYS.KURS_UEBUNGEN, [...alt, id]);
    window.dispatchEvent(new Event(EREIGNIS));
  }, []);
  return { erledigt, istErledigt: (id) => erledigt.includes(id), markiere };
}
