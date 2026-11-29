/* ── Ausfüllbares Blatt zum Drucken ──
 * Rahmen und Felder für Projekt-Steckbrief und Transferplan: am Bildschirm Eingabefelder, im Druck
 * der eingegebene Text (Eingabefelder würden lange Texte abschneiden). Die übrige Modulseite blendet
 * KursModulPage beim Drucken aus, sodass nur das Blatt auf A4 erscheint.
 */
import type { ReactNode } from "react";
import { Eraser, Printer } from "lucide-react";
import { useKurs } from "@/contexts/KursContext";

export function DruckBlatt({ titel, text, leer, leeren, children }: { titel: string; text: string; leer: boolean; leeren: () => void; children: ReactNode }) {
  const { kurs } = useKurs();
  const loeschen = () => {
    if (window.confirm(`${titel}: alle Eingaben in diesem Browser löschen?`)) leeren();
  };
  return (
    <section aria-label={titel} className="card-section print:border-0 print:p-0">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="eyebrow mb-1 hidden print:block">KI-Kurs{kurs.zusatz ? ` ${kurs.zusatz}` : ""} · {kurs.titel}</div>
          <h2 className="text-lg font-semibold print:font-serif print:text-2xl">{titel}</h2>
          <p className="text-sm text-muted-foreground print:hidden">{text}</p>
        </div>
        <div className="flex gap-2 print:hidden">
          <button onClick={() => window.print()} className="inline-flex h-8 items-center gap-1.5 rounded-md border border-input bg-card px-3 text-sm font-semibold hover:bg-accent">
            <Printer className="h-3.5 w-3.5" strokeWidth={1.75} /> Drucken oder als PDF
          </button>
          <button onClick={loeschen} disabled={leer} className="inline-flex h-8 items-center gap-1.5 rounded-md border border-input bg-card px-3 text-sm font-semibold hover:bg-accent disabled:opacity-50">
            <Eraser className="h-3.5 w-3.5" strokeWidth={1.75} /> Leeren
          </button>
        </div>
      </div>
      {children}
      <p className="mt-4 text-xs text-ink-subtle print:hidden">Wird nur in diesem Browser gespeichert. Auf einem fremden PC vor dem Gehen drucken oder als PDF speichern.</p>
    </section>
  );
}

interface FeldProps {
  label: string;
  hilfe?: string;
  beispiel?: string;
  wert: string;
  setze: (w: string) => void;
  zeilen?: number;
}

/** Ein Feld des Blatts: einzeilig ohne `zeilen`, sonst mehrzeilig. */
export function DruckFeld({ label, hilfe, beispiel, wert, setze, zeilen }: FeldProps) {
  const eingabe = "w-full rounded-md border border-input bg-card px-3 text-sm placeholder:text-ink-subtle print:hidden";
  return (
    <label className="grid content-start gap-1 break-inside-avoid">
      <span className="text-sm font-semibold">{label}</span>
      {hilfe && <span className="-mt-0.5 text-xs text-muted-foreground print:hidden">{hilfe}</span>}
      {zeilen ? (
        <textarea value={wert} onChange={(e) => setze(e.target.value)} rows={zeilen} placeholder={beispiel} className={`${eingabe} py-2 leading-relaxed`} />
      ) : (
        <input value={wert} onChange={(e) => setze(e.target.value)} placeholder={beispiel} className={`${eingabe} h-9`} />
      )}
      <span className="hidden min-h-[1.5rem] whitespace-pre-line border-b border-border pb-1 text-sm print:block">{wert}</span>
    </label>
  );
}
