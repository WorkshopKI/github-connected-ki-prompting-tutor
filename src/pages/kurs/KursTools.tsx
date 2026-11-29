/* ── Tool-Atlas ──
 * Seite `kursPfad("tools")` in beiden Kursen, Eintrag „Tool-Atlas“ in der Navigation.
 * Karten aus `TOOL_ATLAS` (src/data/kurs/tools.ts) mit Gratis-Umfang, Konto, Sitz und Link;
 * Filter nach Kategorie (?k=video) und auf die Tools des offenen Kurses (?kurs=1), Stand-Datum sichtbar.
 * Die Stand-Seite verweist hierher.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.7)
 */
import { useSearchParams } from "react-router-dom";
import { KursLayout } from "@/components/kurs/KursLayout";
import { PageHeader } from "@/components/PageHeader";
import { ToolKarte } from "@/components/kurs/ToolKarte";
import { useKurs } from "@/contexts/KursContext";
import {
  BESTER_WEG,
  EINGESTELLT,
  TOOL_ATLAS,
  TOOL_KATEGORIE_LABEL,
  TOOL_KATEGORIEN,
  TOOL_STAND_DATUM,
  type AtlasTool,
  type ToolKategorie,
} from "@/data/kurs/tools";
import { cn } from "@/lib/utils";

const filterKnopf = (an: boolean) =>
  cn(
    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold transition-colors",
    an ? "bg-brand-soft text-brand-soft-ink" : "text-muted-foreground hover:bg-accent hover:text-foreground",
  );

export default function KursTools() {
  const { kurs } = useKurs();
  const [params, setParams] = useSearchParams();
  const k = params.get("k");
  const kategorie = TOOL_KATEGORIEN.includes(k as ToolKategorie) ? (k as ToolKategorie) : null;
  const nurKurs = params.get("kurs") === "1";

  const tageImKurs = (t: AtlasTool) => t.kurstage[kurs.id] ?? [];
  const basis = nurKurs ? TOOL_ATLAS.filter((t) => tageImKurs(t).length > 0) : TOOL_ATLAS;
  const kategorien = TOOL_KATEGORIEN.filter((x) => (!kategorie || x === kategorie) && basis.some((t) => t.kategorie === x));

  const setze = (neu: { k?: ToolKategorie | null; kurs?: boolean }) => {
    const p: Record<string, string> = {};
    const kk = neu.k === undefined ? kategorie : neu.k;
    const nk = neu.kurs === undefined ? nurKurs : neu.kurs;
    if (kk) p.k = kk;
    if (nk) p.kurs = "1";
    setParams(p, { replace: true });
  };

  return (
    <KursLayout>
      <PageHeader
        className="mb-4 gap-4 pb-4"
        eyebrow={`Stand ${TOOL_STAND_DATUM} · monatlich geprüft`}
        title="Tool-Atlas"
        description="KI-Tools für Text, Recherche, Bild, Video, Musik, Apps und Agenten: was gratis geht, ob du ein Konto brauchst und wo der Anbieter sitzt. Preise und Limits ändern sich oft; im Zweifel gilt die Seite des Anbieters."
      />

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Kategorie wählen" className="flex flex-wrap gap-1 rounded-lg border border-border bg-card p-1">
          <button onClick={() => setze({ k: null })} aria-pressed={!kategorie} className={filterKnopf(!kategorie)}>
            Alle <span className="tabular-nums text-xs font-normal">{basis.length}</span>
          </button>
          {TOOL_KATEGORIEN.map((x) => {
            const n = basis.filter((t) => t.kategorie === x).length;
            if (!n) return null;
            return (
              <button key={x} onClick={() => setze({ k: x })} aria-pressed={kategorie === x} className={filterKnopf(kategorie === x)}>
                {TOOL_KATEGORIE_LABEL[x]} <span className="tabular-nums text-xs font-normal">{n}</span>
              </button>
            );
          })}
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={nurKurs} onChange={(e) => setze({ kurs: e.target.checked })} className="h-4 w-4 accent-[hsl(var(--primary))]" />
          Nur Tools aus diesem Kurs
        </label>
      </div>

      {!kategorie && !nurKurs && (
        <section aria-labelledby="bester-weg" className="mb-8 rounded-lg border border-border bg-card p-4">
          <h2 id="bester-weg" className="mb-1 font-semibold">Kurz gesagt: welches Tool wofür?</h2>
          <p className="mb-3 text-sm text-muted-foreground">Mit einem Abo von ChatGPT oder Claude und ohne Abo.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="text-xs text-muted-foreground">
                <tr className="border-b border-border">
                  <th className="py-2 pr-3 font-semibold">Aufgabe</th>
                  <th className="py-2 pr-3 font-semibold">Mit ChatGPT- oder Claude-Abo</th>
                  <th className="py-2 font-semibold">Ohne Abo</th>
                </tr>
              </thead>
              <tbody>
                {BESTER_WEG.map((w) => (
                  <tr key={w.aufgabe} className="border-b border-border last:border-b-0 align-top">
                    <td className="py-2 pr-3 font-semibold">{w.aufgabe}</td>
                    <td className="py-2 pr-3">{w.mitAbo}</td>
                    <td className="py-2">{w.gratis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="grid gap-8">
        {kategorien.map((x) => (
          <section key={x} aria-labelledby={`k-${x}`}>
            <h2 id={`k-${x}`} className="mb-3 text-lg font-semibold">{TOOL_KATEGORIE_LABEL[x]}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {basis
                .filter((t) => t.kategorie === x)
                .map((t) => (
                  <ToolKarte key={t.name} t={t} tage={tageImKurs(t)} />
                ))}
            </div>
          </section>
        ))}
      </div>

      {!kategorie && (
        <section aria-labelledby="eingestellt" className="mt-10">
          <h2 id="eingestellt" className="eyebrow mb-2">Nicht mehr verfügbar</h2>
          <ul className="grid gap-1 text-sm text-muted-foreground">
            {EINGESTELLT.map((e) => (
              <li key={e.name}>
                <span className="font-semibold text-foreground">{e.name}:</span> {e.text}
              </li>
            ))}
          </ul>
        </section>
      )}
    </KursLayout>
  );
}
