import type { ReactNode } from "react";
import { Clock, PlayCircle } from "lucide-react";
import { animationenNachLektion, lektionLabel, type ImKurs } from "@/data/kurs/erklaertImKurs";
import type { ErklaerEintrag } from "@/data/kurs/erklaert";
import type { KursDef } from "@/data/kurs/kurse";
import { cn } from "@/lib/utils";
import { TagKlappKnopf } from "@/components/kurs/TagKlappKnopf";
import { useTageZu } from "@/hooks/useTageZu";

/** Karteninhalt einer Animation mit ihrer Lektion (App und Offline-Fassung); das Symbol steht vor dem Titel, nicht darüber. */
export function ErklaertKarteInhalt({ e, k }: { e: ErklaerEintrag; k?: ImKurs }) {
  const fertig = !!e.komponente;
  const Symbol = fertig ? PlayCircle : Clock;
  return (
    <div className="flex gap-2.5">
      <Symbol className={cn("mt-0.5 h-5 w-5 shrink-0", fertig ? "text-brand-ink" : "text-muted-foreground")} />
      <div className="min-w-0">
        <div className="font-semibold leading-snug">{e.titel}</div>
        <div className="text-sm leading-snug text-muted-foreground">{e.frage}</div>
        <div className="mt-1 text-xs text-ink-subtle">
          {k ? (k.folie ? `Folie ${k.folie} · ${k.station.titel}` : k.station.titel) : e.gruppe}
          {!fertig && " · in Vorbereitung"}
        </div>
      </div>
    </div>
  );
}

const KARTE = "rounded-lg border border-border bg-card px-4 py-3 hover:border-input";

/**
 * Übersicht „KI erklärt“ nach Kursablauf: je Lektion (Tag · Block) die Animationen in der
 * Reihenfolge, in der sie im Kurs gezeigt werden. `verlinke` liefert den Link (Router oder #/slug).
 * Kompakt, damit die Übersicht ohne viel Scrollen auskommt: ab `lg` steht die Lektion links neben ihren Karten,
 * auf breiten Schirmen (Seite mit bis zu 100rem) vier Karten nebeneinander.
 */
export function ErklaertNachLektion({
  kurs,
  verlinke,
}: {
  kurs: KursDef;
  verlinke: (e: ErklaerEintrag, inhalt: ReactNode, className: string) => ReactNode;
}) {
  const { istZu, umschalten } = useTageZu(kurs);
  const gruppen = animationenNachLektion(kurs);
  const ersteDesTages = (i: number) => !!gruppen[i].block && gruppen[i - 1]?.block?.tag !== gruppen[i].block!.tag;
  return (
    <div className="divide-y divide-border">
      {gruppen.map((g, i) => {
        const tag = g.block?.tag;
        const zu = tag !== undefined && istZu(tag);
        // Ausgeblendeter Tag: eine Zeile statt seiner Lektionen.
        if (zu && !ersteDesTages(i)) return null;
        if (zu) {
          const amTag = gruppen.filter((x) => x.block?.tag === tag);
          const anzahl = amTag.reduce((n, x) => n + x.eintraege.length, 0);
          return (
            <section key={`tag-${tag}`} aria-label={`Tag ${tag}, ausgeblendet`} className="grid gap-x-8 gap-y-1 py-3 lg:grid-cols-[13rem_minmax(0,1fr)]">
              <div>
                <div className="mb-0.5 flex items-center justify-between gap-2">
                  <p className="eyebrow">Tag {tag}</p>
                  <TagKlappKnopf tag={tag} zu umschalten={() => umschalten(tag)} />
                </div>
                <h2 className="font-semibold leading-snug">{kurs.tage.find((t) => t.tag === tag)?.titel}</h2>
              </div>
              <p className="text-sm text-muted-foreground lg:self-end">
                {anzahl} {anzahl === 1 ? "Animation" : "Animationen"}: {amTag.map((x) => x.block!.titel).join(" · ")}
              </p>
            </section>
          );
        }
        return (
        <section key={g.block?.id ?? "weitere"} className="grid gap-x-8 gap-y-3 py-4 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <div>
            <div className="mb-0.5 flex items-center justify-between gap-2">
              <p className="eyebrow">{g.block ? `Tag ${g.block.tag}` : "Weitere"}</p>
              {tag !== undefined && ersteDesTages(i) && <TagKlappKnopf tag={tag} zu={false} umschalten={() => umschalten(tag)} />}
            </div>
            <h2 className="font-semibold leading-snug">{g.block ? g.block.titel : "Ohne feste Stelle im Kurs"}</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 min-[1680px]:grid-cols-4">
            {g.eintraege.map(({ e, k }) =>
              e.komponente ? (
                <div key={e.slug} className="contents">
                  {verlinke(e, <ErklaertKarteInhalt e={e} k={k} />, KARTE)}
                </div>
              ) : (
                <div key={e.slug} className="rounded-lg border border-dashed border-border px-4 py-3 opacity-70">
                  <ErklaertKarteInhalt e={e} k={k} />
                </div>
              ),
            )}
          </div>
        </section>
        );
      })}
    </div>
  );
}

/** Eyebrow über einer Animation: ihre Lektion im Kurs. */
export function lektionEyebrow(kurs: KursDef, e: ErklaerEintrag, k?: ImKurs): string {
  return k ? `KI erklärt · ${lektionLabel(kurs, k)}` : `KI erklärt · ${e.gruppe}`;
}
