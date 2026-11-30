import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { UebungsKnopf, UebungsPanel, useUebungsStand } from "@/components/kurs/uebung/UebungenAufUebersicht";
import { useKurs } from "@/contexts/KursContext";
import { DISZIPLIN_LABEL } from "@/data/kurs/lernpfad";
import type { ModulImKurs } from "@/data/kurs/kursInhalt";
import type { KursTag } from "@/data/kurs/kurse";
import { cn } from "@/lib/utils";
import { KARTE } from "./stil";

interface ZeileProps {
  x: ModulImKurs;
  jetzt: boolean;
  offen: boolean;
  umschalten: () => void;
  kompakt: boolean;
}

/**
 * Eine Zeile je Modul. Die ganze Zeile führt zum Modul (Link über die volle Fläche); der Übungs-Chip liegt darüber
 * und klappt die Übungen des Moduls direkt unter der Zeile auf. Im 3-Tage-Kurs (`kompakt`) stehen Chip, Dauer und
 * Pfeil unter dem Titel, damit er die ganze Breite hat.
 */
function ModulZeile({ x, jetzt, offen, umschalten, kompakt }: ZeileProps) {
  const { kursPfad } = useKurs();
  const { modul: m, nr } = x;
  const panelId = `uebungen-${m.id}`;
  const knopf = <UebungsKnopf modulId={m.id} offen={offen} onClick={umschalten} panelId={panelId} />;
  const pfeil = <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />;
  return (
    <li>
      {/* Drei Rasterzellen: Nummer, Titel, Übungen + Dauer + Pfeil. Einzeilig ab sm im 2-Tage-Kurs; sonst (schmal,
          oder drei Tageskarten nebeneinander) rutscht die dritte Zelle in eine zweite Zeile unter den Titel. */}
      <div
        className={cn(
          "group relative grid items-center gap-x-3 gap-y-1 px-4 py-2 transition-colors duration-100 hover:bg-accent",
          kompakt ? "grid-cols-[1.75rem_minmax(0,1fr)]" : "grid-cols-[1.75rem_minmax(0,1fr)] sm:grid-cols-[1.75rem_minmax(0,1fr)_auto]",
          jetzt && "bg-brand-soft hover:bg-brand-soft",
        )}
      >
        <span
          className={cn(
            "row-span-2 flex h-7 w-7 items-center justify-center self-center rounded-full border text-sm font-semibold tabular-nums",
            !kompakt && "sm:row-span-1",
            jetzt ? "border-primary bg-primary text-primary-foreground" : "border-input",
          )}
        >
          {nr}
        </span>
        <span className="flex min-w-0 flex-wrap items-center gap-x-2">
          <Link
            to={kursPfad(m.id)}
            aria-current={jetzt ? "step" : undefined}
            title={`Disziplin: ${DISZIPLIN_LABEL[m.disziplin]}`}
            className="font-semibold leading-snug after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
          >
            {m.titel}
          </Link>
          {/* über der Linkfläche, damit der Tooltip (warum optional) erreichbar bleibt */}
          {x.optional && (
            <span className="relative z-10">
              <OptionalBadge title={m.optionalHinweis} />
            </span>
          )}
          {jetzt && <span className="text-xs font-semibold text-brand-soft-ink">jetzt</span>}
        </span>
        <span className={cn("col-start-2 flex items-center gap-3 whitespace-nowrap text-xs text-ink-subtle", !kompakt && "sm:col-start-auto")}>
          {knopf}
          {m.dauer}
          <span className={cn("ml-auto", !kompakt && "sm:ml-0")}>{pfeil}</span>
        </span>
      </div>
      {offen && <UebungsPanel modulId={m.id} id={panelId} />}
    </li>
  );
}

interface TagesKarteProps {
  tag: KursTag;
  /** Alle Module des Tages (für Kopf und Stand). */
  module: ModulImKurs[];
  /** Angezeigte Module (nach dem Kurs ggf. nur die mit offenen Übungen). */
  sichtbar: ModulImKurs[];
  kompakt: boolean;
  heute?: boolean;
  /** Unter lg eingeklappt (im Kurs: alle Tage außer heute). */
  klappbar?: boolean;
  aktuellesModul?: string;
  offen: string | null;
  setOffen: (id: string | null) => void;
}

/**
 * Tageskarte der Übersicht: Kopf mit Zahl der Module und eigenem Übungsstand, im Kurs die Marke „Heute“.
 * Unter lg steht der heutige Tag oben, die anderen sind eingeklappt. Spec: docs/specs/2026-11-29-kurs-startseite.md §3.4
 */
export function TagesKarte({ tag: t, module, sichtbar, kompakt, heute, klappbar, aktuellesModul, offen, setOffen }: TagesKarteProps) {
  const stand = useUebungsStand(module.map((x) => x.modul.id));
  const [auf, setAuf] = useState(false);
  const listeId = `module-tag-${t.tag}`;
  return (
    <section aria-labelledby={`t${t.tag}`} className={cn(KARTE, "overflow-hidden", heute && "order-first lg:order-none")}>
      {/* Drei Karten nebeneinander: Kopf immer zweizeilig, damit die Zeilen aller Tage auf gleicher Höhe beginnen. */}
      <div
        className={cn("border-b border-border px-4 py-2.5", kompakt ? "space-y-0.5" : "flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5")}
        title={t.text}
      >
        <h2 id={`t${t.tag}`} className="flex items-center gap-2 font-semibold">
          Tag {t.tag} · {t.titel}
          {heute && <span className="rounded bg-brand-soft px-1.5 py-0.5 text-xs font-semibold text-brand-soft-ink">Heute</span>}
        </h2>
        <p className="text-xs tabular-nums text-muted-foreground">
          {module.length} Module
          {stand.gesamt > 0 && ` · Übungen ${stand.fertig} von ${stand.gesamt}`}
        </p>
      </div>
      {klappbar && (
        <button
          type="button"
          aria-expanded={auf}
          aria-controls={listeId}
          onClick={() => setAuf(!auf)}
          className="flex min-h-11 w-full items-center justify-between px-4 text-sm font-semibold text-brand-ink hover:bg-accent lg:hidden"
        >
          {auf ? "Module ausblenden" : `${module.length} Module anzeigen`}
          <ChevronDown className={cn("h-4 w-4 transition-transform", auf && "rotate-180")} strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
      <ol id={listeId} className={cn("divide-y divide-border", klappbar && !auf && "hidden lg:block", klappbar && "border-t border-border lg:border-t-0")}>
        {sichtbar.map((x) => (
          <ModulZeile
            key={x.modul.id}
            x={x}
            jetzt={x.modul.id === aktuellesModul}
            offen={offen === x.modul.id}
            umschalten={() => setOffen(offen === x.modul.id ? null : x.modul.id)}
            kompakt={kompakt}
          />
        ))}
      </ol>
      {sichtbar.length === 0 && <p className="px-4 py-3 text-sm text-muted-foreground">Alle Übungen dieses Tages erledigt.</p>}
    </section>
  );
}
