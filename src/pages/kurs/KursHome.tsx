import { useState } from "react";
import { Link } from "react-router-dom";
import { KursLayout } from "@/components/kurs/KursLayout";
import { PageHeader } from "@/components/PageHeader";
import { TabLink } from "@/components/kurs/TabLink";
import { DISZIPLIN_LABEL } from "@/data/kurs/lernpfad";
import { stationKurztitel } from "@/data/kurs/fahrplan";
import { moduleImKurs, type ModulImKurs } from "@/data/kurs/kursInhalt";
import { useKurs } from "@/contexts/KursContext";
import { useZuletzt } from "@/lib/kursPosition";
import { cn } from "@/lib/utils";
import { ArrowRight, BookOpen, ClipboardCheck, FileText, GraduationCap, MonitorPlay } from "lucide-react";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { RoterFaden } from "@/components/kurs/RoterFaden";
import { UebungsFortschritt, UebungsKnopf, UebungsPanel } from "@/components/kurs/uebung/UebungenAufUebersicht";

const KACHELN = [
  { to: "check", icon: ClipboardCheck, titel: "Wissenscheck", text: "Fragen zu jedem Kurstag" },
  { to: "spickzettel", icon: FileText, titel: "Spickzettel", text: "eine Seite zum Ausdrucken" },
  { to: "skript", icon: BookOpen, titel: "Kursskript", text: "alle Module zum Nachlesen" },
];

/**
 * Eine Zeile je Modul, mit etwas Luft; die Kurstage passen bei 1280 × 800 px ohne Scrollen auf den Bildschirm
 * (im 3-Tage-Kurs drei Karten nebeneinander).
 * Die ganze Zeile führt zum Modul (Link über die volle Fläche); der Übungs-Knopf liegt darüber und klappt die
 * Übungen des Moduls direkt unter der Zeile auf.
 */
function ModulZeile({ x, zuletzt, offen, umschalten, kompakt }: { x: ModulImKurs; zuletzt: boolean; offen: boolean; umschalten: () => void; kompakt: boolean }) {
  const { kursPfad } = useKurs();
  const { modul: m, nr } = x;
  const panelId = `uebungen-${m.id}`;
  const knopf = <UebungsKnopf modulId={m.id} offen={offen} onClick={umschalten} panelId={panelId} />;
  const pfeil = <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />;
  return (
    <li>
      <div
        className={cn(
          "group relative grid items-center gap-3 px-4 transition-colors duration-100 hover:bg-accent",
          kompakt ? "grid-cols-[1.75rem_minmax(0,1fr)]" : "grid-cols-[1.75rem_minmax(0,1fr)_auto]",
          kompakt ? "py-2.5" : "py-3",
          zuletzt && "bg-brand-soft hover:bg-brand-soft",
        )}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-input text-sm font-semibold tabular-nums">{nr}</span>
        <span className="flex min-w-0 flex-wrap items-center gap-x-2">
          <Link
            to={kursPfad(m.id)}
            aria-current={zuletzt ? "step" : undefined}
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
          {zuletzt && <span className="text-xs font-semibold text-brand-soft-ink">zuletzt hier</span>}
          {/* Drei Tageskarten nebeneinander: Übungen, Dauer und Pfeil unter dem Titel, damit er die ganze Breite hat */}
          {kompakt && (
            <span className="mt-1 flex basis-full items-center gap-3 whitespace-nowrap text-xs text-ink-subtle">
              {knopf}
              {m.dauer}
              <span className="ml-auto">{pfeil}</span>
            </span>
          )}
        </span>
        {!kompakt && (
          <span className="inline-flex items-center gap-3 whitespace-nowrap text-xs text-ink-subtle">
            {knopf}
            {m.dauer}
            {pfeil}
          </span>
        )}
      </div>
      {offen && <UebungsPanel modulId={m.id} id={panelId} />}
    </li>
  );
}

/** Modul-ID, wenn die Station eine Modulseite des Kurses ist (…/<basis>/<modul>). */
function modulDerStation(basis: string, pfad?: string): string | undefined {
  if (!pfad?.startsWith(basis + "/")) return undefined;
  const rest = pfad.slice(basis.length + 1);
  return /^[^/#?]+$/.test(rest) ? rest : undefined;
}

export default function KursHome() {
  const { kurs, fp, kursPfad } = useKurs();
  const zuletzt = fp.stationById(useZuletzt()?.station);
  const zuletztModul = modulDerStation(kurs.basis, zuletzt?.pfad);
  const module = moduleImKurs(kurs);
  const weiter = zuletzt
    ? { to: zuletzt.pfad, label: `Weiter: ${stationKurztitel(zuletzt)}` }
    : { to: kursPfad(module[0].modul.id), label: "Mit Tag 1 starten" };
  // Höchstens ein Modul hat seine Übungen aufgeklappt, damit die Übersicht übersichtlich bleibt.
  const [offen, setOffen] = useState<string | null>(null);
  const kompakt = kurs.tage.length > 2;

  return (
    <KursLayout breit>
      <div className="space-y-5">
        <PageHeader
          className="gap-4 pb-4"
          eyebrow={kurs.zusatz ? kurs.untertitel : undefined}
          title={kurs.titel}
          actions={
            <>
              <TabLink
                to={kursPfad("folien")}
                tab="folien"
                title="Öffnet die Folien in einem zweiten Tab; diese Seite bleibt offen"
                className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-card px-4 text-sm font-semibold hover:bg-accent"
              >
                <MonitorPlay className="h-4 w-4" strokeWidth={1.75} /> Folien im zweiten Tab
              </TabLink>
              <Link to={weiter.to} className="inline-flex h-9 max-w-[20rem] items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-deep">
                <span className="truncate-safe">{weiter.label}</span> <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              </Link>
            </>
          }
        />

        <RoterFaden />

        {/* Ist ein Modul aufgeklappt, wächst nur seine Karte; sonst gleich hohe Karten. */}
        <div className={cn("grid gap-5", kompakt ? "lg:grid-cols-3" : "lg:grid-cols-2", offen && "items-start")}>
          {kurs.tage.map((t) => (
            <section key={t.tag} aria-labelledby={`t${t.tag}`} className="overflow-hidden rounded-lg border border-border bg-card">
              <div className={cn("border-b border-border px-4 py-3", kompakt ? "space-y-0.5" : "flex items-baseline gap-x-2")}>
                <h2 id={`t${t.tag}`} className="shrink-0 font-semibold">Tag {t.tag} · {t.titel}</h2>
                <p className={cn("text-xs text-muted-foreground", !kompakt && "truncate-safe")} title={t.text}>{t.text}</p>
              </div>
              <ol className="divide-y divide-border">
                {module
                  .filter((x) => x.tag === t.tag)
                  .map((x) => (
                    <ModulZeile
                      key={x.modul.id}
                      x={x}
                      zuletzt={x.modul.id === zuletztModul}
                      offen={offen === x.modul.id}
                      umschalten={() => setOffen(offen === x.modul.id ? null : x.modul.id)}
                      kompakt={kompakt}
                    />
                  ))}
              </ol>
            </section>
          ))}
        </div>

        {/* Kacheln in der Sprache der Tageskarten: Stand der Übungen, Wissenscheck, Spickzettel, Skript. */}
        <section aria-labelledby="mehr" className="space-y-2">
          <h2 id="mehr" className="eyebrow">Üben und wiederholen</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
              <GraduationCap className="h-5 w-5 shrink-0 text-brand-ink" strokeWidth={1.75} />
              <UebungsFortschritt className="flex-1" />
            </li>
            {KACHELN.map((k) => (
              <li key={k.to}>
                <Link to={kursPfad(k.to)} className="group flex h-full items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 transition-colors duration-100 hover:bg-accent">
                  <k.icon className="h-5 w-5 shrink-0 text-brand-ink" strokeWidth={1.75} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{k.titel}</span>
                    <span className="block text-sm text-muted-foreground">{k.text}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </KursLayout>
  );
}
