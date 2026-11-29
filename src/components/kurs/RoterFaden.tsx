import type { Disziplin } from "@/data/kurs/lernpfad";
import { cn } from "@/lib/utils";

/** Die vier Schritte des Kurses: Fragen → Gestalten → Steuern → Spezifizieren (Lernpfad, `disziplin`). */
export const FADEN: { id: Disziplin; nr: number; name: string; text: string; tag: 1 | 2 }[] = [
  { id: "fragen", nr: 1, name: "Fragen", text: "präzise mit ACTA", tag: 1 },
  { id: "gestalten", nr: 2, name: "Gestalten", text: "Kontext einrichten", tag: 2 },
  { id: "steuern", nr: 3, name: "Steuern", text: "Ziel statt Regeln", tag: 2 },
  { id: "spezifizieren", nr: 4, name: "Spezifizieren", text: "an Agenten abgeben", tag: 2 },
];

/**
 * Der rote Faden als durchgehende Linie mit Knoten, direkt über den Tageskarten der Übersicht.
 * Ab lg steht jeder Knoten über seinem Tag: 6 Spalten mit demselben Abstand wie das Tages-Grid,
 * Schritt 1 nimmt die linke Hälfte (Tag 1) ein, die Schritte 2–4 teilen sich die rechte (Tag 2).
 */
export function RoterFaden() {
  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute left-1.5 right-0 top-[5px] hidden h-0.5 rounded-full bg-brand-ink sm:block" />
      <ol aria-label="Der rote Faden des Kurses" className="relative grid grid-cols-2 gap-x-3 gap-y-4 text-sm sm:grid-cols-4 lg:grid-cols-6 lg:gap-x-5">
        {FADEN.map((d) => (
          <li key={d.nr} className={cn(d.tag === 1 && "lg:col-span-3")}>
            <span aria-hidden="true" className="block h-3 w-3 rounded-full bg-brand-ink ring-4 ring-background" />
            <span className="mt-2 block font-semibold">{d.nr} · {d.name}</span>
            <span className="block text-muted-foreground">{d.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
