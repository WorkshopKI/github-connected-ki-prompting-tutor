import { StepPlayer } from "../StepPlayer";

/**
 * Erklär-Animation 3: Aufmerksamkeit (Attention) bestimmt die Bedeutung eines Wortes aus dem Kontext.
 * Erst „Bank“ in drei Sätzen, dann „er“ im Satzpaar Pokal/Koffer: Ein Wort am Satzende ändert den Bezug.
 * Die Prozentzahl steht im Wortkästchen, damit sie nicht dem Wort der Zeile darüber zugeordnet wird.
 */

interface Satz {
  woerter: string[];
  ziel: number;
  gewichte: Record<number, number>;
  bedeutung: string;
}

const BANK: Satz[] = [
  {
    woerter: "Am Morgen traf ich Herrn Müller auf der Bank vor dem alten Rathaus .".split(" "),
    ziel: 8,
    gewichte: { 2: 0.35, 4: 0.3, 5: 0.25, 9: 0.55, 12: 0.6, 6: 0.2 },
    bedeutung: "Sitzbank",
  },
  {
    woerter: "Anschließend ging ich zur Bank , um mein Konto zu überprüfen .".split(" "),
    ziel: 4,
    gewichte: { 8: 0.95, 7: 0.3, 10: 0.55, 1: 0.3 },
    bedeutung: "Geldinstitut",
  },
  {
    woerter: "Die Bank am Flussufer war nach dem Regen ganz nass .".split(" "),
    ziel: 1,
    gewichte: { 3: 0.85, 7: 0.6, 9: 0.65, 2: 0.2 },
    bedeutung: "Sitzbank",
  },
];

const POKAL: Satz[] = [
  {
    woerter: "Der Pokal passt nicht in den Koffer , weil er zu groß ist .".split(" "),
    ziel: 9,
    gewichte: { 1: 0.9, 11: 0.8, 6: 0.3, 2: 0.25 },
    bedeutung: "der Pokal",
  },
  {
    woerter: "Der Pokal passt nicht in den Koffer , weil er zu klein ist .".split(" "),
    ziel: 9,
    gewichte: { 6: 0.9, 11: 0.8, 1: 0.3, 2: 0.25 },
    bedeutung: "der Koffer",
  },
];

function SatzAnsicht({ s, zeigeGewichte }: { s: Satz; zeigeGewichte: boolean }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex flex-wrap items-start gap-x-2 gap-y-3 text-2xl leading-snug">
        {s.woerter.map((w, i) => {
          const g = s.gewichte[i] ?? 0;
          const istZiel = i === s.ziel;
          const zeigeZahl = zeigeGewichte && g >= 0.5 && !istZiel;
          return (
            <span key={i} className="inline-flex flex-col items-center">
              <span
                className={`rounded-md px-1.5 py-0.5 transition-all duration-700 motion-reduce:transition-none ${istZiel ? "ring-2 ring-primary font-semibold" : ""}`}
                style={zeigeGewichte && !istZiel ? { backgroundColor: `hsl(var(--primary) / ${g * 0.55})` } : undefined}
              >
                {w}
              </span>
              {zeigeGewichte && (
                <span className={`mt-0.5 h-4 text-xs font-semibold leading-4 text-brand-ink ${zeigeZahl ? "" : "invisible"}`} aria-hidden={!zeigeZahl}>
                  {zeigeZahl ? `${Math.round(g * 100)} %` : "–"}
                </span>
              )}
            </span>
          );
        })}
      </div>
      {zeigeGewichte && (
        <p className="mt-5 text-sm text-muted-foreground">
          „{s.woerter[s.ziel]}“ wird hier gelesen als: <span className="font-semibold text-foreground">{s.bedeutung}</span>
        </p>
      )}
    </div>
  );
}

const HINWEIS = <p className="text-xs text-muted-foreground">Stärkere Färbung = mehr Aufmerksamkeit. Werte vereinfacht zur Veranschaulichung.</p>;

export default function Aufmerksamkeit() {
  const captions = [
    <p key={0}>Dreimal dasselbe Wort: <strong>Bank</strong>. Für Menschen ist sofort klar, was gemeint ist. Woher weiß es das Modell?</p>,
    <>
      <p>Für jedes Wort prüft das Modell, <strong>welche anderen Wörter im Text wichtig sind</strong>. Das heißt Aufmerksamkeit (Attention).</p>
      <p>Hier achtet „Bank“ vor allem auf „vor dem Rathaus“ und „traf ich Herrn Müller“: eine Sitzbank.</p>
    </>,
    <p key={2}>„Konto“ und „überprüfen“ ziehen fast die ganze Aufmerksamkeit auf sich. Jetzt ist „Bank“ ein Geldinstitut.</p>,
    <p key={3}>„Flussufer“ und „nass“ entscheiden: wieder eine Sitzbank, diesmal am Wasser.</p>,
    <>
      <p>Schwerer: <strong>Worauf zeigt „er“?</strong> Pokal und Koffer sind beide männlich, die Grammatik hilft nicht.</p>
      <p>„er“ schaut über den ganzen Satz zurück. „Pokal“ und „groß“ geben den Ausschlag: Was zu groß ist, passt nicht hinein.</p>
    </>,
    <p key={5}>Nur ein Wort am Ende ist anders: <strong>klein</strong>. Jetzt zieht „Koffer“ die Aufmerksamkeit auf sich. Was zu klein ist, kann nichts aufnehmen.</p>,
    <>
      <p><strong>Jedes Wort fragt alle anderen: Wer hilft mir, meine Bedeutung zu klären?</strong> Das passiert für alle Wörter gleichzeitig und in vielen Schichten hintereinander.</p>
      <p>Für deine Prompts heißt das: Was nicht im Text steht, kann das Modell nicht beachten. Schreib die entscheidenden Wörter hinein und mach Bezüge eindeutig.</p>
    </>,
  ];

  return (
    <StepPlayer captions={captions}>
      {(step) => (
        <div className="grid gap-4">
          {step === 0 && BANK.map((s, i) => <SatzAnsicht key={i} s={s} zeigeGewichte={false} />)}
          {step >= 1 && step <= 3 && <SatzAnsicht s={BANK[step - 1]} zeigeGewichte />}
          {(step === 4 || step === 5) && <SatzAnsicht s={POKAL[step - 4]} zeigeGewichte />}
          {step === 6 && POKAL.map((s, i) => <SatzAnsicht key={i} s={s} zeigeGewichte />)}
          {step >= 1 && HINWEIS}
        </div>
      )}
    </StepPlayer>
  );
}
