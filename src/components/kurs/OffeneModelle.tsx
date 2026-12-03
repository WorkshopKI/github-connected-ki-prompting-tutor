import { OFFENE_MODELLE, OFFENE_MODELLE_QUELLE } from "@/data/kurs/stand";

/** Abschnitt „Offene Modelle“ auf der Stand-Seite (/kurs/stand). */
export function OffeneModelle() {
  return (
    <section className="mb-10">
      <h2 className="mb-1 text-lg font-semibold">Offene Modelle</h2>
      <p className="mb-4 max-w-3xl text-sm text-muted-foreground">
        Bei offenen Modellen kannst du die Gewichte frei herunterladen. Läuft das Modell auf deinem eigenen Rechner oder Server, verlassen deine Daten das Haus nicht. Nutzt du es über einen fremden Anbieter, gilt dessen Datenschutz.
      </p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {OFFENE_MODELLE.map((m) => (
          <div key={m.name} className="card-section">
            <div className="font-semibold">{m.name}</div>
            <div className="mb-2 text-xs text-muted-foreground">
              {m.anbieter} · {m.sitz} · {m.lizenz}
            </div>
            <p className="mb-2 text-sm">{m.wofuer}</p>
            <p className="text-sm text-muted-foreground">Betrieb: {m.betrieb}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Faustregel: Für den eigenen Laptop Gemma 4, für eine Grafikkarte Qwen3.8 27B. Wer Wert auf einen Anbieter aus der EU legt, nimmt Mistral.{" "}
        <a href={OFFENE_MODELLE_QUELLE} target="_blank" rel="noreferrer" className="text-brand-ink underline-offset-2 hover:underline">Rangliste</a>
      </p>
    </section>
  );
}
