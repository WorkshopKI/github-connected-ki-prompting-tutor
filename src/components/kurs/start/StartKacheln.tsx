import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ClipboardCheck, FileText, GraduationCap, ScrollText, type LucideIcon } from "lucide-react";
import { UebungsFortschritt } from "@/components/kurs/uebung/UebungenAufUebersicht";
import { useKurs } from "@/contexts/KursContext";
import { LS_KEYS } from "@/lib/constants";
import { loadFromStorage } from "@/lib/storage";
import { KARTE } from "./stil";

interface Kachel {
  to: string;
  icon: LucideIcon;
  titel: string;
  text: string;
}

/** Bestwerte des Wissenschecks je Tag („Tag 1: 5/6 · Tag 2 offen“), ohne Ergebnis der allgemeine Satz. */
function useCheckText(): string {
  const { kurs, kursSchluessel } = useKurs();
  const best = loadFromStorage<Record<string, number>>(kursSchluessel(LS_KEYS.KURS_CHECK), {});
  if (!kurs.tage.some((t) => best[`tag${t.tag}`] !== undefined)) return "Fragen zu jedem Kurstag";
  return kurs.tage
    .map((t) => {
      const b = best[`tag${t.tag}`];
      return b === undefined ? `Tag ${t.tag} offen` : `Tag ${t.tag}: ${b}/${kurs.wissenscheck[t.tag]?.length ?? 0}`;
    })
    .join(" · ");
}

/**
 * „Üben und wiederholen“ unter den Tageskarten: Übungsstand (nach dem Kurs stattdessen die Prompt-Vorlagen, der Stand
 * steht dann in der Karte „Weiterlernen“), Wissenscheck mit Bestwerten, Spickzettel, Kursskript.
 * Spec: docs/specs/2026-11-29-kurs-startseite.md §3.5
 */
export function StartKacheln({ danach }: { danach: boolean }) {
  const { kursPfad } = useKurs();
  const kacheln: Kachel[] = [
    { to: "check", icon: ClipboardCheck, titel: "Wissenscheck", text: useCheckText() },
    { to: "spickzettel", icon: FileText, titel: "Spickzettel", text: "eine Seite zum Ausdrucken" },
    { to: "skript", icon: ScrollText, titel: "Kursskript", text: "alle Module zum Nachlesen" },
  ];
  if (danach) kacheln.unshift({ to: "vorlagen", icon: BookOpen, titel: "Prompt-Vorlagen", text: "Prompts für den Alltag danach" });

  return (
    <section aria-labelledby="mehr" className="space-y-2">
      <h2 id="mehr" className="eyebrow">Üben und wiederholen</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {!danach && (
          <li className={`flex items-center gap-3 px-4 py-3 ${KARTE}`}>
            <GraduationCap className="h-5 w-5 shrink-0 text-brand-ink" strokeWidth={1.75} />
            <UebungsFortschritt className="flex-1" />
          </li>
        )}
        {kacheln.map((k) => (
          <li key={k.to}>
            <Link to={kursPfad(k.to)} className={`group flex h-full items-center gap-3 px-4 py-3 transition-colors duration-100 hover:bg-accent ${KARTE}`}>
              <k.icon className="h-5 w-5 shrink-0 text-brand-ink" strokeWidth={1.75} />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{k.titel}</span>
                <span className="block text-sm text-muted-foreground">{k.text}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
