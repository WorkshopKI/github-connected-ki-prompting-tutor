# Begriffe

Ein Begriff je Zeile: Bedeutung in einem Satz · nicht sagen · Quelle. Der Skill `grillen` trägt geklärte Begriffe hier ein; Widersprüche zum Code werden benannt, nicht stillschweigend übernommen.

| Begriff | Bedeutung | Nicht sagen | Quelle |
|---|---|---|---|
| Vertraulichkeit | Stufe eines Prompts: `open`, `internal` oder `confidential`; `confidential` blockt die externe API. | Geheimhaltung, Schutzstufe | `src/data/models.ts`, CLAUDE.md „KI-Routing" |
| Abteilungskontext | Gewählter Scope aus `OrgContext` (`privat`, `organisation` oder eine von fünf Abteilungen); filtert Prompts, Beispiele und Use Cases. | Mandant, Tenant | `src/contexts/OrgContext.tsx` |
| ACTA | Methode zum Aufbau eines Prompts, im Onboarding gelehrt. | — | `src/components/ACTASection.tsx` |
| Kurs-Auftritt | Öffentlicher Bereich ohne Login für VHS-Teilnehmende (`edition = "kurs"`); enthält einen oder mehrere Kurse. | Kurs (für den Auftritt), Kursversion | `src/lib/edition.ts` |
| Kurs | Ein Kursangebot im Kurs-Auftritt mit eigenem Fahrplan, Padlet und Foliensatz: „Mit KI arbeiten“ (2 Tage, `/kurs`) und „Generative KI in Beruf und Alltag“ (3 Tage, `/intensiv`). | Edition, Auftritt | `src/data/kurs/kurse.ts`, `docs/specs/2026-11-29-kurs-intensiv.md` |
| Modul | Kursneutraler Lernbaustein mit Ziel, Kernpunkten, Prompts und Übung; welcher Tag und ob optional, legt `tage.ts` des Kurses fest. | Lektion (heißt in „KI erklärt“ ein Block des Fahrplans), Kapitel | `src/data/kurs/lernpfad.ts`, `lernpfadErweitert.ts` |
| Fahrplan | Ablauf eines Kurses: Tage → Blöcke → Stationen → Folien; eine Quelle für App und Foliensatz. | Agenda, Zeitplan (für die Datei) | `src/data/kurs/fahrplan.json`, `src/data/kurs/intensiv/fahrplan.json` |
| Tool-Atlas | Seite `/<kurs>/tools`: KI-Werkzeuge je Kategorie mit Gratis-Stand, Datenschutz und Stand-Datum. | Tool-Liste, Toolbox | `src/data/kurs/tools.ts` |
| Kursskript | Seite `/<kurs>/skript`: alle Module eines Kurses je Tag zum Nachlesen und Drucken. | Handout, Reader | `src/pages/kurs/KursSkript.tsx` |
