/* ── Kursskript ──
 * Seite `kursPfad("skript")` in beiden Kursen: alle Module aus `kurs.tage` in Fahrplan-Reihenfolge,
 * je mit Ziel, Kernpunkten und Prompts. Druckstil wie der Spickzettel, ohne Navigation.
 * Ein Link steht auf der Kursübersicht.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.7)
 */
import { Link } from "react-router-dom";
import { Printer } from "lucide-react";
import { KursLayout } from "@/components/kurs/KursLayout";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { useKurs } from "@/contexts/KursContext";
import { moduleImKurs, type ModulImKurs } from "@/data/kurs/kursInhalt";
import { DISZIPLIN_LABEL } from "@/data/kurs/lernpfad";
import { KOPF_KNOPF, TagChevron } from "@/components/kurs/TagKopf";
import { useTageZu } from "@/hooks/useTageZu";
import { cn } from "@/lib/utils";

function ModulAbschnitt({ x, link }: { x: ModulImKurs; link: string }) {
  const m = x.modul;
  return (
    <article className="border-t border-border pt-5 print:pt-3">
      <div className="mb-1 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground">
        <span>Modul {x.nr} · {DISZIPLIN_LABEL[m.disziplin]} · {m.dauer}</span>
        {x.optional && <OptionalBadge title={m.optionalHinweis} />}
      </div>
      <h3 className="mb-2 text-lg font-semibold">
        <Link to={link} className="hover:underline print:no-underline">{m.titel}</Link>
      </h3>
      <p className="mb-3 text-sm print:text-[13px]"><span className="font-semibold">Ziel:</span> {m.ziel}</p>
      <ul className="mb-3 ml-4 list-disc space-y-1 text-sm print:text-[13px]">
        {m.kernpunkte.map((k) => <li key={k}>{k}</li>)}
      </ul>
      {m.prompts && m.prompts.length > 0 && (
        <div className="grid gap-2">
          {m.prompts.map((p) => (
            <div key={p.titel} className="break-inside-avoid rounded-md border border-border bg-card p-3 print:p-2">
              <div className="mb-1 text-xs font-semibold text-muted-foreground">Prompt: {p.titel}</div>
              <p className="whitespace-pre-line font-mono text-[13px] leading-relaxed print:text-[11.5px]">{p.text}</p>
              {p.hinweis && <p className="mt-1.5 text-xs text-muted-foreground">{p.hinweis}</p>}
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

export default function KursSkript() {
  const { kurs, kursPfad } = useKurs();
  const alle = moduleImKurs(kurs);
  const { istZu, umschalten } = useTageZu(kurs);

  return (
    <KursLayout>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 print:mb-3">
        <div>
          <div className="eyebrow mb-1">Kursskript · KI-Kurs{kurs.zusatz ? ` ${kurs.zusatz}` : ""}</div>
          <h1 className="page-title print:text-3xl">{kurs.titel}</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground print:text-sm">
            Alle {alle.length} Module der {kurs.tage.length} Kurstage zum Nachlesen: Ziel, das Wichtigste und die Prompts zum Ausprobieren.
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-card px-4 text-sm font-semibold hover:bg-accent print:hidden"
        >
          <Printer className="h-4 w-4" strokeWidth={1.75} /> Drucken oder als PDF speichern
        </button>
      </div>

      <div className="grid gap-10 print:gap-6">
        {kurs.tage.map((t, i) => (
          <section key={t.tag} className={i > 0 ? "print:break-before-page" : undefined} aria-labelledby={`skript-tag-${t.tag}`}>
            {/* Klick auf die Überschrift blendet den Tag am Bildschirm aus und ein. */}
            <div className="group relative mb-1 flex items-center justify-between gap-3">
              <h2 id={`skript-tag-${t.tag}`} className="font-serif text-2xl font-semibold">
                <button type="button" aria-expanded={!istZu(t.tag)} onClick={() => umschalten(t.tag)} className={KOPF_KNOPF}>
                  Tag {t.tag} · {t.titel}
                </button>
              </h2>
              <TagChevron zu={istZu(t.tag)} className="h-5 w-5" />
            </div>
            <p className={cn("text-sm text-muted-foreground", !istZu(t.tag) && "mb-4", istZu(t.tag) && "print:mb-4")}>{t.text}</p>
            {/* Ausgeblendet nur am Bildschirm; gedruckt wird immer das ganze Skript. */}
            <div className={cn("grid gap-5 print:grid print:gap-3", istZu(t.tag) && "hidden")}>
              {alle.filter((x) => x.tag === t.tag).map((x) => (
                <ModulAbschnitt key={x.modul.id} x={x} link={kursPfad(x.modul.id)} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-8 text-xs text-ink-subtle print:mt-4">
        Online mit Übungen und Animationen: {kurs.app} · Stand November 2026 · keine Rechtsberatung
      </p>
    </KursLayout>
  );
}
