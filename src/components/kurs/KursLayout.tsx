import { useEffect, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { BookOpen, LayoutDashboard, Map as MapIcon, MonitorPlay, PlayCircle, Users, Layers, Wrench } from "lucide-react";
import { FahrplanLeiste } from "@/components/kurs/live/FahrplanLeiste";
import { LeitungZurueck } from "@/components/kurs/live/LeitungZurueck";
import { KursLogo } from "@/components/kurs/KursLogo";
import { useKurs, type KursKontext } from "@/contexts/KursContext";
import { isKursEdition } from "@/lib/edition";
import { tabBenennen } from "@/lib/kursPosition";
import { cn } from "@/lib/utils";

/**
 * Schlanker Rahmen für den öffentlichen Kursbereich (/kurs, /intensiv, /erklaert).
 * Bewusst ohne Auth-, Sync- und Org-Kontext: läuft auch, wenn Login oder KI-Schnittstelle ausfallen.
 * Navigation, Wortmarke und Tab-Namen kommen aus dem offenen Kurs (`useKurs`).
 * Design-System „KI-Werkstatt“: typografische Wortmarke („KI-Kurs“), ruhige Navigation, eine Primäraktion.
 */
const KURS = isKursEdition();

/* Im Organisations-Auftritt kommt man aus der App hierher (z. B. über „KI erklärt“):
 * „Start“ führt zurück zur App-Startseite. Die Werkstatt (/playground) ist hier nicht verlinkt, der Kurs nutzt sie derzeit nicht.
 * Kein eigener Knopf „Übungen“ mehr: Die Übungen klappen auf der Kursübersicht direkt am Modul auf. */
const navFuer = ({ kursPfad }: KursKontext) => [
  ...(KURS ? [] : [{ to: "/", label: "Start", icon: LayoutDashboard, end: true }]),
  { to: kursPfad(), label: "Kurs", icon: MapIcon, end: true },
  { to: kursPfad("folien"), label: "Folien", icon: MonitorPlay },
  { to: kursPfad("/erklaert"), label: "KI erklärt", icon: PlayCircle },
  { to: kursPfad("vorlagen"), label: "Prompt-Vorlagen", icon: BookOpen },
  { to: kursPfad("gruppen"), label: "Gruppenarbeit", icon: Users },
  { to: kursPfad("tools"), label: "Tool-Atlas", icon: Wrench },
  { to: kursPfad("stand"), label: "Aktuelle Modelle", icon: Layers },
];

/**
 * `breit`: Übersichten mit drei Spalten nutzen bis zu 100rem, Lesetexte bleiben bei 70rem.
 * Der Kopf ist immer breit, damit er beim Seitenwechsel nicht springt.
 */
export function KursLayout({ children, breit = false }: { children: ReactNode; breit?: boolean }) {
  const k = useKurs();
  const { pathname } = useLocation();
  // App-Tab und Folien-Tab finden sich über ihren Fensternamen (siehe TabLink).
  useEffect(() => tabBenennen(k.kurs, pathname), [k.kurs, pathname]);
  const marke = ["KI-Kurs", k.kurs.zusatz].filter(Boolean).join(" ");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LeitungZurueck />
      <header className="z-20 border-b border-border bg-card md:sticky md:top-0 print:hidden">
        <div className="mx-auto flex max-w-[100rem] flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 max-md:gap-x-3 lg:px-8">
          <Link to={KURS ? k.kursPfad() : "/"} className="leading-tight" aria-label={KURS ? `${marke}, zur Kursübersicht` : `${marke}, zur Startseite`}>
            <KursLogo zusatz={k.kurs.zusatz} />
          </Link>
          <nav className="-mx-1 flex gap-0.5 overflow-x-auto whitespace-nowrap max-md:order-last max-md:w-full md:flex-wrap" aria-label="Kursbereich">
            {navFuer(k).map((n) => {
              const Icon = n.icon;
              return (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-semibold transition-colors duration-100 ${
                      isActive ? "bg-brand-soft text-brand-soft-ink" : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    }`
                  }
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                  {n.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
        {/* Du bist hier: im mitlaufenden Kopf, damit Thema und Übung beim Scrollen sichtbar bleiben */}
        <FahrplanLeiste />
      </header>
      <main className={cn("mx-auto px-4 py-6 lg:px-8 print:max-w-none print:p-0", breit ? "max-w-[100rem]" : "max-w-[70rem]")}>{children}</main>
    </div>
  );
}
