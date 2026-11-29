import type { KursModul } from "@/data/kurs/lernpfad";
import { BildPromptBaukasten } from "@/components/kurs/BildPromptBaukasten";
import { ProjektSteckbrief } from "@/components/kurs/ProjektSteckbrief";
import { TransferPlan } from "@/components/kurs/TransferPlan";

/** Werkzeuge, die gedruckt werden: Die übrige Modulseite blendet sich im Druck aus. */
export const DRUCK_WERKZEUGE: ReadonlySet<NonNullable<KursModul["werkzeug"]>> = new Set(["steckbrief", "transfer"]);

/**
 * Interaktives Werkzeug auf einer Modulseite (`KursModul.werkzeug`): Bild-Prompt-Baukasten, Projekt-Steckbrief
 * oder Transferplan. Läuft ohne Anmeldung und ohne KI.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.6)
 */
export function ModulWerkzeug({ art }: { art: NonNullable<KursModul["werkzeug"]> }) {
  switch (art) {
    case "bild-prompt":
      return <BildPromptBaukasten />;
    case "steckbrief":
      return <ProjektSteckbrief />;
    case "transfer":
      return <TransferPlan />;
    default:
      return null;
  }
}
