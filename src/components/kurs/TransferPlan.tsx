/* ── Transferplan „Meine nächsten 30 Tage“ ──
 * Im Modul `transfer` (3-Tage-Kurs, Tag 3): drei Vorhaben, eine eigene Regel, ein Termin.
 * Speichert im Browser (`KURS_TRANSFER`, je Kurs über `kursSchluessel`), druckbar ohne Navigation.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.6)
 */
import { DruckBlatt, DruckFeld } from "@/components/kurs/DruckBlatt";
import { useKursNotiz } from "@/hooks/useKursNotiz";
import { LS_KEYS } from "@/lib/constants";

type TransferFeld = "vorhaben-1" | "vorhaben-2" | "vorhaben-3" | "regel" | "termin" | "rueckblick";

const VORHABEN: { id: TransferFeld; beispiel: string }[] = [
  { id: "vorhaben-1", beispiel: "Protokolle der Teamrunde jede Woche mit meinem ACTA-Prompt vorbereiten" },
  { id: "vorhaben-2", beispiel: "Einen Assistenten als Claude-Projekt für Antworten auf Kundenanfragen einrichten" },
  { id: "vorhaben-3", beispiel: "Das Plakat für das nächste Vereinsfest mit dem Bild-Baukasten gestalten" },
];

export function TransferPlan() {
  const { werte, setze, leeren } = useKursNotiz<TransferFeld>(LS_KEYS.KURS_TRANSFER);
  const leer = !Object.values(werte).some((w) => w?.trim());

  return (
    <DruckBlatt titel="Meine nächsten 30 Tage" text="Drei Vorhaben, eine Regel, ein Termin. Konkret und wiederkehrend schlägt groß und einmalig." leer={leer} leeren={leeren}>
      <div className="grid gap-4">
        {VORHABEN.map((v, i) => (
          <DruckFeld key={v.id} label={`Vorhaben ${i + 1}`} beispiel={v.beispiel} wert={werte[v.id] ?? ""} setze={(w) => setze(v.id, w)} />
        ))}
        <DruckFeld
          label="Meine Regel"
          hilfe="Woran du dich beim Arbeiten mit KI immer hältst."
          beispiel="Zahlen und Zitate prüfe ich immer an der Quelle."
          wert={werte.regel ?? ""}
          setze={(w) => setze("regel", w)}
        />
        <div className="grid gap-4 sm:grid-cols-[12rem_minmax(0,1fr)]">
          <DruckFeld label="Termin in 30 Tagen" beispiel="TT.MM.JJJJ" wert={werte.termin ?? ""} setze={(w) => setze("termin", w)} />
          <DruckFeld
            label="Dann schaue ich nach"
            beispiel="Was hat sich bewährt? Welche Vorlage behalte ich? Was lasse ich?"
            wert={werte.rueckblick ?? ""}
            setze={(w) => setze("rueckblick", w)}
          />
        </div>
      </div>
    </DruckBlatt>
  );
}
