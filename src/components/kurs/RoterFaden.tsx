import { cn } from "@/lib/utils";
import { useKurs } from "@/contexts/KursContext";

/* Ab lg 6 Spalten mit demselben Abstand wie das Tages-Grid: Jeder Tag ist 6/Tage Spalten breit, seine Schritte
 * teilen sich diese Breite. Feste Klassen, damit Tailwind sie findet. */
const SPAN: Record<number, string> = { 1: "lg:col-span-1", 2: "lg:col-span-2", 3: "lg:col-span-3", 6: "lg:col-span-6" };

/**
 * Der rote Faden als durchgehende Linie mit Knoten, direkt über den Tageskarten der Übersicht.
 * Schritte aus `kurs.faden`: im 2-Tage-Kurs Schritt 1 über Tag 1 und die Schritte 2–4 über Tag 2,
 * im 3-Tage-Kurs Schritt 1 über Tag 1, 2–3 über Tag 2 und 4 über Tag 3.
 *
 * Mit `schritt` zeigt der Faden den Stand (Spec: docs/specs/2026-11-29-kurs-startseite.md §3.3):
 * Schritte davor erledigt und die Linie bis zum aktuellen Schritt in Ziegel, der aktuelle mit „jetzt“, danach hell.
 * 0 = noch keiner erreicht, Anzahl + 1 = alle erledigt. Ohne `schritt` ist der ganze Faden gesponnen.
 */
export function RoterFaden({ schritt }: { schritt?: number }) {
  const { kurs } = useKurs();
  const tage = kurs.tage.length;
  const letzter = kurs.faden.length;
  const proTag = (tag: number) => kurs.faden.filter((d) => d.tag === tag).length;
  const stand = schritt ?? letzter + 1;
  return (
    <ol aria-label="Der rote Faden des Kurses" className="grid grid-cols-2 gap-x-3 gap-y-4 text-sm sm:grid-cols-4 lg:grid-cols-6 lg:gap-x-5">
      {kurs.faden.map((d) => {
        const jetzt = d.nr === stand;
        const offen = d.nr > stand;
        // Linie vom Knoten bis zum nächsten (beim letzten bis zum Rand): voll, sobald der nächste Schritt erreicht ist.
        const linieVoll = d.nr < stand;
        return (
          <li key={d.nr} aria-current={jetzt ? "step" : undefined} className={cn("relative", SPAN[6 / tage / proTag(d.tag)])}>
            <span
              aria-hidden="true"
              className={cn(
                "absolute left-1.5 top-[5px] hidden h-0.5 sm:block",
                d.nr < letzter ? "-right-3 lg:-right-5" : "right-0 rounded-r-full",
                linieVoll ? "bg-brand-ink" : "bg-border",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "relative block h-3 w-3 rounded-full ring-4",
                offen ? "border-2 border-input bg-card ring-background" : "bg-brand-ink",
                jetzt ? "ring-brand-soft" : !offen && "ring-background",
              )}
            />
            <span className="mt-2 block font-semibold">
              {d.nr} · {d.name}
              {jetzt && <span className="text-brand-ink"> · jetzt</span>}
              {schritt !== undefined && d.nr < stand && <span className="sr-only"> (erledigt)</span>}
            </span>
            <span className={cn("block", offen ? "text-ink-subtle" : "text-muted-foreground")}>{d.text}</span>
          </li>
        );
      })}
    </ol>
  );
}
