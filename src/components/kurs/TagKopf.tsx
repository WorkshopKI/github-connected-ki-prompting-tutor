import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Kurstage ein- und ausblenden ──
 * Der ganze Tageskopf ist die Klickfläche (Knopf in der Überschrift, per ::after über den Kopf gezogen), rechts zeigt
 * nur ein Pfeil den Zustand. Der Zustand kommt aus `useTageZu`. Der Kopf braucht `relative` und `group`.
 */

/** Klassen für den Knopf in der Überschrift: Klickfläche über den ganzen (relativen) Kopf. */
export const KOPF_KNOPF =
  "text-left after:absolute after:inset-0 after:rounded focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring print:after:hidden";

/** Pfeil rechts im Tageskopf: zeigt nach oben, solange der Tag offen ist. */
export function TagChevron({ zu, className }: { zu: boolean; className?: string }) {
  return (
    <ChevronDown
      aria-hidden="true"
      strokeWidth={1.75}
      className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-foreground print:hidden", !zu && "rotate-180", className)}
    />
  );
}

interface TagKopfProps {
  tag: number;
  /** Titel unter der Zeile „Tag n“; ohne Titel ist nur diese Zeile der Kopf (KI erklärt, Lektion darunter). */
  titel?: ReactNode;
  zu: boolean;
  umschalten: () => void;
  id?: string;
  className?: string;
}

/** Tageskopf in der linken Spalte (Gruppenarbeit, Wissenscheck, KI erklärt): „TAG 1“, Titel, Pfeil. */
export function TagKopf({ tag, titel, zu, umschalten, id, className }: TagKopfProps) {
  // Ohne Titel ist es nur der Schalter über einer eigenen Überschrift (der Lektion), selbst keine Überschrift.
  const Kopf = titel ? "h2" : "div";
  return (
    <div className={cn("group relative flex items-start justify-between gap-2", className)}>
      <Kopf id={id} className="min-w-0">
        <button type="button" aria-expanded={!zu} onClick={umschalten} className={KOPF_KNOPF}>
          <span className={cn("eyebrow block", titel && "mb-0.5")}>Tag {tag}</span>
          {titel && <span className="block font-semibold leading-snug">{titel}</span>}
        </button>
      </Kopf>
      <TagChevron zu={zu} />
    </div>
  );
}
