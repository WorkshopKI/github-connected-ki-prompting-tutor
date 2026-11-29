import { Check, ChevronDown, GraduationCap } from "lucide-react";
import { UebungsListe } from "./UebungsListe";
import { useErledigt } from "./useErledigt";
import { uebungenFuer } from "@/data/kurs/uebungen";
import { uebungenImKurs } from "@/data/kurs/kursInhalt";
import { useKurs } from "@/contexts/KursContext";
import { cn } from "@/lib/utils";

/**
 * Übungen direkt auf der Kursübersicht: Jede Modulzeile mit Übungen hat einen leisen Chip mit dem Stand („1/3 Übungen“),
 * der die Übungen unter der Zeile aufklappt. So muss niemand fürs Üben in ein eigenes Menü springen.
 * Spec: docs/specs/2026-11-29-kurs-startseite.md (§3.4)
 */

export interface UebungsStand {
  gesamt: number;
  fertig: number;
}

/** Stand der Übungen zu einem oder mehreren Modulen. */
export function useUebungsStand(modulIds: readonly string[]): UebungsStand {
  const { erledigt } = useErledigt();
  const liste = modulIds.flatMap((id) => uebungenFuer(id));
  return { gesamt: liste.length, fertig: liste.filter((u) => erledigt.includes(u.id)).length };
}

/** Chip am Modul: zeigt den Stand und klappt die Übungen auf (nichts, wenn das Modul keine hat). Mobil 44 px hoch. */
export function UebungsKnopf({ modulId, offen, onClick, panelId }: { modulId: string; offen: boolean; onClick: () => void; panelId: string }) {
  const { gesamt, fertig } = useUebungsStand([modulId]);
  if (!gesamt) return null;
  const alle = fertig === gesamt;
  return (
    <button
      type="button"
      aria-expanded={offen}
      aria-controls={panelId}
      title={`${fertig} von ${gesamt} ${gesamt === 1 ? "Übung" : "Übungen"} erledigt`}
      onClick={onClick}
      className={cn(
        "relative z-10 inline-flex h-11 items-center gap-1 rounded-md px-3 text-xs font-semibold tabular-nums transition-colors duration-100 sm:h-7 sm:px-2",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        offen
          ? "bg-brand-soft text-brand-soft-ink ring-1 ring-inset ring-brand-ink"
          : alle
            ? "bg-success-soft text-success hover:ring-1 hover:ring-inset hover:ring-success"
            : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground",
      )}
    >
      {alle ? <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> : <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />}
      {/* Kurz „1/3“, damit Modultitel einzeilig bleiben; das Wort steht im Tageskopf und für Screenreader hier. */}
      {fertig}/{gesamt}
      <span className="sr-only">{gesamt === 1 ? "Übung" : "Übungen"} erledigt</span>
      <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", offen && "rotate-180")} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}

export function UebungsPanel({ modulId, id }: { modulId: string; id: string }) {
  return (
    <div id={id} className="border-t border-border bg-background px-3 py-3">
      <UebungsListe uebungen={uebungenFuer(modulId)} />
    </div>
  );
}

/** Balken in Ziegel (Fortschritt); Grün bleibt „erledigt“ vorbehalten. */
export function StandBalken({ anteil, className }: { anteil: number; className?: string }) {
  return (
    <div className={cn("h-2 overflow-hidden rounded bg-muted", className)}>
      <div className="h-full bg-primary transition-all" style={{ width: `${Math.round(anteil * 100)}%` }} />
    </div>
  );
}

/** Gesamtstand der Übungen des offenen Kurses. */
export function useKursUebungen() {
  const { erledigt } = useErledigt();
  const liste = uebungenImKurs(useKurs().kurs);
  const offen = liste.filter((u) => !erledigt.includes(u.id));
  return { liste, offen, fertig: liste.length - offen.length };
}

/** Gesamtstand der Übungen des offenen Kurses als Balken. */
export function UebungsFortschritt({ className }: { className?: string }) {
  const { liste, fertig } = useKursUebungen();
  return (
    <div className={cn("min-w-[12rem]", className)}>
      <div className="mb-1 flex justify-between gap-3 text-sm">
        <span className="font-semibold">Übungen erledigt</span>
        <span className="tabular-nums text-muted-foreground">
          {fertig} von {liste.length}
        </span>
      </div>
      <StandBalken anteil={liste.length ? fertig / liste.length : 0} />
    </div>
  );
}
