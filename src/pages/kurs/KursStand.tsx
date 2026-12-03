import { KursLayout } from "@/components/kurs/KursLayout";
import { PageHeader } from "@/components/PageHeader";
import { Link } from "react-router-dom";
import { MODELL_KLASSEN, NEUIGKEITEN, STAND_DATUM } from "@/data/kurs/stand";
import { OffeneModelle } from "@/components/kurs/OffeneModelle";
import { TOOL_ATLAS, TOOL_STAND_DATUM } from "@/data/kurs/tools";
import { useKurs } from "@/contexts/KursContext";
import { ArrowRight, Wrench } from "lucide-react";

export default function KursStand() {
  const { kursPfad } = useKurs();
  return (
    <KursLayout>
      <PageHeader
        className="mb-8"
        eyebrow={`Stand ${STAND_DATUM} · monatlich aktualisiert`}
        title="Aktuelle Modelle und Tools"
        description="Modellnamen ändern sich fast jeden Monat. Merk dir die drei Klassen, die Namen schlägst du hier nach."
      />

      <section className="mb-10">
        <h2 className="mb-4 text-lg font-semibold">Drei Modellklassen</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {MODELL_KLASSEN.map((k) => (
            <div key={k.klasse} className="card-section">
              <div className="text-lg font-semibold">{k.klasse}</div>
              <p className="mb-3 text-sm text-muted-foreground">{k.wofuer}</p>
              <ul className="flex flex-wrap gap-1.5">
                {k.beispiele.map((b) => <li key={b} className="rounded-full bg-muted px-2.5 py-0.5 text-xs">{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Faustregel: mit „schnell“ beginnen und nur bei Bedarf eine Stufe höher gehen.</p>
      </section>

      <OffeneModelle />

      <section className="mb-10">
        <h2 className="mb-4 text-lg font-semibold">KI-Tools</h2>
        <Link
          to={kursPfad("tools")}
          className="group flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 transition-colors duration-100 hover:bg-accent"
        >
          <Wrench className="h-5 w-5 shrink-0 text-brand-ink" strokeWidth={1.75} />
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">Tool-Atlas</span>
            <span className="block text-sm text-muted-foreground">
              {TOOL_ATLAS.length} Tools für Text, Bild, Video, Musik, Apps und Agenten: Gratis-Umfang, Konto, Sitz des Anbieters. Stand {TOOL_STAND_DATUM}.
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Was sich zuletzt geändert hat</h2>
        <ol className="grid gap-2">
          {NEUIGKEITEN.map((n) => (
            <li key={n.datum + n.text} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 border-b border-border py-2 text-sm">
              <span className="tabular-nums text-muted-foreground">{n.datum}</span>
              <span>
                {n.text}{" "}
                <a href={n.quelle} target="_blank" rel="noreferrer" className="text-brand-ink underline-offset-2 hover:underline">Quelle</a>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </KursLayout>
  );
}
