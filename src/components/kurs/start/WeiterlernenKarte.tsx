import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MonitorPlay } from "lucide-react";
import { TabLink } from "@/components/kurs/TabLink";
import { StandBalken, useKursUebungen } from "@/components/kurs/uebung/UebungenAufUebersicht";
import { useKurs } from "@/contexts/KursContext";
import { moduleImKurs, modulImKurs } from "@/data/kurs/kursInhalt";
import { cn } from "@/lib/utils";
import { KARTE, KNOPF_PRIMAER } from "./stil";

/**
 * Nach dem Kurs (Position auf der letzten Station): Stand der Übungen, die nächste offene Übung als Primäraktion,
 * dazu die optionalen Module zum Nachholen. Sind alle Übungen erledigt, führt sie zum Wissenscheck.
 * Spec: docs/specs/2026-11-29-kurs-startseite.md §3.2
 */
export function WeiterlernenKarte({ className }: { className?: string }) {
  const { kurs, kursPfad } = useKurs();
  const { liste, offen, fertig } = useKursUebungen();
  const naechste = offen[0];
  const modul = naechste ? modulImKurs(kurs, naechste.modul) : undefined;
  const optionale = moduleImKurs(kurs).filter((x) => x.optional);

  return (
    <section aria-labelledby="weiterlernen" className={cn(KARTE, "px-4 py-3", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="weiterlernen" className="eyebrow">Weiterlernen</h2>
        <span className="text-sm tabular-nums text-muted-foreground">
          {fertig} von {liste.length} Übungen erledigt
        </span>
      </div>
      <StandBalken anteil={liste.length ? fertig / liste.length : 0} className="mt-1.5" />
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div className="min-w-0 text-sm">
          {naechste ? (
            <>
              <p className="text-muted-foreground">Als Nächstes offen:</p>
              <p className="truncate-safe text-base font-semibold leading-6">{naechste.titel}</p>
              {modul && <p className="truncate-safe text-muted-foreground">Modul {modul.nr} · {modul.modul.titel}</p>}
            </>
          ) : (
            <p className="text-base font-semibold leading-6">Alle Übungen erledigt.</p>
          )}
        </div>
        <Link to={naechste ? `${kursPfad(naechste.modul)}#ueben` : kursPfad("check")} className={cn(KNOPF_PRIMAER, "h-11 justify-center sm:h-9")}>
          {naechste ? "Übung fortsetzen" : "Zum Wissenscheck"} <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </Link>
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-3 border-t border-border pt-2 text-xs text-ink-subtle">
        {optionale.length > 0 ? (
          <p className="min-w-0 truncate-safe">
            Optional im Kurs:{" "}
            {optionale.map((x, i) => (
              <Fragment key={x.modul.id}>
                {i > 0 && " · "}
                <Link to={kursPfad(x.modul.id)} className="font-semibold text-brand-ink hover:underline">
                  {x.modul.titel}
                </Link>
              </Fragment>
            ))}
          </p>
        ) : (
          <span />
        )}
        <TabLink to={kursPfad("folien")} tab="folien" className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-ink hover:underline">
          <MonitorPlay className="h-3.5 w-3.5" strokeWidth={1.75} /> Folien ansehen
        </TabLink>
      </div>
    </section>
  );
}
