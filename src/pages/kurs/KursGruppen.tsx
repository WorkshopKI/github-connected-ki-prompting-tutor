import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, MapPin } from "lucide-react";
import { KursLayout } from "@/components/kurs/KursLayout";
import { PageHeader } from "@/components/PageHeader";
import { GruppenAufgabe } from "@/components/kurs/GruppenAufgabe";
import { dauerMin, stationDerAufgabe, type Gruppenaufgabe } from "@/data/kurs/gruppenarbeit";
import { folienLabel } from "@/data/kurs/fahrplan";
import { gruppenImKurs, gruppeImKurs, type GruppeImKurs } from "@/data/kurs/kursInhalt";
import { useKurs } from "@/contexts/KursContext";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { useZuletzt } from "@/lib/kursPosition";
import { cn } from "@/lib/utils";

const istMiniProjekt = (g: Gruppenaufgabe) => g.titel.startsWith("Mini-Projekt:");
/** Kurzname für die Zeile unter einem eingeklappten Tag: „Steuern-Duell“, „Lernvideo aus eigenen Quellen“. */
const kurzname = (g: Gruppenaufgabe) => (istMiniProjekt(g) ? g.titel.split(": ")[1] : g.titel.split(": ")[0]);

function anzahlText(aufgaben: Gruppenaufgabe[]) {
  const mini = aufgaben.filter(istMiniProjekt).length;
  const uebung = aufgaben.length - mini;
  return [uebung && `${uebung} ${uebung === 1 ? "Übung" : "Übungen"}`, mini && `${mini} ${mini === 1 ? "Mini-Projekt" : "Mini-Projekte"}`].filter(Boolean).join(", ");
}

function AufgabeKarte({ x, aktuell }: { x: GruppeImKurs; aktuell: boolean }) {
  const { kurs, fp } = useKurs();
  const g = x.aufgabe;
  const st = stationDerAufgabe(fp, kurs, g);
  const ort = st && [fp.blockLabel(st).replace(/^Tag \d · /, ""), fp.blockById(st.block).titel, folienLabel(st)].filter(Boolean).join(" · ");
  return (
    <AccordionItem
      id={g.id}
      value={g.id}
      aria-current={aktuell ? "step" : undefined}
      className={cn("scroll-mt-32 rounded-lg border bg-card px-4", aktuell ? "border-brand-ink/50 ring-1 ring-brand-ink/30" : "border-border")}
    >
      <AccordionTrigger className="text-left hover:no-underline">
        <span>
          {ort && <span className="mb-0.5 block text-xs font-semibold text-brand-ink">{ort}</span>}
          <span className="flex flex-wrap items-center gap-2 font-semibold">{g.titel}{x.optional && <OptionalBadge />}</span>
          <span className="block text-sm font-normal text-muted-foreground">{g.ziel}</span>
          <span className="mt-1 block text-xs font-normal text-ink-subtle">
            {dauerMin(g)} Min · {g.gruppe}
          </span>
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <GruppenAufgabe g={g} />
      </AccordionContent>
    </AccordionItem>
  );
}

export default function KursGruppen() {
  /* Kurzlinks aus Folien und Fahrplan zeigen per #id auf eine Übung: Tag und Übung aufklappen, hinscrollen.
   * Umgekehrt setzt das Aufklappen den Anker, damit die Du-bist-hier-Leiste die richtige Übung zeigt.
   * Offen ist anfangs nur der Tag, an dem man im Kurs gerade ist (Anker, sonst zuletzt besuchte Station). */
  const { kurs, fp } = useKurs();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const zuletzt = useZuletzt();
  const anker = hash.replace("#", "");
  const [offen, setOffen] = useState<string[]>(anker ? [anker] : []);
  const selbstGesetzt = useRef(false);

  const alle = gruppenImKurs(kurs);
  const tage = fp.tage.filter((t) => alle.some((x) => x.tag === t));
  const mitMini = alle.some((x) => istMiniProjekt(x.aufgabe));
  const zuletztStation = fp.stationById(zuletzt?.station);
  const heute = gruppeImKurs(kurs, anker)?.tag ?? (zuletztStation ? fp.blockById(zuletztStation.block).tag : undefined);
  const [offeneTage, setOffeneTage] = useState<number[]>(() => [heute ?? 1]);

  useEffect(() => {
    if (!anker) return;
    if (selbstGesetzt.current) {
      selbstGesetzt.current = false;
      return;
    }
    // Von außen angesprungen (Folie, Leiste, Kurzlink): nur der Tag dieser Übung bleibt offen
    const tag = gruppeImKurs(kurs, anker)?.tag;
    if (tag) setOffeneTage([tag]);
    setOffen((o) => (o.includes(anker) ? o : [...o, anker]));
    const t = window.setTimeout(() => document.getElementById(anker)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    return () => window.clearTimeout(t);
  }, [anker]);

  const wechsel = (neu: string[]) => {
    const dazu = neu.find((id) => !offen.includes(id));
    setOffen(neu);
    if (dazu && dazu !== anker) {
      selbstGesetzt.current = true;
      navigate({ hash: dazu }, { replace: true });
    }
  };

  const tagUmschalten = (tag: number, auf: boolean) => setOffeneTage((t) => (auf ? [...t, tag] : t.filter((x) => x !== tag)));

  return (
    <KursLayout>
      <PageHeader
        className="mb-6"
        eyebrow={fp.tage.length > 2 ? `Tag 1 bis ${fp.tage.length}` : "Tag 1 und Tag 2"}
        title={mitMini ? "Gruppenarbeit und Mini-Projekte" : "Gruppenarbeit"}
        description={
          kurs.padlet
            ? "Jede Übung hat feste Zeiten, Rollen, einen Startprompt und Prompt-Inspiration. Eure Ergebnisse kommen ins Padlet, Spalte „Ergebnisse der Gruppen“."
            : "Jede Übung hat feste Zeiten, Rollen, einen Startprompt und Prompt-Inspiration. Eure Ergebnisse stellt ihr am Ende kurz im Plenum vor."
        }
      />
      <div className="grid gap-4">
        {tage.map((tag) => {
          const amTag = alle.filter((x) => x.tag === tag);
          const aufgaben = amTag.map((x) => x.aufgabe);
          const tagOffen = offeneTage.includes(tag);
          return (
            <Collapsible key={tag} open={tagOffen} onOpenChange={(auf) => tagUmschalten(tag, auf)} asChild>
              <section className="border-b border-border pb-4 last:border-b-0">
                <h2>
                  <CollapsibleTrigger className="group flex w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-md py-2 text-left">
                    <span className="text-xl font-semibold">Tag {tag}</span>
                    {heute === tag && (
                      <span className="inline-flex items-center gap-1 rounded bg-brand-soft px-1.5 py-0.5 text-xs font-semibold text-brand-soft-ink">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} /> Hier bist du
                      </span>
                    )}
                    <span className="text-sm text-muted-foreground">{anzahlText(aufgaben)}</span>
                    <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground group-hover:text-foreground">
                      <span className="max-sm:sr-only">{tagOffen ? "Einklappen" : "Aufklappen"}</span>
                      <ChevronDown className="h-5 w-5 transition-transform duration-200 group-data-[state=open]:rotate-180" strokeWidth={1.75} />
                    </span>
                  </CollapsibleTrigger>
                </h2>
                {!tagOffen && <p className="text-sm text-muted-foreground">{aufgaben.map(kurzname).join(" · ")}</p>}
                <CollapsibleContent>
                  <Accordion type="multiple" value={offen} onValueChange={wechsel} className="mt-2 grid gap-3">
                    {amTag.map((x) => (
                      <AufgabeKarte key={x.aufgabe.id} x={x} aktuell={x.aufgabe.id === anker} />
                    ))}
                  </Accordion>
                </CollapsibleContent>
              </section>
            </Collapsible>
          );
        })}
      </div>
    </KursLayout>
  );
}
