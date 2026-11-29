import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { KursLayout } from "@/components/kurs/KursLayout";
import { PageHeader } from "@/components/PageHeader";
import { PraesentationBuehne } from "@/components/kurs/live/PraesentationBuehne";
import { PraesentationStart } from "@/components/kurs/live/PraesentationStart";
import { usePraesentation, vollbildUmschalten } from "@/hooks/usePraesentation";
import { useKurs } from "@/contexts/KursContext";
import { liveCode, setzeStand, starteLeitung, useKursLive } from "@/lib/kursLive";

/**
 * …/praesentation — Präsentieren aus der App.
 * Folien als Bilder mit schrittweisem Aufbau. Mit Leitstand (2-Tage-Kurs) geht jeder Klick an den Leitstand
 * der Kursleitung; ohne Leitstand (3-Tage-Kurs) blättert die Kursleitung am Beamer-PC, ohne Verbindung ins Netz.
 * Spec: docs/specs/2026-11-22-kurs-fahrplan-live.md, docs/specs/2026-11-29-kurs-intensiv.md (§3.4)
 */
export default function KursPraesentation() {
  const { kurs, fs, kursPfad } = useKurs();
  const live = useKursLive();
  const eigene = live.rolle === "leitung" && live.code === liveCode(kurs);
  // Rückkehr aus einer Demo-Seite: direkt wieder auf die Bühne (Vollbild bleibt erhalten).
  const [buehne, setBuehne] = useState(() => eigene && live.stand?.modus === "app");
  const p = usePraesentation(buehne && eigene);

  useEffect(() => {
    if (!fs.anzahl) return;
    if (!eigene) starteLeitung(kurs);
    else if (live.stand?.modus === "app") setzeStand({ modus: "folie", pfad: undefined });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kurs]);

  const start = (vonVorn: boolean) => {
    if (vonVorn) p.gehe(1);
    else setzeStand({ modus: "folie", pfad: undefined });
    setBuehne(true);
    if (!document.fullscreenElement) vollbildUmschalten();
  };

  const ende = () => {
    if (document.fullscreenElement) vollbildUmschalten();
    setBuehne(false);
  };

  if (buehne && eigene) return <PraesentationBuehne p={p} onEnde={ende} />;

  return (
    <KursLayout>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Für die Kursleitung"
          title="Präsentieren"
          description={
            kurs.leitstand
              ? "Die Folien laufen hier in der App. Volle Folien bauen sich Schritt für Schritt auf. Notizen, Zeitplan und Fernbedienung hast du im Leitstand."
              : "Die Folien laufen hier in der App, am Beamer-PC im Vollbild. Volle Folien bauen sich Schritt für Schritt auf; weiter mit Presenter oder Pfeiltasten."
          }
        />
        {fs.anzahl ? (
          eigene && <PraesentationStart onStart={start} />
        ) : (
          <p className="card-section text-muted-foreground">
            Die Folien für diesen Kurs folgen. Bis dahin führt die{" "}
            <Link to={kursPfad()} className="font-semibold text-brand-ink hover:underline">Kursübersicht</Link> durch den Ablauf.
          </p>
        )}
      </div>
    </KursLayout>
  );
}
