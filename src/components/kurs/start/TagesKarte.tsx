import { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { UebungsKnopf, UebungsPanel, useUebungsStand } from "@/components/kurs/uebung/UebungenAufUebersicht";
import { useKurs } from "@/contexts/KursContext";
import { DISZIPLIN_LABEL } from "@/data/kurs/lernpfad";
import type { ModulImKurs } from "@/data/kurs/kursInhalt";
import type { KursTag } from "@/data/kurs/kurse";
import type { Station } from "@/data/kurs/fahrplan";
import { cn } from "@/lib/utils";
import { KOPF_KNOPF, TagChevron } from "@/components/kurs/TagKopf";
import { JetztInfo, JetztKnopf, StationZeile, useNaechstesModul, type JetztImKurs } from "./JetztZeile";
import { KARTE } from "./stil";

interface ZeileProps {
  x: ModulImKurs;
  /** Station, wenn diese Zeile die Jetzt-Zeile ist. */
  jetzt?: Station;
  naechstes: boolean;
  naechsteMarkiert: boolean;
  offen: boolean;
  umschalten: () => void;
  kompakt: boolean;
}

/**
 * Eine Zeile je Modul. Die ganze Zeile führt zum Modul (Link über die volle Fläche); der Übungs-Chip liegt darüber
 * und klappt die Übungen des Moduls direkt unter der Zeile auf. Im 3-Tage-Kurs (`kompakt`) stehen Chip, Dauer und
 * Pfeil unter dem Titel, damit er die ganze Breite hat.
 */
function ModulZeile({ x, jetzt, naechstes, naechsteMarkiert, offen, umschalten, kompakt }: ZeileProps) {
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
          "group relative grid items-center gap-x-3 gap-y-1 px-4 py-2 transition-colors duration-100 lg:py-1.5 hover:bg-accent",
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
          {naechstes && <span className="text-xs text-ink-subtle">als Nächstes</span>}
        </span>
        <span className={cn("col-start-2 flex items-center gap-3 whitespace-nowrap text-xs text-ink-subtle", !kompakt && "sm:col-start-auto")}>
          {knopf}
          {m.dauer}
          <span className={cn("ml-auto", !kompakt && "sm:ml-0")}>{pfeil}</span>
        </span>
        {jetzt && (
          <div className="col-[2/-1] flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <JetztInfo station={jetzt} zeilenTitel={m.titel} naechsteMarkiert={naechsteMarkiert} />
            <JetztKnopf station={jetzt} />
          </div>
        )}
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
  /** Nur an der Karte von heute: wo der Kurs steht. */
  jetzt?: JetztImKurs;
  offen: string | null;
  setOffen: (id: string | null) => void;
  /** Vom Nutzer ausgeblendet (`useTageZu`, gilt auf allen Seiten): nur der Kopf bleibt. */
  zu?: boolean;
  /** Fehlt am heutigen Tag, der immer offen bleibt. */
  umschalten?: () => void;
}

/**
 * Tageskarte der Übersicht: Kopf mit Zahl der Module und eigenem Übungsstand, im Kurs die Marke „Heute“ und die
 * Jetzt-Zeile (der einzige Ort der Übersicht, der sagt, wo der Kurs steht, mit Folie, Danach und Primäraktion).
 * Unter lg steht der heutige Tag oben, die anderen sind eingeklappt. Spec: docs/specs/2026-11-29-kurs-startseite.md §3.4
 */
export function TagesKarte({ tag: t, module, sichtbar, kompakt, heute, klappbar, jetzt, offen, setOffen, zu = false, umschalten }: TagesKarteProps) {
  const stand = useUebungsStand(module.map((x) => x.modul.id));
  const [auf, setAuf] = useState(false);
  const listeId = `module-tag-${t.tag}`;
  const inListe = (id?: string) => !!id && sichtbar.some((x) => x.modul.id === id);
  const naechstesModul = useNaechstesModul(jetzt?.station);
  const naechsteMarkiert = inListe(naechstesModul) && naechstesModul !== jetzt?.modul;
  // Station ohne Modulzeile in dieser Karte: eigene Zeile nach dem Modul davor (-1 → ganz oben).
  const stationsZeile = jetzt && !inListe(jetzt.modul) && <StationZeile station={jetzt.station} naechsteMarkiert={naechsteMarkiert} />;
  const nachIndex = stationsZeile ? sichtbar.findIndex((x) => x.modul.id === jetzt.nach) : -1;
  return (
    <section aria-labelledby={`t${t.tag}`} className={cn(KARTE, "overflow-hidden", heute && "order-first lg:order-none")}>
      {/* Drei Karten nebeneinander: Kopf immer zweizeilig, damit die Zeilen aller Tage auf gleicher Höhe beginnen. */}
      {/* Ausblendbar (nicht der heutige Tag, dort steht die Jetzt-Zeile): der ganze Kopf ist Klickfläche, rechts der Pfeil. */}
      <div className={cn("group relative flex items-start gap-2 px-4 py-2.5", !zu && "border-b border-border", umschalten && "hover:bg-accent")}>
        <div
          className={cn("min-w-0 flex-1", kompakt ? "space-y-0.5" : "flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5")}
          title={t.text}
        >
          <h2 id={`t${t.tag}`} className="flex items-center gap-2 font-semibold">
            {umschalten ? (
              <button type="button" aria-expanded={!zu} onClick={umschalten} title={t.text} className={KOPF_KNOPF}>
                Tag {t.tag} · {t.titel}
              </button>
            ) : (
              <>Tag {t.tag} · {t.titel}</>
            )}
            {heute && <span className="rounded bg-brand-soft px-1.5 py-0.5 text-xs font-semibold text-brand-soft-ink">Heute</span>}
          </h2>
          <p className="text-xs tabular-nums text-muted-foreground">
            {module.length} Module
            {stand.gesamt > 0 && ` · Übungen ${stand.fertig} von ${stand.gesamt}`}
          </p>
        </div>
        {umschalten && <TagChevron zu={zu} className="mt-1" />}
      </div>
      {zu ? null : <>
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
        {nachIndex === -1 && stationsZeile}
        {sichtbar.map((x, i) => (
          <Fragment key={x.modul.id}>
            <ModulZeile
              x={x}
              jetzt={jetzt && x.modul.id === jetzt.modul ? jetzt.station : undefined}
              naechstes={naechsteMarkiert && x.modul.id === naechstesModul}
              naechsteMarkiert={naechsteMarkiert}
              offen={offen === x.modul.id}
              umschalten={() => setOffen(offen === x.modul.id ? null : x.modul.id)}
              kompakt={kompakt}
            />
            {i === nachIndex && stationsZeile}
          </Fragment>
        ))}
      </ol>
      {sichtbar.length === 0 && <p className="px-4 py-3 text-sm text-muted-foreground">Alle Übungen dieses Tages erledigt.</p>}
      </>}
    </section>
  );
}
