import { useState } from "react";
import { KursLayout } from "@/components/kurs/KursLayout";
import { PageHeader } from "@/components/PageHeader";
import { RoterFaden } from "@/components/kurs/RoterFaden";
import { useErledigt } from "@/components/kurs/uebung/useErledigt";
import { StartKacheln } from "@/components/kurs/start/StartKacheln";
import { TagesKarte } from "@/components/kurs/start/TagesKarte";
import { WeiterlernenKarte } from "@/components/kurs/start/WeiterlernenKarte";
import { WillkommenKarte } from "@/components/kurs/start/WillkommenKarte";
import { useKursStand } from "@/components/kurs/start/useKursStand";
import { moduleImKurs, uebungenImKurs } from "@/data/kurs/kursInhalt";
import { uebungenFuer } from "@/data/kurs/uebungen";
import { useKurs } from "@/contexts/KursContext";
import { cn } from "@/lib/utils";
import { useTageZu } from "@/hooks/useTageZu";

/** Nach dem Kurs: alle Module oder nur die mit offenen Übungen. */
function ModulFilter({ nurOffen, setNurOffen, gesamt, mitOffenen }: { nurOffen: boolean; setNurOffen: (v: boolean) => void; gesamt: number; mitOffenen: number }) {
  const knopf = (aktiv: boolean) =>
    cn("rounded px-3 py-1 font-semibold transition-colors duration-100", aktiv ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground");
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      <div role="group" aria-label="Module filtern" className="inline-flex rounded-md border border-border bg-card p-0.5">
        <button type="button" aria-pressed={!nurOffen} onClick={() => setNurOffen(false)} className={knopf(!nurOffen)}>
          Alle {gesamt} Module
        </button>
        <button type="button" aria-pressed={nurOffen} onClick={() => setNurOffen(true)} className={knopf(nurOffen)}>
          Mit offenen Übungen ({mitOffenen})
        </button>
      </div>
      {nurOffen && <span className="text-xs text-ink-subtle">{gesamt - mitOffenen} Module ohne offene Übung ausgeblendet</span>}
    </div>
  );
}

/**
 * Kursübersicht `/kurs` bzw. `/intensiv` in drei Zuständen (erster Besuch, im Kurs, nach dem Kurs): die eine
 * Primäraktion (Willkommens- bzw. Weiterlernen-Karte, im Kurs die Jetzt-Zeile in der Tageskarte von heute),
 * der rote Faden mit Stand, die Tageskarten und „Üben und wiederholen“.
 * Im Kurs passt der 2-Tage-Kurs bei 1280 × 800 px ohne Scrollen auf den Bildschirm.
 * Spec: docs/specs/2026-11-29-kurs-startseite.md
 */
export default function KursHome() {
  const { kurs } = useKurs();
  const stand = useKursStand();
  const { erledigt } = useErledigt();
  const module = moduleImKurs(kurs);
  // Höchstens ein Modul hat seine Übungen aufgeklappt, damit die Übersicht übersichtlich bleibt.
  const [offen, setOffen] = useState<string | null>(null);
  const [nurOffen, setNurOffen] = useState(true);
  const kompakt = kurs.tage.length > 2;
  const live = stand.zustand === "live";
  const danach = stand.zustand === "danach";
  const { istZu, umschalten } = useTageZu(kurs);
  // Der heutige Tag bleibt offen, auch wenn er früher einmal ausgeblendet wurde: Dort steht die Jetzt-Zeile.
  const zuAm = (tag: number) => istZu(tag) && !(live && stand.heute === tag);

  const hatOffene = (id: string) => uebungenFuer(id).some((u) => !erledigt.includes(u.id));
  const mitOffenen = module.filter((x) => hatOffene(x.modul.id)).length;
  const filtern = danach && nurOffen && mitOffenen > 0;

  const kopf = (
    <PageHeader
      className={cn(stand.zustand === "erster" ? "gap-4 pb-4" : "border-0 pb-0")}
      eyebrow={kurs.zusatz ? kurs.untertitel : undefined}
      title={kurs.titel}
      description={`${kurs.tage.length} Tage · ${module.length} Module · ${uebungenImKurs(kurs).length} Übungen`}
    />
  );

  return (
    <KursLayout breit>
      <div className="space-y-4">
        {stand.zustand === "erster" ? (
          <>
            {kopf}
            <WillkommenKarte />
          </>
        ) : live ? (
          // Im Kurs steht die Position nur in der Tageskarte von heute (Jetzt-Zeile), nicht noch einmal im Kopf.
          <div className="border-b border-border pb-4">{kopf}</div>
        ) : (
          // grid-cols-1 (minmax(0,1fr)): sonst wächst die Spalte schmal auf die Breite der einzeiligen Texte in der Karte.
          <div className="grid grid-cols-1 gap-4 border-b border-border pb-4 xl:grid-cols-[minmax(0,1fr)_36rem] xl:items-end">
            {kopf}
            <WeiterlernenKarte />
          </div>
        )}

        <RoterFaden schritt={stand.fadenSchritt} />

        {danach && mitOffenen > 0 && <ModulFilter nurOffen={nurOffen} setNurOffen={setNurOffen} gesamt={module.length} mitOffenen={mitOffenen} />}

        {/* Ist ein Modul aufgeklappt, wächst nur seine Karte; sonst gleich hohe Karten. */}
        <div className={cn("grid grid-cols-1 gap-5", kompakt ? "lg:grid-cols-3" : "lg:grid-cols-2", (offen || filtern || kurs.tage.some((t) => zuAm(t.tag))) && "items-start")}>
          {kurs.tage.map((t) => {
            const tagesModule = module.filter((x) => x.tag === t.tag);
            const istHeute = live && stand.heute === t.tag;
            return (
              <TagesKarte
                key={t.tag}
                tag={t}
                module={tagesModule}
                sichtbar={filtern ? tagesModule.filter((x) => hatOffene(x.modul.id)) : tagesModule}
                kompakt={kompakt}
                heute={live && stand.heute === t.tag}
                klappbar={live && stand.heute !== t.tag}
                jetzt={live && stand.heute === t.tag && stand.station ? { station: stand.station, modul: stand.jetztModul, nach: stand.nachModul } : undefined}
                offen={offen}
                setOffen={setOffen}
                zu={zuAm(t.tag)}
                umschalten={istHeute ? undefined : () => umschalten(t.tag)}
              />
            );
          })}
        </div>

        <StartKacheln danach={danach} />
      </div>
    </KursLayout>
  );
}
