import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { useKurs } from "@/contexts/KursContext";

/** Bilder vorladen, damit der nächste Klick ohne Flackern kommt. */
export function useVorladen(nr: number, schritt: number, anzahl = 2) {
  const { fs } = useKurs();
  useEffect(() => {
    if (!fs.anzahl) return;
    let pos = { nr, schritt };
    for (let i = 0; i < anzahl; i++) {
      pos = fs.weiter(pos.nr, pos.schritt);
      const img = new Image();
      img.src = fs.bild(pos.nr, pos.schritt);
    }
  }, [fs, nr, schritt, anzahl]);
}

interface FolieBildProps {
  nr: number;
  /** Aufbauschritt (0-basiert); weglassen = vollständige Folie. */
  schritt?: number;
  className?: string;
  /** Bild darf beim ersten Laden Vorrang haben (Beamer). */
  wichtig?: boolean;
}

/** Eine Folie des offenen Kurses als Bild im Format 16:9, mit Titel als Alternativtext. */
export function FolieBild({ nr, schritt, className, wichtig }: FolieBildProps) {
  const { fs } = useKurs();
  const f = fs.folie(nr);
  return (
    <img
      src={fs.bild(nr, schritt)}
      alt={f ? `Folie ${nr}: ${f.titel}` : `Folie ${nr}`}
      width={1600}
      height={900}
      decoding="async"
      loading={wichtig ? "eager" : "lazy"}
      className={cn("aspect-video h-auto w-full select-none bg-card object-contain", className)}
      draggable={false}
    />
  );
}
