import { Link } from "react-router-dom";
import { ArrowRight, MonitorPlay } from "lucide-react";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { TabLink } from "@/components/kurs/TabLink";
import { TagesBalken } from "@/components/kurs/live/FahrplanLeiste";
import { useKurs } from "@/contexts/KursContext";
import { TYP_LABEL, folienLabel, stationKurztitel, type Station } from "@/data/kurs/fahrplan";
import { modulImKurs } from "@/data/kurs/kursInhalt";
import type { KursDef } from "@/data/kurs/kurse";
import { folienPfad } from "@/lib/kursPosition";
import { cn } from "@/lib/utils";
import { modulDerStation } from "./useKursStand";
import { KARTE, KNOPF_PRIMAER } from "./stil";

/** Beschriftung der Primäraktion je nach Ziel der Station. */
function zielLabel(kurs: KursDef, s: Station): string {
  if (s.typ === "gruppe") return "Zur Gruppenarbeit";
  if (s.pfad.split("#")[0].endsWith("/check")) return "Zum Wissenscheck";
  if (modulDerStation(kurs.basis, s.pfad)) return s.typ === "uebung" ? "Zur Übung" : "Zum Modul";
  return "Öffnen";
}

/**
 * Mitten im Kurs: wo der Kurs steht (Tag, Block, Station, Folie), was danach kommt, und die eine Primäraktion.
 * Steht rechts neben dem Seitentitel, damit der 2-Tage-Kurs bei 1280×800 ohne Scrollen bleibt.
 * Spec: docs/specs/2026-11-29-kurs-startseite.md §3.2
 */
export function JetztKarte({ station, aktuellesModul, className }: { station: Station; aktuellesModul?: string; className?: string }) {
  const { kurs, fp } = useKurs();
  const block = fp.blockById(station.block);
  const modul = aktuellesModul ? modulImKurs(kurs, aktuellesModul) : undefined;
  const naechste = fp.naechsteStation(station);
  // Station ohne eigene Seite (Begrüßung, Gespräch auf der Übersicht): weiter zur nächsten Station mit eigener Seite.
  const eigeneSeite = station.pfad !== kurs.basis;
  const ziel = eigeneSeite ? station : fp.stationen.slice(fp.stationIndex(station) + 1).find((s) => s.pfad !== kurs.basis);
  // Im Knopf nur der Teil vor dem Doppelpunkt („Konto einrichten“), der volle Titel steht im Tooltip.
  const zielText = !ziel ? undefined : eigeneSeite ? zielLabel(kurs, ziel) : `Weiter: ${stationKurztitel(ziel).split(":")[0]}`;

  return (
    <section aria-labelledby="jetzt" className={cn(KARTE, "px-4 py-3", className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 id="jetzt" className="eyebrow">
          Jetzt im Kurs · Tag {block.tag} · Block {block.nr} von {fp.bloeckeJeTag(block.tag)}
        </h2>
        <TagesBalken s={station} />
      </div>
      {/* Schmal: Knopf über die volle Breite unter dem Text, damit Modul und Folie lesbar bleiben. */}
      <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1 space-y-0.5">
          <p className="flex flex-wrap items-center gap-x-2 text-base font-semibold leading-6">
            <span>
              {TYP_LABEL[station.typ]}: {stationKurztitel(station)}
            </span>
            {station.optional && <OptionalBadge />}
          </p>
          <p className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
            <span className="truncate-safe" title={modul ? modul.modul.titel : block.titel}>
              {modul ? `Modul ${modul.nr} · ${modul.modul.titel}` : block.titel}
            </span>
            <span className="shrink-0">· {station.minuten} Min</span>
            {station.folien && (
              <>
                <span className="shrink-0">·</span>
                <TabLink
                  to={folienPfad(kurs, station.folien[0])}
                  tab="folien"
                  title="Im Folien-Tab öffnen"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-ink hover:underline"
                >
                  <MonitorPlay className="h-4 w-4" strokeWidth={1.75} /> {folienLabel(station)}
                </TabLink>
              </>
            )}
          </p>
          {naechste && naechste.id !== ziel?.id && (
            <p className="truncate-safe text-sm text-muted-foreground">
              Danach: <span className="text-foreground">{stationKurztitel(naechste)}</span> ({TYP_LABEL[naechste.typ]})
            </p>
          )}
        </div>
        {ziel && zielText && (
          // ⚠️ Knopf höchstens halb so breit wie die Karte und Text gekürzt: sonst drückt ein langer Stationstitel
          // die Textspalte zusammen und „Min · Folie“ läuft unter den Knopf.
          <Link
            to={ziel.pfad}
            title={eigeneSeite ? undefined : stationKurztitel(ziel)}
            className={cn(KNOPF_PRIMAER, "h-11 min-w-0 justify-center sm:h-9 sm:max-w-[50%]")}
          >
            <span className="truncate">{zielText}</span> <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          </Link>
        )}
      </div>
    </section>
  );
}
