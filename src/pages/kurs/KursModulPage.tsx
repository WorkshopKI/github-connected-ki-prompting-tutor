import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { KursLayout } from "@/components/kurs/KursLayout";
import { UebungsListe } from "@/components/kurs/uebung/UebungsListe";
import { uebungenFuer } from "@/data/kurs/uebungen";
import { PageHeader } from "@/components/PageHeader";
import { DISZIPLIN_LABEL } from "@/data/kurs/lernpfad";
import { kursLink, moduleImKurs, modulImKurs } from "@/data/kurs/kursInhalt";
import { erklaertBySlug } from "@/data/kurs/erklaert";
import { useKurs } from "@/contexts/KursContext";
import { DRUCK_WERKZEUGE, ModulWerkzeug } from "@/components/kurs/ModulWerkzeug";
import { TYP_LABEL } from "@/data/kurs/fahrplan";
import { modulDerStation } from "@/components/kurs/start/useKursStand";

const ROTER_FADEN = new Set(["fragen", "gestalten", "steuern", "spezifizieren"]);
const istKurs = (link?: string) => !!link && (link.startsWith("/kurs") || link.startsWith("/erklaert"));
import { ArrowLeft, ArrowRight, Check, Copy, PlayCircle } from "lucide-react";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { EinstellungenCheckliste } from "@/components/kurs/EinstellungenCheckliste";

function PromptKarte({ titel, text, hinweis }: { titel: string; text: string; hinweis?: string }) {
  const [kopiert, setKopiert] = useState(false);
  const kopieren = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setKopiert(true);
      setTimeout(() => setKopiert(false), 1500);
    } catch {
      setKopiert(false);
    }
  };
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="font-semibold">{titel}</span>
        <button onClick={kopieren} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-semibold text-brand-ink hover:bg-accent">
          {kopiert ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {kopiert ? "Kopiert" : "Prompt kopieren"}
        </button>
      </div>
      <p className="whitespace-pre-line rounded-md bg-muted p-3 font-mono text-sm leading-relaxed">{text}</p>
      {hinweis && <p className="mt-2 text-sm text-muted-foreground">{hinweis}</p>}
    </div>
  );
}

export default function KursModulPage() {
  const { kurs, fp, kursPfad } = useKurs();
  const { id = "" } = useParams();
  const { hash } = useLocation();
  // Sprung zu einem Abschnitt (z. B. #ueben von der Startseite); React Router scrollt nicht von selbst dorthin.
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" }), 50);
    return () => window.clearTimeout(t);
  }, [hash, id]);
  const x = modulImKurs(kurs, id);
  if (!x) {
    return (
      <KursLayout>
        <p>Dieses Modul gibt es in diesem Kurs nicht. <Link to={kursPfad()} className="text-brand-ink underline">Zur Kursübersicht</Link></p>
      </KursLayout>
    );
  }
  const { modul: m, nr, tag, optional } = x;
  const alle = moduleImKurs(kurs);
  const vor = alle[nr - 2]?.modul;
  const nach = alle[nr]?.modul;
  // Links aus den Moduldaten auf den Kurs umsetzen; was der Kurs nicht hat, entfällt.
  const mehr = (m.mehr ?? []).flatMap((l) => {
    const link = kursLink(kurs, l.link);
    return link ? [{ ...l, link }] : [];
  });
  const uebungLink = m.uebung?.link ? kursLink(kurs, m.uebung.link) : undefined;
  // Übung mit Link in die Organisations-App, den dieser Kurs nicht hat: Karte entfällt ganz.
  const uebung = m.uebung && (!m.uebung.link || uebungLink) ? m.uebung : undefined;
  // Steckbrief und Transferplan werden gedruckt: dann nur das Blatt, ohne den Rest der Modulseite.
  const aus = m.werkzeug && DRUCK_WERKZEUGE.has(m.werkzeug) ? "print:hidden" : "";
  // Kopfzeile mit denselben Begriffen wie die Übersicht: Tag · Modul · (Disziplin des roten Fadens) · Art · Dauer.
  // Kein „von 19“ und kein Block; „Verstehen“ und „Anwenden“ gehören nicht zum roten Faden und entfallen.
  const station = fp.stationen.find((s) => modulDerStation(kurs.basis, s.pfad) === m.id);
  const disziplin = ROTER_FADEN.has(m.disziplin) ? DISZIPLIN_LABEL[m.disziplin].replace(/^\d · /, "") : undefined;
  const kopfzeile = [`Tag ${tag}`, `Modul ${nr}`, disziplin, station && TYP_LABEL[station.typ], m.dauer].filter(Boolean).join(" · ");

  return (
    <KursLayout>
      <Link to={kursPfad()} className={`mb-3 inline-flex items-center text-sm text-muted-foreground hover:text-foreground ${aus}`}>
        <ArrowLeft className="mr-1 h-4 w-4" /> Kursübersicht
      </Link>
      <PageHeader
        className={`mb-6 pb-4 ${aus}`}
        eyebrow={kopfzeile}
        title={m.titel}
        description={m.ziel}
      />
      {optional && (
        <p className={`-mt-3 mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground ${aus}`}>
          <OptionalBadge /> {m.optionalHinweis ?? "Kann bei Zeitmangel entfallen."}
        </p>
      )}

      {/* Oben Text in Lesebreite mit Seitenspalte; darunter Checkliste, Prompts und Übungen über die volle Breite,
          damit sie weniger umbrechen und die Seite kürzer wird. */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="grid content-start gap-6">
          <section className={aus}>
            <h2 className="mb-2 text-lg font-semibold">Das Wichtigste</h2>
            <ul className="divide-y divide-border rounded-lg border border-border bg-card">
              {m.kernpunkte.map((k, i) => (
                <li key={i} className="flex gap-3 px-3 py-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-input text-xs font-semibold">{i + 1}</span>
                  <span>{k}</span>
                </li>
              ))}
            </ul>
          </section>

          {m.schritte && m.schritte.length > 0 && (
            <section id="ablauf">
              <h2 className="mb-2 text-lg font-semibold">Übung: Ablauf</h2>
              <ol className="divide-y divide-border rounded-lg border border-border bg-card">
                {m.schritte.map((x, i) => (
                  <li key={i} className="flex gap-3 px-3 py-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{i + 1}</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {m.vergleich && (
            <section>
              <h2 className="mb-2 text-lg font-semibold">Vorher und nachher</h2>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-border bg-muted p-4">
                  <div className="eyebrow mb-2 text-muted-foreground">Vorher</div>
                  <p className="font-mono text-sm">{m.vergleich.vorher}</p>
                </div>
                <div className="rounded-lg border border-border bg-brand-soft p-4">
                  <div className="eyebrow mb-2">Nachher</div>
                  <p className="font-mono text-sm">{m.vergleich.nachher}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{m.vergleich.warum}</p>
            </section>
          )}

          {m.werkzeug && <ModulWerkzeug art={m.werkzeug} />}
        </div>

        <aside className={`grid content-start gap-4 ${aus}`}>
          {m.erklaert && m.erklaert.length > 0 && (
            <div className="rounded-lg border border-border bg-card p-4">
              <h2 className="eyebrow mb-3">KI erklärt</h2>
              <div className="grid gap-2">
                {m.erklaert.map((slug) => {
                  const e = erklaertBySlug(slug);
                  if (!e) return null;
                  return (
                    <Link key={slug} to={kursPfad(`/erklaert/${slug}`)} className="flex items-start gap-2 rounded-lg p-2 hover:bg-accent">
                      <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                      <span>
                        <span className="block text-sm font-semibold">{e.titel}</span>
                        <span className="block text-xs text-muted-foreground">{e.frage}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
          {mehr.length > 0 && (
            <div className="rounded-lg border border-border bg-card p-4">
              <h2 className="eyebrow mb-2">Weiter vertiefen</h2>
              <ul className="grid gap-1.5">
                {mehr.map((l) => (
                  <li key={l.link}>
                    <Link to={l.link} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-ink hover:underline">
                      {l.label} <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {uebung && (
            <div className={`rounded-lg border border-border p-4 ${!uebung.link || istKurs(uebung.link) ? "bg-brand-soft" : "bg-card"}`}>
              {/* Ohne Link oder mit Kurslink: Übung im Kurs; nur Links in die Organisations-App sind „mit KI-Feedback“. */}
              <h2 className="eyebrow mb-2">{!uebung.link || istKurs(uebung.link) ? "Übung" : "Vertiefen mit KI-Feedback"}</h2>
              <p className="mb-3 text-sm">{uebung.aufgabe}</p>
              {uebungLink && (
                <Link
                  to={uebungLink}
                  className={istKurs(uebung.link)
                    ? "inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-deep"
                    : "inline-flex h-9 items-center rounded-md border border-input bg-card px-4 text-sm font-semibold hover:bg-accent"}
                >
                  {uebung.linkLabel ?? "Los"} <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              )}
              {uebung.link && !istKurs(uebung.link) && <p className="mt-2 text-xs text-muted-foreground">Mit Anmeldung, Zugangsdaten gibt es im Kurs.</p>}
            </div>
          )}
        </aside>

        {m.einstellungen && m.einstellungen.length > 0 && (
          <section id="checkliste" className="lg:col-span-2">
            <h2 className="mb-1 text-lg font-semibold">Checkliste: Schritt für Schritt</h2>
            <EinstellungenCheckliste punkte={m.einstellungen} />
          </section>
        )}

        {m.prompts && m.prompts.length > 0 && (
          <section className={`lg:col-span-2 ${aus}`}>
            <h2 className="mb-2 text-lg font-semibold">Beispiel-Prompts zum Kopieren</h2>
            <div className="grid gap-3 md:grid-cols-2">{m.prompts.map((p) => <PromptKarte key={p.titel} {...p} />)}</div>
          </section>
        )}

        {uebungenFuer(m.id).length > 0 && (
          <section id="ueben" className={`lg:col-span-2 ${aus}`}>
            <h2 className="mb-1 text-lg font-semibold">Üben</h2>
            <p className="mb-2 text-sm text-muted-foreground">Ohne Anmeldung, mit Musterlösung. Deinen Prompt kannst du von jedem Chatbot prüfen lassen.</p>
            <UebungsListe uebungen={uebungenFuer(m.id)} />
          </section>
        )}
      </div>

      <nav className={`mt-8 flex flex-wrap justify-between gap-3 border-t border-border pt-4 ${aus}`} aria-label="Modul-Navigation">
        {vor ? (
          <Link to={kursPfad(vor.id)} className="inline-flex items-center text-sm hover:text-brand-ink"><ArrowLeft className="mr-1 h-4 w-4" /> {vor.titel}</Link>
        ) : <span />}
        {nach && (
          <Link to={kursPfad(nach.id)} className="inline-flex items-center text-sm font-semibold hover:text-brand-ink">{nach.titel} <ArrowRight className="ml-1 h-4 w-4" /></Link>
        )}
      </nav>
    </KursLayout>
  );
}
