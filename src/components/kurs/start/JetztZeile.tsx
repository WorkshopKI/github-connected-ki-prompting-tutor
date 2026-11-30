import { Link } from "react-router-dom";
import { ArrowRight, MapPin, MonitorPlay } from "lucide-react";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { TabLink } from "@/components/kurs/TabLink";
import { useKurs } from "@/contexts/KursContext";
import { TYP_LABEL, folienLabel, stationKurztitel, type Station } from "@/data/kurs/fahrplan";
import type { KursDef } from "@/data/kurs/kurse";
import { folienPfad } from "@/lib/kursPosition";
import { cn } from "@/lib/utils";
import { modulDerStation } from "./useKursStand";
import { KNOPF_PRIMAER } from "./stil";

/* ── Jetzt im Kurs, in der Tageskarte ──
 * Die Übersicht zeigt die Position an genau einer Stelle: in der Tageskarte von heute. Ist die Station eine
 * Modulseite, wird die Zeile des Moduls zur Jetzt-Zeile; sonst (Gruppenarbeit, Wissenscheck, Begrüßung …) steht die
 * Station als eigene Zeile zwischen den Modulen, dort, wo sie im Ablauf liegt.
 * Raster wie die Modulzeile: Nummer | Titel, darunter die Angaben | ab sm rechts die Primäraktion (mobil darunter).
 * Spec: docs/specs/2026-11-29-kurs-startseite.md §3.2
 */

export interface JetztImKurs {
  station: Station;
  /** Modul, dessen Seite die Station ist. */
  modul?: string;
  /** Ohne Modul: Modul, nach dessen Zeile die Station steht (fehlt → ganz oben). */
  nach?: string;
}

/** Beschriftung der Primäraktion je nach Ziel der Station. */
function zielLabel(kurs: KursDef, s: Station): string {
  if (s.typ === "gruppe") return "Zur Gruppenarbeit";
  if (s.pfad.split("#")[0].endsWith("/check")) return "Zum Wissenscheck";
  if (modulDerStation(kurs.basis, s.pfad)) return s.typ === "uebung" ? "Zur Übung" : "Zum Modul";
  return "Öffnen";
}

/** Modul der nächsten Station, wenn sie eine Modulseite ist (diese Zeile trägt dann „als Nächstes“). */
export function useNaechstesModul(station?: Station): string | undefined {
  const { kurs, fp } = useKurs();
  const naechste = station && fp.naechsteStation(station);
  return naechste ? modulDerStation(kurs.basis, naechste.pfad) : undefined;
}

/** Ziel der Primäraktion: die Station selbst oder, ohne eigene Seite (Begrüßung, Gespräch), die nächste mit eigener Seite. */
function useZiel(station: Station) {
  const { kurs, fp } = useKurs();
  const eigeneSeite = station.pfad !== kurs.basis;
  const ziel = eigeneSeite ? station : fp.stationen.slice(fp.stationIndex(station) + 1).find((s) => s.pfad !== kurs.basis);
  // Im Knopf nur der Teil vor dem Doppelpunkt („Konto einrichten“), der volle Titel steht im Tooltip.
  const text = !ziel ? undefined : eigeneSeite ? zielLabel(kurs, ziel) : `Weiter: ${stationKurztitel(ziel).split(":")[0]}`;
  return { ziel, text, eigeneSeite };
}

interface InfoProps {
  station: Station;
  /** Titel der Zeile; die Station nennt ihren eigenen Titel nur, wenn er davon abweicht. In der Modulzeile entfällt
   *  auch die Dauer der Station, dort steht schon die des Moduls. */
  zeilenTitel?: string;
  /** Die nächste Station ist als Zeile markiert, „Danach“ entfällt. */
  naechsteMarkiert: boolean;
  className?: string;
}

/** Angaben der Jetzt-Zeile in einer Zeile: Typ, Dauer, Folie (Link in den Folien-Tab), ggf. „danach …“. */
export function JetztInfo({ station, zeilenTitel, naechsteMarkiert, className }: InfoProps) {
  const { kurs, fp } = useKurs();
  const { ziel } = useZiel(station);
  const naechste = fp.naechsteStation(station);
  const titel = stationKurztitel(station);
  const danach = naechste && !naechsteMarkiert && naechste.id !== ziel?.id;
  const teile = [
    <span key="typ" className={cn("font-semibold text-brand-soft-ink", zeilenTitel && titel !== zeilenTitel ? "min-w-0 truncate" : "shrink-0")}>
      {TYP_LABEL[station.typ]}
      {zeilenTitel && titel !== zeilenTitel && `: ${titel}`}
    </span>,
    !zeilenTitel && <span key="min">{station.minuten} Min</span>,
    station.folien && (
      <TabLink
        key="folie"
        to={folienPfad(kurs, station.folien[0])}
        tab="folien"
        title="Im Folien-Tab öffnen"
        className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-ink hover:underline"
      >
        <MonitorPlay className="h-3.5 w-3.5" strokeWidth={1.75} /> {folienLabel(station)}
      </TabLink>
    ),
    danach && (
      <span key="danach" className="min-w-0 shrink-[10] truncate" title={`Danach: ${stationKurztitel(naechste)} (${TYP_LABEL[naechste.typ]})`}>
        danach <span className="text-foreground">{stationKurztitel(naechste)}</span>
      </span>
    ),
  ].filter(Boolean);
  return (
    // über der Linkfläche der Modulzeile, damit die Folie ein eigenes Ziel hat
    <p className={cn("relative z-10 flex min-w-0 items-center gap-x-1.5 whitespace-nowrap text-xs text-muted-foreground", className)}>
      {teile.map((t, i) => (
        <span key={i} className="contents">
          {i > 0 && <span aria-hidden="true">·</span>}
          {t}
        </span>
      ))}
    </p>
  );
}

/** Die eine Primäraktion der Übersicht im Kurs. */
export function JetztKnopf({ station, className }: { station: Station; className?: string }) {
  const { ziel, text, eigeneSeite } = useZiel(station);
  if (!ziel || !text) return null;
  return (
    <Link
      to={ziel.pfad}
      title={eigeneSeite ? undefined : stationKurztitel(ziel)}
      className={cn(KNOPF_PRIMAER, "relative z-10 h-11 min-w-0 justify-center sm:h-8 sm:max-w-[14rem]", className)}
    >
      <span className="truncate">{text}</span> <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
    </Link>
  );
}

/** Eigene Zeile für eine Station ohne Modul, an ihrer Stelle im Ablauf des Tages. */
export function StationZeile({ station, naechsteMarkiert }: { station: Station; naechsteMarkiert: boolean }) {
  return (
    <li
      aria-current="step"
      className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-3 gap-y-0.5 bg-brand-soft px-4 py-2 lg:py-1.5 sm:grid-cols-[1.75rem_minmax(0,1fr)_auto]"
    >
      <span className="row-span-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
        <MapPin className="h-4 w-4" strokeWidth={1.75} />
      </span>
      <span className="flex min-w-0 flex-wrap items-center gap-x-2 font-semibold leading-snug">
        {stationKurztitel(station)}
        {station.optional && <OptionalBadge />}
        <span className="text-xs font-semibold text-brand-soft-ink">jetzt</span>
      </span>
      <JetztKnopf station={station} className="col-span-2 row-start-3 mt-1.5 sm:col-span-1 sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:mt-0" />
      <JetztInfo station={station} naechsteMarkiert={naechsteMarkiert} className="col-start-2" />
    </li>
  );
}
