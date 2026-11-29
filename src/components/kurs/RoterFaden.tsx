import { cn } from "@/lib/utils";
import { useKurs } from "@/contexts/KursContext";

/* Ab lg 6 Spalten mit demselben Abstand wie das Tages-Grid: Jeder Tag ist 6/Tage Spalten breit, seine Schritte
 * teilen sich diese Breite. Feste Klassen, damit Tailwind sie findet. */
const SPAN: Record<number, string> = { 1: "lg:col-span-1", 2: "lg:col-span-2", 3: "lg:col-span-3", 6: "lg:col-span-6" };

/**
 * Der rote Faden als durchgehende Linie mit Knoten, direkt über den Tageskarten der Übersicht.
 * Schritte aus `kurs.faden`: im 2-Tage-Kurs Schritt 1 über Tag 1 und die Schritte 2–4 über Tag 2,
 * im 3-Tage-Kurs Schritt 1 über Tag 1, 2–3 über Tag 2 und 4 über Tag 3.
 */
export function RoterFaden() {
  const { kurs } = useKurs();
  const tage = kurs.tage.length;
  const proTag = (tag: number) => kurs.faden.filter((d) => d.tag === tag).length;
  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute left-1.5 right-0 top-[5px] hidden h-0.5 rounded-full bg-brand-ink sm:block" />
      <ol aria-label="Der rote Faden des Kurses" className="relative grid grid-cols-2 gap-x-3 gap-y-4 text-sm sm:grid-cols-4 lg:grid-cols-6 lg:gap-x-5">
        {kurs.faden.map((d) => (
          <li key={d.nr} className={cn(SPAN[6 / tage / proTag(d.tag)])}>
            <span aria-hidden="true" className="block h-3 w-3 rounded-full bg-brand-ink ring-4 ring-background" />
            <span className="mt-2 block font-semibold">{d.nr} · {d.name}</span>
            <span className="block text-muted-foreground">{d.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
