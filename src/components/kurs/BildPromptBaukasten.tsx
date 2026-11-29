/* ── Bild-Prompt-Baukasten ──
 * Im Modul `bilder-gezielt` (3-Tage-Kurs, Tag 2): Teilnehmende füllen Subjekt, Szene, Setting und Stil,
 * dazu Licht, Farbe, Stimmung und Komposition. Darunter steht der zusammengesetzte Prompt zum Kopieren
 * (`KopierKarte`). Leere Felder fallen weg. Kein Speichern, keine KI.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.6)
 */
import { useState } from "react";
import { Eraser, Sparkles } from "lucide-react";
import { KopierKarte } from "@/components/kurs/KopierKarte";

export type BildFeld = "subjekt" | "szene" | "setting" | "stil" | "licht" | "farbe" | "stimmung" | "komposition";

interface FeldDef {
  id: BildFeld;
  label: string;
  frage: string;
  beispiel: string;
  /** Steht vor dem Wert im fertigen Prompt („Licht: …“); die vier S stehen ohne Vorsatz. */
  vorsatz?: string;
}

export const BILD_FELDER: FeldDef[] = [
  { id: "subjekt", label: "Subjekt", frage: "Was steht im Vordergrund?", beispiel: "Ein kleines Café an einer Straßenecke" },
  { id: "szene", label: "Szene", frage: "Was passiert?", beispiel: "Menschen sitzen draußen mit Decken und heißen Getränken" },
  { id: "setting", label: "Setting", frage: "Wo spielt es, was ist im Hintergrund?", beispiel: "Altstadt im Herbst, Kopfsteinpflaster, bunte Blätter" },
  { id: "stil", label: "Stil", frage: "Foto, Aquarell, Comic, 3D …", beispiel: "Aquarell-Illustration", vorsatz: "Stil" },
  { id: "licht", label: "Licht", frage: "Tageszeit, Lichtquelle, hart oder weich?", beispiel: "tief stehende Nachmittagssonne, lange Schatten", vorsatz: "Licht" },
  { id: "farbe", label: "Farbe", frage: "Palette und Sättigung", beispiel: "warme Orange- und Brauntöne, wenig Blau", vorsatz: "Farben" },
  { id: "stimmung", label: "Stimmung", frage: "Was soll man fühlen?", beispiel: "gemütlich, einladend", vorsatz: "Stimmung" },
  { id: "komposition", label: "Komposition", frage: "Perspektive, Ausschnitt, Format, Platz für Text", beispiel: "leicht von oben, Querformat 3:2, oben frei für den Schriftzug „Herbstfest“", vorsatz: "Bildaufbau" },
];

const satz = (s: string) => (/[.!?…“"]$/.test(s) ? s : `${s}.`);

/** Setzt die gefüllten Felder in fester Reihenfolge zu einem Prompt zusammen. */
export function bildPrompt(werte: Partial<Record<BildFeld, string>>): string {
  return BILD_FELDER.flatMap((f) => {
    const w = werte[f.id]?.trim();
    if (!w) return [];
    return [satz(f.vorsatz ? `${f.vorsatz}: ${w}` : w.charAt(0).toUpperCase() + w.slice(1))];
  }).join(" ");
}

const BEISPIEL = Object.fromEntries(BILD_FELDER.map((f) => [f.id, f.beispiel])) as Record<BildFeld, string>;

function Feld({ f, wert, setze }: { f: FeldDef; wert: string; setze: (w: string) => void }) {
  return (
    <label className="grid gap-1">
      <span className="text-sm font-semibold">
        {f.label} <span className="font-normal text-muted-foreground">· {f.frage}</span>
      </span>
      <input
        value={wert}
        onChange={(e) => setze(e.target.value)}
        placeholder={f.beispiel}
        className="h-9 w-full rounded-md border border-input bg-card px-3 text-sm placeholder:text-ink-subtle"
      />
    </label>
  );
}

export function BildPromptBaukasten() {
  const [werte, setWerte] = useState<Partial<Record<BildFeld, string>>>({});
  const prompt = bildPrompt(werte);
  const setze = (id: BildFeld) => (w: string) => setWerte((v) => ({ ...v, [id]: w }));
  const gruppe = (ids: BildFeld[]) => BILD_FELDER.filter((f) => ids.includes(f.id));

  return (
    <section aria-labelledby="baukasten" className="card-section">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="baukasten" className="text-lg font-semibold">Bild-Prompt-Baukasten</h2>
          <p className="text-sm text-muted-foreground">Feld für Feld ausfüllen; leere Felder fallen weg. Der fertige Prompt steht unten zum Kopieren.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setWerte(BEISPIEL)} className="inline-flex h-8 items-center gap-1.5 rounded-md border border-input bg-card px-3 text-sm font-semibold hover:bg-accent">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} /> Beispiel einsetzen
          </button>
          <button onClick={() => setWerte({})} disabled={!prompt} className="inline-flex h-8 items-center gap-1.5 rounded-md border border-input bg-card px-3 text-sm font-semibold hover:bg-accent disabled:opacity-50">
            <Eraser className="h-3.5 w-3.5" strokeWidth={1.75} /> Leeren
          </button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <fieldset className="grid content-start gap-3">
          <legend className="eyebrow mb-2">Was zu sehen ist: die vier S</legend>
          {gruppe(["subjekt", "szene", "setting", "stil"]).map((f) => <Feld key={f.id} f={f} wert={werte[f.id] ?? ""} setze={setze(f.id)} />)}
        </fieldset>
        <fieldset className="grid content-start gap-3">
          <legend className="eyebrow mb-2">Wie es wirkt</legend>
          {gruppe(["licht", "farbe", "stimmung", "komposition"]).map((f) => <Feld key={f.id} f={f} wert={werte[f.id] ?? ""} setze={setze(f.id)} />)}
        </fieldset>
      </div>
      <div className="mt-5">
        {prompt ? (
          <KopierKarte
            titel="Dein Bild-Prompt"
            text={prompt}
            fuss={<p className="text-xs text-muted-foreground">Einfügen in ChatGPT, Gemini, Bing Image Creator oder Firefly. Danach im Dialog nachbessern und immer nur einen Baustein ändern.</p>}
          />
        ) : (
          <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">Hier entsteht dein Bild-Prompt. Fang mit dem Subjekt an.</p>
        )}
      </div>
    </section>
  );
}
