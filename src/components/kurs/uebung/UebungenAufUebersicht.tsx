import { CheckCircle2, ChevronDown, GraduationCap } from "lucide-react";
import { UebungsListe } from "./UebungsListe";
import { useErledigt } from "./useErledigt";
import { uebungenFuer } from "@/data/kurs/uebungen";
import { uebungenImKurs } from "@/data/kurs/kursInhalt";
import { useKurs } from "@/contexts/KursContext";
import { cn } from "@/lib/utils";

/**
 * Übungen direkt auf der Kursübersicht: Jede Modulzeile mit Übungen hat einen Knopf mit dem Stand („0/3 Übungen“),
 * der die Übungen unter der Zeile aufklappt. So muss niemand fürs Üben in ein eigenes Menü springen.
 */

function useStand(modulId: string) {
  const { erledigt } = useErledigt();
  const liste = uebungenFuer(modulId);
  return { gesamt: liste.length, fertig: liste.filter((u) => erledigt.includes(u.id)).length };
}

/** Knopf am Modul: zeigt den Stand und klappt die Übungen auf (nichts, wenn das Modul keine hat). */
export function UebungsKnopf({ modulId, offen, onClick, panelId }: { modulId: string; offen: boolean; onClick: () => void; panelId: string }) {
  const { gesamt, fertig } = useStand(modulId);
  if (!gesamt) return null;
  const alle = fertig === gesamt;
  return (
    <button
      type="button"
      aria-expanded={offen}
      aria-controls={panelId}
      onClick={onClick}
      className={cn(
        "relative z-10 inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold tabular-nums",
        offen ? "border-brand-ink bg-brand-soft text-brand-soft-ink" : "border-input bg-card text-foreground hover:bg-accent",
      )}
    >
      {alle ? <CheckCircle2 className="h-4 w-4 text-success" strokeWidth={1.75} aria-label="alle erledigt" /> : <GraduationCap className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
      {fertig}/{gesamt} {gesamt === 1 ? "Übung" : "Übungen"}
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

/** Gesamtstand der Übungen des offenen Kurses als Balken. */
export function UebungsFortschritt({ className }: { className?: string }) {
  const { erledigt } = useErledigt();
  const liste = uebungenImKurs(useKurs().kurs);
  const n = liste.filter((u) => erledigt.includes(u.id)).length;
  return (
    <div className={cn("min-w-[12rem]", className)}>
      <div className="mb-1 flex justify-between gap-3 text-sm">
        <span className="font-semibold">Übungen erledigt</span>
        <span className="tabular-nums text-muted-foreground">
          {n} von {liste.length}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded bg-muted">
        <div className="h-full bg-success transition-all" style={{ width: `${(n / liste.length) * 100}%` }} />
      </div>
    </div>
  );
}
