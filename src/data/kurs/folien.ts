/* ── Folien eines Kurses ──
 * folien.json und die Bilder unter public/folien/ (3-Tage-Kurs: public/folien/intensiv/) erzeugt
 * scripts/folien/folien.py export aus der PPTX: je Folie und Aufbauschritt ein Bild, dazu Titel.
 * Sprechernotizen liegen getrennt in folien-notizen.json und werden nur vom Leitstand geladen.
 * Sie sind trotzdem öffentlich abrufbar: keine vertraulichen Angaben in die Sprechernotizen schreiben.
 * In Komponenten: `useKurs().fs`.
 */
import type { KursDef } from "./kurse";

export interface Folie {
  nr: number;
  ueberzeile: string;
  titel: string;
  /** Anzahl Aufbauschritte; 1 = ohne schrittweisen Aufbau. */
  schritte: number;
}

export interface Foliensatz {
  folien: Folie[];
  /** 0, solange der Foliensatz eines Kurses noch nicht exportiert ist. */
  anzahl: number;
  version: string;
  folie: (nr: number) => Folie | undefined;
  /** Bild einer Folie im Aufbauschritt `schritt` (0-basiert); ohne Schritt das vollständige Bild. */
  bild: (nr: number, schritt?: number) => string;
  /** Position eine Stelle weiter (nächster Aufbauschritt, sonst nächste Folie). */
  weiter: (nr: number, schritt: number) => { nr: number; schritt: number };
  /** Position eine Stelle zurück; beim Zurückgehen auf eine Folie steht sie vollständig da. */
  zurueck: (nr: number, schritt: number) => { nr: number; schritt: number };
}

function erstelle(kurs: KursDef): Foliensatz {
  const { folien, version } = kurs.folien;
  const anzahl = folien.length;
  const folie = (nr: number): Folie | undefined => folien[nr - 1];
  return {
    folien,
    anzahl,
    version,
    folie,
    bild(nr, schritt) {
      const f = folie(nr);
      const s = Math.max(0, Math.min((f?.schritte ?? 1) - 1, schritt ?? (f?.schritte ?? 1) - 1));
      return `${kurs.folienBasis}/f${String(nr).padStart(2, "0")}-${s}.webp?v=${version}`;
    },
    weiter(nr, schritt) {
      const f = folie(nr);
      if (f && schritt < f.schritte - 1) return { nr, schritt: schritt + 1 };
      if (nr < anzahl) return { nr: nr + 1, schritt: 0 };
      return { nr, schritt };
    },
    zurueck(nr, schritt) {
      if (schritt > 0) return { nr, schritt: schritt - 1 };
      if (nr > 1) return { nr: nr - 1, schritt: (folie(nr - 1)?.schritte ?? 1) - 1 };
      return { nr, schritt };
    },
  };
}

const cache = new Map<string, Foliensatz>();

export function foliensatzVon(kurs: KursDef): Foliensatz {
  let fs = cache.get(kurs.id);
  if (!fs) cache.set(kurs.id, (fs = erstelle(kurs)));
  return fs;
}
