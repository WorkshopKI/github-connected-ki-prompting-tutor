/* ── Mit KI prüfen ──
 * „Prüfprompt kopieren“ legt Prüfprompt und eigenen Text in die Zwischenablage. Daneben öffnen
 * „ChatGPT öffnen“, „Claude öffnen“ und „Mistral öffnen“ chatgpt.com, claude.ai und chat.mistral.ai
 * in einem neuen Tab. Der Prompt steht nie in der Adresse: Teilnehmende fügen ihn dort selbst ein.
 * Steht in allen Kurs-Übungen beider Kurse (ersetzt den Kopierknopf in Verbessern.tsx).
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.7, Q15)
 */
import type { ReactElement } from "react";

export const PRUEF_CHATBOTS = [
  { name: "ChatGPT", url: "https://chatgpt.com/" },
  { name: "Claude", url: "https://claude.ai/new" },
  { name: "Mistral", url: "https://chat.mistral.ai/chat" },
] as const;

interface PruefKnoepfeProps {
  /** Prüfprompt; als Funktion, damit er erst beim Klick aus dem aktuellen Text entsteht. */
  prompt: () => string;
  /** Solange nichts zu prüfen ist (leeres Feld), bleiben die Knöpfe aus. */
  deaktiviert?: boolean;
}

export function PruefKnoepfe({ prompt, deaktiviert }: PruefKnoepfeProps): ReactElement {
  throw new Error("Gerüst");
}
