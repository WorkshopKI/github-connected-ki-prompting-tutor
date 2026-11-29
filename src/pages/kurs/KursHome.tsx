import { useState } from "react";
import { Link } from "react-router-dom";
import { KursLayout } from "@/components/kurs/KursLayout";
import { PageHeader } from "@/components/PageHeader";
import { TabLink } from "@/components/kurs/TabLink";
import { KURS_MODULE, DISZIPLIN_LABEL, type KursModul } from "@/data/kurs/lernpfad";
import { stationById, stationKurztitel } from "@/data/kurs/fahrplan";
import { useZuletzt } from "@/lib/kursPosition";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ArrowRight, ClipboardCheck, FileText, GraduationCap, MonitorPlay } from "lucide-react";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { RoterFaden } from "@/components/kurs/RoterFaden";
import { UebungsFortschritt, UebungsKnopf, UebungsPanel } from "@/components/kurs/uebung/UebungenAufUebersicht";

const KACHELN = [
  { to: "/kurs/check", icon: ClipboardCheck, titel: "Wissenscheck", text: "sechs Fragen je Kurstag" },
  { to: "/kurs/spickzettel", icon: FileText, titel: "Spickzettel", text: "eine Seite zum Ausdrucken" },
];

const TAGE = [
  { tag: 1 as const, titel: "Verstehen und Fragen", text: "Konto, Grundlagen, ACTA, Recherche, Grenzen, Bilder" },
  { tag: 2 as const, titel: "Gestalten, Delegieren, Prüfen", text: "Kontext, Artefakte, Steuerung, Agenten, Projekte" },
];

/**
 * Eine Zeile je Modul, mit etwas Luft; beide Kurstage passen bei 1280 × 800 px ohne Scrollen auf den Bildschirm.
 * Die ganze Zeile führt zum Modul (Link über die volle Fläche); der Übungs-Knopf liegt darüber und klappt die
 * Übungen des Moduls direkt unter der Zeile auf.
 */
function ModulZeile({ m, nr, zuletzt, offen, umschalten }: { m: KursModul; nr: number; zuletzt: boolean; offen: boolean; umschalten: () => void }) {
  const panelId = `uebungen-${m.id}`;
  return (
    <li>
      <div
        className={cn(
          "group relative grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 transition-colors duration-100 hover:bg-accent",
          zuletzt && "bg-brand-soft hover:bg-brand-soft",
        )}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-input text-sm font-semibold tabular-nums">{nr}</span>
        <span className="flex min-w-0 flex-wrap items-center gap-x-2">
          <Link
            to={`/kurs/${m.id}`}
            aria-current={zuletzt ? "step" : undefined}
            title={`Disziplin: ${DISZIPLIN_LABEL[m.disziplin]}`}
            className="font-semibold leading-snug after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
          >
            {m.titel}
          </Link>
          {/* über der Linkfläche, damit der Tooltip (warum optional) erreichbar bleibt */}
          {m.optional && (
            <span className="relative z-10">
              <OptionalBadge title={m.optional} />
            </span>
          )}
          {zuletzt && <span className="text-xs font-semibold text-brand-soft-ink">zuletzt hier</span>}
        </span>
        <span className="inline-flex items-center gap-3 whitespace-nowrap text-xs text-ink-subtle">
          <UebungsKnopf modulId={m.id} offen={offen} onClick={umschalten} panelId={panelId} />
          {m.dauer}
          <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
        </span>
      </div>
      {offen && <UebungsPanel modulId={m.id} id={panelId} />}
    </li>
  );
}

export default function KursHome() {
  const zuletzt = stationById(useZuletzt()?.station);
  const zuletztModul = zuletzt?.pfad.match(/^\/kurs\/([^/#?]+)$/)?.[1];
  const tag1 = KURS_MODULE.filter((m) => m.tag === 1);
  const weiter = zuletzt ? { to: zuletzt.pfad, label: `Weiter: ${stationKurztitel(zuletzt)}` } : { to: `/kurs/${tag1[0].id}`, label: "Mit Tag 1 starten" };
  // Höchstens ein Modul hat seine Übungen aufgeklappt, damit die Übersicht übersichtlich bleibt.
  const [offen, setOffen] = useState<string | null>(null);

  return (
    <KursLayout>
      <div className="space-y-5">
        <PageHeader
          className="gap-4 pb-4"
          title="Mit KI arbeiten: vom Fragen zum Delegieren"
          actions={
            <>
              <TabLink
                to={ROUTES.KURS_FOLIEN}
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
        <div className={cn("grid gap-5 lg:grid-cols-2", offen && "items-start")}>
          {TAGE.map((t) => {
            const module = KURS_MODULE.filter((m) => m.tag === t.tag);
            const start = t.tag === 1 ? 0 : tag1.length;
            return (
              <section key={t.tag} aria-labelledby={`t${t.tag}`} className="overflow-hidden rounded-lg border border-border bg-card">
                <div className="flex items-baseline gap-x-2 border-b border-border px-4 py-3">
                  <h2 id={`t${t.tag}`} className="shrink-0 font-semibold">Tag {t.tag} · {t.titel}</h2>
                  <p className="truncate-safe text-xs text-muted-foreground" title={t.text}>{t.text}</p>
                </div>
                <ol className="divide-y divide-border">
                  {module.map((m, i) => (
                    <ModulZeile
                      key={m.id}
                      m={m}
                      nr={start + i + 1}
                      zuletzt={m.id === zuletztModul}
                      offen={offen === m.id}
                      umschalten={() => setOffen(offen === m.id ? null : m.id)}
                    />
                  ))}
                </ol>
              </section>
            );
          })}
        </div>

        {/* Kacheln in der Sprache der Tageskarten: Stand der Übungen, Wissenscheck, Spickzettel. */}
        <section aria-labelledby="mehr" className="space-y-2">
          <h2 id="mehr" className="eyebrow">Üben und wiederholen</h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            <li className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
              <GraduationCap className="h-5 w-5 shrink-0 text-brand-ink" strokeWidth={1.75} />
              <UebungsFortschritt className="flex-1" />
            </li>
            {KACHELN.map((k) => (
              <li key={k.to}>
                <Link to={k.to} className="group flex h-full items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 transition-colors duration-100 hover:bg-accent">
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
