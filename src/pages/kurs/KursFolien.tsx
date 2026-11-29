import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { KursLayout } from "@/components/kurs/KursLayout";
import { Button } from "@/components/ui/button";
import { FolieBild, useVorladen } from "@/components/kurs/live/FolieBild";
import { KursAblauf } from "@/components/kurs/live/KursAblauf";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { TabLink } from "@/components/kurs/TabLink";
import { ROUTES } from "@/lib/constants";
import { merkePosition, useZuletzt } from "@/lib/kursPosition";
import { FOLIEN_ANZAHL } from "@/data/kurs/folien";
import { TYP_LABEL, ist_mitmach, linkFuerFolie, stationById, stationFuerFolie, stationKurztitel } from "@/data/kurs/fahrplan";

const begrenzt = (n: number) => Math.min(FOLIEN_ANZAHL, Math.max(1, n));

/**
 * Folien für Teilnehmende, meist in einem eigenen Tab neben der App. Sie blättern selbst
 * (der Live-Sync ist seit 26.11.2026 entfernt). Die Lage (Tag, Block, Als Nächstes) zeigt die
 * Fußzeile der Folie selbst; darunter nur blättern, die Station und „Zur Übung“ bzw. „In der App
 * öffnen“ (App-Tab, die Folien bleiben stehen).
 */
export default function KursFolien() {
  const zuletzt = useZuletzt();
  const [params, setParams] = useSearchParams();
  const ausLink = Number(params.get("f")) || 0;
  // Ohne Link dort weiter, wo man zuletzt war (Folie oder Station aus dem App-Tab).
  const [nr, setNr] = useState<number>(() => begrenzt(ausLink || zuletzt?.folie || stationById(zuletzt?.station)?.folien[0] || 1));

  // Link aus dem App-Tab (?f=44) springt zur Folie, auch wenn der Folien-Tab schon offen ist.
  useEffect(() => {
    if (ausLink) setNr(begrenzt(ausLink));
  }, [ausLink]);

  const station = stationFuerFolie(nr);
  const link = linkFuerFolie(nr);
  const mitmach = ist_mitmach(station);
  useVorladen(nr, 0, 1);

  useEffect(() => {
    merkePosition(station.id, nr);
  }, [station.id, nr]);

  const gehe = (n: number) => {
    const z = begrenzt(n);
    setNr(z);
    setParams({ f: String(z) }, { replace: true });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowRight") gehe(nr + 1);
      else if (e.key === "ArrowLeft") gehe(nr - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <KursLayout>
      <div className="space-y-4">
        {/* Kein sichtbarer Kopf: Tag, Block und „Als Nächstes“ stehen schon in der Fußzeile der Folie. */}
        <h1 className="sr-only">Folien</h1>

        {/* Block statt einspaltigem Grid: sonst setzt der ungekürzte Stationstitel die Spaltenbreite und die Seite läuft auf dem Handy über. */}
        <div className="space-y-3">
          <div className="overflow-hidden rounded-lg border border-border">
            <FolieBild nr={nr} wichtig />
          </div>
          {/* Steuerleiste in einer Zeile: blättern · Position · Station · zur Übung */}
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <Button variant="outline" size="icon" onClick={() => gehe(nr - 1)} disabled={nr <= 1} aria-label="Vorherige Folie" title="Vorherige Folie (←)">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="min-w-[3.5rem] text-center tabular-nums text-muted-foreground" aria-label={`Folie ${nr} von ${FOLIEN_ANZAHL}`}>
              {nr} / {FOLIEN_ANZAHL}
            </span>
            <Button variant="outline" size="icon" onClick={() => gehe(nr + 1)} disabled={nr >= FOLIEN_ANZAHL} aria-label="Nächste Folie" title="Nächste Folie (→)">
              <ChevronRight className="h-4 w-4" />
            </Button>
            {/* Auf dem Handy eigene Zeile unter den Knöpfen, sonst bliebe nur „Übu…“ */}
            <span className="flex min-w-0 flex-1 items-center gap-1.5 px-2 text-muted-foreground max-sm:order-last max-sm:basis-full max-sm:px-1">
              <span className="truncate-safe" title={`${TYP_LABEL[station.typ]}: ${stationKurztitel(station)}`}>
                {TYP_LABEL[station.typ]}: {stationKurztitel(station)}
              </span>
              {station.optional && <OptionalBadge />}
            </span>
            <TabLink
              to={mitmach ? station.pfad : link}
              tab="app"
              title="Öffnet im App-Tab, die Folien bleiben hier offen"
              className={
                mitmach
                  ? "ml-auto inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary-deep"
                  : "ml-auto inline-flex h-10 items-center gap-2 rounded-md border border-input bg-card px-4 font-semibold hover:bg-accent"
              }
            >
              {mitmach ? `Zur ${station.typ === "gruppe" ? "Gruppenarbeit" : "Übung"}` : "In der App öffnen"}
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </TabLink>
          </div>
        </div>

        <section aria-labelledby="ablauf" className="space-y-3">
          <h2 id="ablauf" className="text-xl font-semibold">
            Ablauf
          </h2>
          <KursAblauf aktiv={station.id} onWahl={(s) => gehe(s.folien[0])} />
        </section>
        <p className="text-sm text-muted-foreground">
          Für die Kursleitung:{" "}
          <Link to={ROUTES.KURS_PRAESENTATION} className="font-semibold text-brand-ink hover:underline">
            Präsentieren
          </Link>
        </p>
      </div>
    </KursLayout>
  );
}
