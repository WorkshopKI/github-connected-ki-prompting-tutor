/* ── Mit KI prüfen ──
 * „Prüfprompt kopieren“ legt Prüfprompt und eigenen Text in die Zwischenablage. Daneben öffnen
 * „ChatGPT öffnen“, „Claude öffnen“ und „Mistral öffnen“ chatgpt.com, claude.ai und chat.mistral.ai
 * in einem neuen Tab und kopieren den Prüfprompt dabei mit. Der Prompt steht nie in der Adresse:
 * Teilnehmende fügen ihn dort selbst ein (Strg+V).
 * Steht in allen Kurs-Übungen beider Kurse (ersetzt den Kopierknopf in Verbessern.tsx).
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.7, Q15)
 */
import { useState } from "react";
import { Check, ClipboardCopy, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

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

const KNOPF = "inline-flex h-9 items-center gap-2 rounded-md border border-input bg-card px-3 text-sm font-semibold";

export function PruefKnoepfe({ prompt, deaktiviert }: PruefKnoepfeProps) {
  const [kopiert, setKopiert] = useState(false);

  const kopieren = async () => {
    try {
      await navigator.clipboard.writeText(prompt());
      setKopiert(true);
      setTimeout(() => setKopiert(false), 2500);
    } catch {
      setKopiert(false);
    }
  };

  return (
    <div className="grid gap-1.5">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Mit KI prüfen">
        <button onClick={kopieren} disabled={deaktiviert} className={cn(KNOPF, "hover:bg-accent disabled:opacity-50")}>
          {kopiert ? <Check className="h-4 w-4" /> : <ClipboardCopy className="h-4 w-4" strokeWidth={1.75} />}
          {kopiert ? "Kopiert, jetzt im Chatbot einfügen" : "Prüfprompt kopieren"}
        </button>
        {PRUEF_CHATBOTS.map((c) =>
          deaktiviert ? (
            <span key={c.name} aria-disabled="true" className={cn(KNOPF, "opacity-50")}>
              {c.name} öffnen
            </span>
          ) : (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void kopieren()}
              className={cn(KNOPF, "hover:bg-accent")}
            >
              {c.name} öffnen <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          ),
        )}
      </div>
      <p className="text-xs text-muted-foreground">
        Kopiert deine Lösung mit den Kriterien; im Chatbot mit Strg+V einfügen. Geht mit jedem Chatbot, auch wenn die Lern-App offline ist.
      </p>
    </div>
  );
}
