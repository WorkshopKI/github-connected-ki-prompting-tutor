import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, MapPin, X } from "lucide-react";
import { KursLayout } from "@/components/kurs/KursLayout";
import { PageHeader } from "@/components/PageHeader";
import { GruppenAufgabe } from "@/components/kurs/GruppenAufgabe";
import { dauerMin, stationDerAufgabe, type Gruppenaufgabe } from "@/data/kurs/gruppenarbeit";
import { folienLabel } from "@/data/kurs/fahrplan";
import { gruppenImKurs, gruppeImKurs, type GruppeImKurs } from "@/data/kurs/kursInhalt";
import type { KursTag } from "@/data/kurs/kurse";
import { useKurs } from "@/contexts/KursContext";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { TagKlappKnopf } from "@/components/kurs/TagKlappKnopf";
import { useTageZu } from "@/hooks/useTageZu";
import { useZuletzt } from "@/lib/kursPosition";
import { cn } from "@/lib/utils";

const istMiniProjekt = (g: Gruppenaufgabe) => g.titel.startsWith("Mini-Projekt:");
/** Kurzname für die Zeile eines ausgeblendeten Tages: „Steuern-Duell“, „Lernvideo aus eigenen Quellen“. */
const kurzname = (g: Gruppenaufgabe) => (istMiniProjekt(g) ? g.titel.split(": ")[1] : g.titel.split(": ")[0]);

function anzahlText(aufgaben: Gruppenaufgabe[]) {
  const mini = aufgaben.filter(istMiniProjekt).length;
  const uebung = aufgaben.length - mini;
  return [uebung && `${uebung} ${uebung === 1 ? "Übung" : "Übungen"}`, mini && `${mini} ${mini === 1 ? "Mini-Projekt" : "Mini-Projekte"}`].filter(Boolean).join(", ");
}

/** Kompakte Karte einer Aufgabe (wie auf „KI erklärt“); der Klick klappt die Details auf. */
function AufgabeKarte({ x, offen, umschalten }: { x: GruppeImKurs; offen: boolean; umschalten: () => void }) {
  const { kurs, fp } = useKurs();
  const g = x.aufgabe;
  const st = stationDerAufgabe(fp, kurs, g);
  return (
    <li id={g.id} className="scroll-mt-32">
      <button
        type="button"
        onClick={umschalten}
        aria-expanded={offen}
        aria-controls={`details-${g.id}`}
        aria-current={offen ? "step" : undefined}
        className={cn(
          "group flex h-full w-full gap-2 rounded-lg border bg-card px-4 py-3 text-left transition-colors duration-100",
          offen ? "border-brand-ink/50 ring-1 ring-brand-ink/30" : "border-border hover:border-input",
        )}
      >
        <span className="min-w-0 flex-1">
          {st?.folien && <span className="block text-xs font-semibold text-brand-ink">{folienLabel(st)}</span>}
          <span className="flex flex-wrap items-center gap-x-2 font-semibold leading-snug">
            {g.titel}
            {x.optional && <OptionalBadge />}
          </span>
          <span className="block text-sm leading-snug text-muted-foreground">{g.ziel}</span>
          <span className="mt-1 block text-xs text-ink-subtle">
            {dauerMin(g)} Min · {g.gruppe}
          </span>
        </span>
        <ChevronDown className={cn("mt-0.5 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200", offen && "rotate-180")} strokeWidth={1.75} />
      </button>
    </li>
  );
}

/** Details der offenen Aufgabe über die ganze Breite: schmal direkt unter ihrer Karte, ab sm unter allen Karten des Tages. */
function AufgabeDetails({ x, schliessen }: { x: GruppeImKurs; schliessen: () => void }) {
  const g = x.aufgabe;
  return (
    <li id={`details-${g.id}`} className="col-span-full rounded-lg border border-brand-ink/50 bg-card p-4 sm:order-last">
      <div className="mb-3 flex items-start justify-between gap-3">
        {/* schmal steht die Karte mit dem Titel direkt darüber */}
        <h3 className="font-semibold leading-snug max-sm:sr-only">{g.titel}</h3>
        <button type="button" onClick={schliessen} className="ml-auto inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" strokeWidth={1.75} /> Schließen
        </button>
      </div>
      <GruppenAufgabe g={g} />
    </li>
  );
}

interface TagProps {
  t: KursTag;
  aufgaben: GruppeImKurs[];
  heute: boolean;
  offen?: string;
  waehle: (id?: string) => void;
  zu: boolean;
  umschalten: () => void;
}

function TagAbschnitt({ t, aufgaben, heute, offen, waehle, zu, umschalten }: TagProps) {
  return (
    <section aria-labelledby={`tag${t.tag}`} className={cn("grid gap-x-8 gap-y-3 lg:grid-cols-[13rem_minmax(0,1fr)]", zu ? "py-3" : "py-5")}>
      <div>
        <div className="mb-0.5 flex items-center justify-between gap-2">
          <p className="eyebrow">Tag {t.tag}</p>
          <TagKlappKnopf tag={t.tag} zu={zu} umschalten={umschalten} />
        </div>
        <h2 id={`tag${t.tag}`} className="font-semibold leading-snug">{t.titel}</h2>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          {anzahlText(aufgaben.map((x) => x.aufgabe))}
          {heute && (
            <span className="inline-flex items-center gap-1 rounded bg-brand-soft px-1.5 py-0.5 text-xs font-semibold text-brand-soft-ink">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} /> Hier bist du
            </span>
          )}
        </p>
      </div>
      {zu ? (
        <p className="text-sm text-muted-foreground lg:self-end">{aufgaben.map((x) => kurzname(x.aufgabe)).join(" · ")}</p>
      ) : (
      <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {aufgaben.map((x) => {
          const istOffen = x.aufgabe.id === offen;
          return [
            <AufgabeKarte key={x.aufgabe.id} x={x} offen={istOffen} umschalten={() => waehle(istOffen ? undefined : x.aufgabe.id)} />,
            istOffen && <AufgabeDetails key="details" x={x} schliessen={() => waehle(undefined)} />,
          ];
        })}
      </ol>
      )}
    </section>
  );
}

/**
 * Gruppenarbeit wie „KI erklärt“: je Tag links Tag und Titel, rechts die Aufgaben als kompakte Karten.
 * Offen ist höchstens eine Aufgabe; sie steht im Anker (#id). Kurzlinks aus Folien und Fahrplan öffnen sie und
 * scrollen hin, umgekehrt setzt das Aufklappen den Anker, damit die Du-bist-hier-Leiste die richtige Übung zeigt.
 */
export default function KursGruppen() {
  const { kurs, fp } = useKurs();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const zuletzt = useZuletzt();
  const anker = hash.replace("#", "");
  const offen = gruppeImKurs(kurs, anker) ? anker : undefined;
  const selbstGesetzt = useRef(false);
  const { istZu, umschalten } = useTageZu(kurs);

  const alle = gruppenImKurs(kurs);
  const tage = kurs.tage.filter((t) => alle.some((x) => x.tag === t.tag));
  const mitMini = alle.some((x) => istMiniProjekt(x.aufgabe));
  const zuletztStation = fp.stationById(zuletzt?.station);
  const heute = gruppeImKurs(kurs, anker)?.tag ?? (zuletztStation ? fp.blockById(zuletztStation.block).tag : undefined);

  useEffect(() => {
    if (!anker) return;
    if (selbstGesetzt.current) {
      selbstGesetzt.current = false;
      return;
    }
    // Von außen angesprungen (Folie, Leiste, Kurzlink): zur Aufgabe scrollen.
    const t = window.setTimeout(() => document.getElementById(anker)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    return () => window.clearTimeout(t);
  }, [anker]);

  const waehle = (id?: string) => {
    selbstGesetzt.current = true;
    navigate({ hash: id ?? "" }, { replace: true });
  };

  return (
    <KursLayout breit>
      <PageHeader
        className="mb-0"
        eyebrow={fp.tage.length > 2 ? `Tag 1 bis ${fp.tage.length}` : "Tag 1 und Tag 2"}
        title={mitMini ? "Gruppenarbeit und Mini-Projekte" : "Gruppenarbeit"}
        description={
          kurs.padlet
            ? "Jede Übung hat feste Zeiten, Rollen, einen Startprompt und Prompt-Inspiration. Eure Ergebnisse kommen ins Padlet, Spalte „Ergebnisse der Gruppen“."
            : "Jede Übung hat feste Zeiten, Rollen, einen Startprompt und Prompt-Inspiration. Eure Ergebnisse stellt ihr am Ende kurz im Plenum vor."
        }
      />
      <div className="divide-y divide-border">
        {tage.map((t) => {
          const aufgaben = alle.filter((x) => x.tag === t.tag);
          return (
            <TagAbschnitt
              key={t.tag}
              t={t}
              aufgaben={aufgaben}
              heute={heute === t.tag}
              offen={offen}
              waehle={waehle}
              // Von einer Folie angesprungene Aufgabe zeigt ihren Tag, auch wenn er ausgeblendet ist.
              zu={istZu(t.tag) && !aufgaben.some((x) => x.aufgabe.id === offen)}
              umschalten={() => umschalten(t.tag)}
            />
          );
        })}
      </div>
    </KursLayout>
  );
}
