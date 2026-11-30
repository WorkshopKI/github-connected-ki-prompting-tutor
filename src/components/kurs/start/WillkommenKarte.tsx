import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MonitorPlay } from "lucide-react";
import { TabLink } from "@/components/kurs/TabLink";
import { useKurs } from "@/contexts/KursContext";
import { modulImKurs } from "@/data/kurs/kursInhalt";
import { cn } from "@/lib/utils";
import { KARTE, KNOPF_PRIMAER, LINK_LEISE } from "./stil";

function Schritt({ nr, titel, children, aktion }: { nr: number; titel: string; children: ReactNode; aktion?: ReactNode }) {
  return (
    <li className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold tabular-nums text-brand-soft-ink">{nr}</span>
      <div className="space-y-1">
        <p className="font-semibold leading-7">{titel}</p>
        <p className="text-sm text-muted-foreground">{children}</p>
        {aktion && <div className="pt-1">{aktion}</div>}
      </div>
    </li>
  );
}

/**
 * Erster Besuch (noch keine Position gespeichert): wie man im Kurs arbeitet, in drei Schritten.
 * Weicht der Jetzt-Karte, sobald eine Folie oder Kursseite offen war. Spec: docs/specs/2026-11-29-kurs-startseite.md §3.2
 */
export function WillkommenKarte() {
  const { kurs, kursPfad } = useKurs();
  const konto = modulImKurs(kurs, "konto-einrichten");
  return (
    <section aria-labelledby="willkommen" className={cn(KARTE, "px-4 py-4")}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 id="willkommen" className="font-semibold">Willkommen im Kurs</h2>
        <p className="text-sm text-muted-foreground">Zwei Tabs: die Folien zum Mitblättern, diese Seite zum Üben.</p>
      </div>
      <ol className="mt-4 grid gap-5 md:grid-cols-3">
        <Schritt
          nr={1}
          titel="Folien im zweiten Tab öffnen"
          aktion={
            <TabLink to={kursPfad("folien")} tab="folien" title="Öffnet die Folien in einem zweiten Tab; diese Seite bleibt offen" className={KNOPF_PRIMAER}>
              <MonitorPlay className="h-4 w-4" strokeWidth={1.75} /> Folien öffnen
            </TabLink>
          }
        >
          Dort blätterst du mit, hier übst du. Beide Tabs finden sich gegenseitig.
        </Schritt>
        <Schritt
          nr={2}
          titel="Bei Claude oder ChatGPT anmelden"
          aktion={
            konto && (
              <Link to={kursPfad(konto.modul.id)} className={cn(LINK_LEISE, "text-sm")}>
                Modul {konto.nr}: Einstellungen prüfen <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            )
          }
        >
          Ein vorhandenes Konto reicht. Noch keins? Modul {konto?.nr ?? 1} zeigt, wie du eins anlegst und sicher einstellst.
        </Schritt>
        <Schritt nr={3} titel="Übungen hier abhaken">
          Jedes Modul hat Übungen zum Selbstcheck. Dein Stand bleibt in diesem Browser, ohne Anmeldung.
        </Schritt>
      </ol>
    </section>
  );
}
