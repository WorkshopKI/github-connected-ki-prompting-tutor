import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Knopf „Ausblenden / Einblenden“ für einen Kurstag; der Zustand kommt aus `useTageZu`.
 * `nurSymbol`: nur der Pfeil (Tageskarten der Übersicht), die Beschriftung dann für Screenreader.
 */
export function TagKlappKnopf({ tag, zu, umschalten, nurSymbol, className }: { tag: number; zu: boolean; umschalten: () => void; nurSymbol?: boolean; className?: string }) {
  const text = zu ? "Einblenden" : "Ausblenden";
  return (
    <button
      type="button"
      aria-expanded={!zu}
      onClick={umschalten}
      title={`Tag ${tag} ${text.toLowerCase()}`}
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded text-xs font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring print:hidden",
        nurSymbol && "h-7 w-7 justify-center hover:bg-accent",
        className,
      )}
    >
      {nurSymbol ? <span className="sr-only">{`Tag ${tag} ${text.toLowerCase()}`}</span> : <>
        {text}
        <span className="sr-only"> Tag {tag}</span>
      </>}
      <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", !zu && "rotate-180")} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
