import { useState } from "react";
import { KursLayout } from "@/components/kurs/KursLayout";
import { PageHeader } from "@/components/PageHeader";
import type { CheckFrage } from "@/data/kurs/wissenscheck";
import type { KursTag } from "@/data/kurs/kurse";
import { useKurs } from "@/contexts/KursContext";
import { LS_KEYS } from "@/lib/constants";
import { loadFromStorage, saveToStorage } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { TagKlappKnopf } from "@/components/kurs/TagKlappKnopf";
import { useTageZu } from "@/hooks/useTageZu";
import { Check, X } from "lucide-react";

type Bestwerte = Record<string, number>;

/** Eine Frage als kompakte Karte; nach dem Auswerten mit richtig/falsch und Erklärung. */
function FrageKarte({ f, nr, name, wahl, fertig, waehle }: { f: CheckFrage; nr: number; name: string; wahl: number | null; fertig: boolean; waehle: (j: number) => void }) {
  return (
    <li className="rounded-lg border border-border bg-card px-4 py-3">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold leading-snug">
          <span className="text-brand-ink">{nr}.</span> {f.frage}
        </legend>
        <div className="grid gap-1.5">
          {f.antworten.map((a, j) => {
            const gewaehlt = wahl === j;
            const stil = !fertig
              ? gewaehlt ? "border-input bg-brand-soft" : "border-border hover:bg-accent"
              : j === f.richtig ? "border-border bg-success-soft" : gewaehlt ? "border-border bg-danger-soft" : "border-border opacity-60";
            return (
              <label key={a} className={cn("flex cursor-pointer items-start gap-2.5 rounded-md border px-2.5 py-1.5 text-sm leading-snug", stil)}>
                <input type="radio" name={name} className="mt-0.5 h-4 w-4 shrink-0 accent-[hsl(var(--primary))]" disabled={fertig} checked={gewaehlt} onChange={() => waehle(j)} />
                <span className="flex-1">{a}</span>
                {fertig && j === f.richtig && <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label="richtig" />}
                {fertig && gewaehlt && j !== f.richtig && <X className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-label="falsch" />}
              </label>
            );
          })}
        </div>
        {fertig && <p className="mt-2 text-sm leading-snug text-muted-foreground">{f.erklaerung}</p>}
      </fieldset>
    </li>
  );
}

/**
 * Ein Kurstag wie auf „KI erklärt“: ab lg links Tag, Stand und Auswerten (mitlaufend), rechts die Fragen in zwei bis
 * drei Spalten. Schmal steht „Auswerten“ unter den Fragen, wo man nach der letzten Antwort ankommt.
 */
function Check1Tag({ t, fragen, zu, umschalten }: { t: KursTag; fragen: CheckFrage[]; zu: boolean; umschalten: () => void }) {
  const { kursSchluessel } = useKurs();
  const key = kursSchluessel(LS_KEYS.KURS_CHECK);
  const [wahl, setWahl] = useState<(number | null)[]>(fragen.map(() => null));
  const [fertig, setFertig] = useState(false);
  const [best, setBest] = useState<Bestwerte>(() => loadFromStorage<Bestwerte>(key, {}));
  const punkte = fragen.filter((f, i) => wahl[i] === f.richtig).length;
  const beantwortet = wahl.filter((w) => w !== null).length;
  const bisher = best[`tag${t.tag}`];

  const auswerten = () => {
    setFertig(true);
    // Frisch lesen: Die anderen Tage auf derselben Seite haben inzwischen vielleicht gespeichert.
    const aktuell = loadFromStorage<Bestwerte>(key, {});
    const neu = { ...aktuell, [`tag${t.tag}`]: Math.max(aktuell[`tag${t.tag}`] ?? 0, punkte) };
    setBest(neu);
    saveToStorage(key, neu);
  };

  const aktion = (className: string) => (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-1.5", className)}>
      {!fertig ? (
        <>
          <button
            onClick={auswerten}
            disabled={beantwortet < fragen.length}
            className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-deep disabled:opacity-50"
          >
            Auswerten
          </button>
          <span className="text-sm tabular-nums text-muted-foreground">
            {beantwortet} von {fragen.length} beantwortet
          </span>
        </>
      ) : (
        <>
          <span className="font-semibold tabular-nums">{punkte} von {fragen.length} richtig</span>
          <button onClick={() => { setFertig(false); setWahl(fragen.map(() => null)); }} className="text-sm font-semibold text-brand-ink hover:underline">
            Noch einmal
          </button>
        </>
      )}
    </div>
  );

  return (
    <section id={`tag${t.tag}`} aria-labelledby={`t${t.tag}`} className={cn("grid scroll-mt-28 gap-x-8 gap-y-3 lg:grid-cols-[13rem_minmax(0,1fr)]", zu ? "py-3" : "py-5")}>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="mb-0.5 flex items-center justify-between gap-2">
          <p className="eyebrow">Tag {t.tag}</p>
          <TagKlappKnopf tag={t.tag} zu={zu} umschalten={umschalten} />
        </div>
        <h2 id={`t${t.tag}`} className="font-semibold leading-snug">{t.titel}</h2>
        {bisher !== undefined && <p className="mt-1 text-sm tabular-nums text-muted-foreground">Bisher bestes Ergebnis: {bisher} von {fragen.length}</p>}
        {!zu && aktion("mt-3 hidden lg:flex")}
      </div>
      {zu ? (
        <p className="text-sm text-muted-foreground lg:self-end">{fragen.length} Fragen ausgeblendet</p>
      ) : (
        <>
      <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {fragen.map((f, i) => (
          <FrageKarte
            key={f.frage}
            f={f}
            nr={i + 1}
            name={`t${t.tag}f${i}`}
            wahl={wahl[i]}
            fertig={fertig}
            waehle={(j) => setWahl((w) => w.map((x, k) => (k === i ? j : x)))}
          />
        ))}
      </ol>
      {aktion("lg:hidden")}
        </>
      )}
    </section>
  );
}

const ZAHLWORT = ["Keine", "Eine", "Zwei", "Drei", "Vier", "Fünf", "Sechs", "Sieben", "Acht", "Neun", "Zehn"];

/** „Sechs Fragen“ oder „Sechs bis sieben Fragen“, je nach Kurs. */
function anzahlFragen(zahlen: number[]): string {
  const wort = (n: number) => ZAHLWORT[n] ?? String(n);
  const min = Math.min(...zahlen), max = Math.max(...zahlen);
  return min === max ? `${wort(min)} Fragen` : `${wort(min)} bis ${wort(max).toLowerCase()} Fragen`;
}

/** Wissenscheck je Kurstag; breit und dicht wie „KI erklärt“, damit ein Tag fast ohne Scrollen passt. */
export default function KursCheck() {
  const { kurs } = useKurs();
  const { istZu, umschalten } = useTageZu(kurs);
  const tage = kurs.tage.filter((t) => kurs.wissenscheck[t.tag]?.length);
  return (
    <KursLayout breit>
      <PageHeader
        className="mb-0"
        eyebrow="Wissenscheck"
        title="Was ist hängen geblieben?"
        description={`${anzahlFragen(tage.map((t) => kurs.wissenscheck[t.tag].length))} pro Kurstag. Dein Ergebnis bleibt nur in deinem Browser.`}
      />
      <div className="divide-y divide-border">
        {tage.map((t) => (
          // Beim Ausblenden bleiben gewählte Antworten erhalten (Zustand liegt in Check1Tag, das bleibt gemountet).
          <Check1Tag key={t.tag} t={t} fragen={kurs.wissenscheck[t.tag]} zu={istZu(t.tag)} umschalten={() => umschalten(t.tag)} />
        ))}
      </div>
    </KursLayout>
  );
}
