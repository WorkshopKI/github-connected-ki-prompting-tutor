/* ── Projekt-Steckbrief ──
 * Im Modul `projekt` (3-Tage-Kurs, Tag 3). Abschnitte: Problem, Ziel, Werkzeuge, Ablauf
 * Eingabe → KI → Ergebnis, Prüfung durch Menschen, Datenschutz und Risiken, Dos und Don'ts,
 * nächste Schritte. Speichert bei jeder Eingabe im Browser (`KURS_PROJEKT`, je Kurs
 * über `kursSchluessel`), ohne gespeicherten Stand leer. Druckansicht ohne Navigation auf A4.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.3, §3.6)
 */
import { DruckBlatt, DruckFeld } from "@/components/kurs/DruckBlatt";
import { useKursNotiz } from "@/hooks/useKursNotiz";
import { LS_KEYS } from "@/lib/constants";

export type SteckbriefAbschnitt =
  | "problem"
  | "ziel"
  | "werkzeuge"
  | "ablauf"
  | "pruefung"
  | "risiken"
  | "regeln"
  | "naechste-schritte";

export type Steckbrief = Partial<Record<SteckbriefAbschnitt | "name" | "team", string>>;

export const STECKBRIEF_ABSCHNITTE: { id: SteckbriefAbschnitt; titel: string; hilfe: string; beispiel: string }[] = [
  { id: "problem", titel: "Problem", hilfe: "Welche Aufgabe kostet heute zu viel Zeit oder Nerven? Für wen?", beispiel: "Wir beantworten jede Woche rund 30 ähnliche Anfragen zu Kursen und Anmeldung per Mail." },
  { id: "ziel", titel: "Ziel", hilfe: "Was ist besser, wenn es funktioniert? Woran merkst du das?", beispiel: "Standardanfragen sind in zwei Minuten beantwortet, freundlich und einheitlich." },
  { id: "werkzeuge", titel: "Werkzeuge", hilfe: "Welche KI-Tools und Konten, was kostet es?", beispiel: "Claude-Projekt mit unseren häufigen Fragen als Datei; vorhandenes Abo." },
  { id: "ablauf", titel: "Ablauf: Eingabe → KI → Ergebnis", hilfe: "Was geht hinein, was macht die KI, was kommt heraus?", beispiel: "Anfrage ohne Namen → KI entwirft Antwort nach unseren FAQ → Mailtext zum Prüfen." },
  { id: "pruefung", titel: "Prüfung durch Menschen", hilfe: "Wer prüft was, bevor das Ergebnis wirkt?", beispiel: "Jede Antwort liest jemand aus dem Büro vor dem Senden; Termine und Preise werden nachgesehen." },
  { id: "risiken", titel: "Datenschutz und Risiken", hilfe: "Welche Daten fließen wohin? Was kann schiefgehen?", beispiel: "Keine Namen und Adressen ins Tool. Risiko: veraltete FAQ, darum monatlich aktualisieren." },
  { id: "regeln", titel: "Dos und Don'ts", hilfe: "Drei Regeln für alle, die mitarbeiten.", beispiel: "Do: Anfrage vorher anonymisieren. Don't: Preise zusagen, ohne sie zu prüfen." },
  { id: "naechste-schritte", titel: "Nächste Schritte", hilfe: "Was passiert bis wann, und wer macht es?", beispiel: "Bis Freitag FAQ-Datei aktualisieren (Büro), dann zwei Wochen Testlauf, danach Auswertung im Team." },
];

export function ProjektSteckbrief() {
  const { werte, setze, leeren } = useKursNotiz<keyof Steckbrief>(LS_KEYS.KURS_PROJEKT);
  const leer = !Object.values(werte).some((w) => w?.trim());

  return (
    <DruckBlatt titel="Projekt-Steckbrief" text="Dein Vorhaben auf einer Seite. Die grauen Beispiele verschwinden, sobald du schreibst." leer={leer} leeren={leeren}>
      <div className="grid gap-4 sm:grid-cols-2">
        <DruckFeld label="Projektname" beispiel="KI-Antworthilfe für Kursanfragen" wert={werte.name ?? ""} setze={(w) => setze("name", w)} />
        <DruckFeld label="Team" beispiel="Vornamen oder Rollen, z. B. Büro, Leitung" wert={werte.team ?? ""} setze={(w) => setze("team", w)} />
        {STECKBRIEF_ABSCHNITTE.map((a) => (
          <DruckFeld key={a.id} label={a.titel} hilfe={a.hilfe} beispiel={a.beispiel} zeilen={3} wert={werte[a.id] ?? ""} setze={(w) => setze(a.id, w)} />
        ))}
      </div>
    </DruckBlatt>
  );
}
