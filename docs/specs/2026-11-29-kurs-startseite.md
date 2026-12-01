# Kurs-Startseite: drei Zustände statt einer Liste

Stand: umgesetzt (29.11.2026, Branch feat/kurs-startseite) · Ausgangspunkt: Entwurf „KI-Kurs Startseite – Redesign“ (Design-Canvas, KI-Werkstatt), vom Nutzer freigegeben mit einer Änderung (Anmelden statt Konto einrichten).

## 0. Anlass

> „bitte die startseite des Kurses vom UI/UX und User Journey verbessern“

Dazu kam die Freigabe des Entwurfs:

> „die Teilnehmer haben oft schon ein Konto und müssen sich nur dort anmelden. ansonsten so umsetzen, es gibt aber jetzt einen weiteren kurs (intensiv) der auch integriert ist“

## 1. Warum

Die Übersicht `/kurs` bzw. `/intensiv` zeigt immer dasselbe, egal ob jemand zum ersten Mal kommt, mitten im Kurs aus dem Folien-Tab zurückkehrt oder Tage später nachholt. Was fehlt:

- **Erster Besuch:** Oben stehen zwei gleich starke Wege („Folien im zweiten Tab“, „Mit Tag 1 starten“). Dass man mit zwei Tabs arbeitet, steht nur auf Folie 2.
- **Im Kurs:** „Weiter: Steuern-Duell“ nennt weder Tag, Block noch Folie. Der rote Faden und die Modulliste zeigen nicht, wo der Kurs steht.
- **Nach dem Kurs:** Den Stand gibt es nur als Summe. Welche Module noch offene Übungen haben, zeigen erst die einzelnen Knöpfe. Ausgelassene optionale Module fallen nicht auf.
- **Immer:**
  - 13 bis 17 umrandete Übungs-Knöpfe machen die Liste unruhig.
  - Die Themenliste im Tageskopf wird abgeschnitten.
  - Der Fortschrittsbalken ist grün, obwohl das Design-System Grün für „erledigt“ vorsieht.

## 2. Befunde aus dem Bestand (29.11.2026, main 31a6ac1)

- `src/pages/kurs/KursHome.tsx` dient beiden Kursen.
  - `useKurs()` liefert Kurs, Fahrplan und Pfade.
  - Der 2-Tage-Kurs hat 2 Tage, 14 Blöcke, 26 Stationen, 14 Module und 17 Übungen.
  - Der 3-Tage-Kurs hat 3 Tage, 12 Blöcke, 32 Stationen und 19 Module.
- Die zuletzt besuchte Station steht je Kurs in `LS_KEYS.KURS_POSITION` (+ `speicherSuffix`).
  - Sie wird gesetzt beim Blättern im Folien-Tab und beim Öffnen einer Kursseite mit eigener Station (`FahrplanLeiste`).
  - Die Übersicht selbst setzt sie nicht.
- Die letzte Station heißt in beiden Kursen `abschluss`.
- Der Wissenscheck speichert Bestwerte je Kurs als `{ tag1: 5, tag2: 4 }` (`KURS_CHECK`).
- Platz bei 1280×800, gemessen im eingebauten Browser:
  - `/kurs`: Die Kacheln enden bei 786 px, die Seite ist 810 px hoch. Das erfüllt Kriterium 9 aus `2026-11-26-kurs-orientierung.md`.
  - `/intensiv`: Die Seite ist 1008 px hoch, die Tageskarten 615 px. Schon heute scrollt die Seite.
- Modul 1 heißt „Konto einrichten: Datenschutz, Sicherheit, Anweisungen“. Es handelt vor allem von Einstellungen in einem Konto, das man schon hat.

## 3. Entwurf

### 3.1 Zustand der Seite (`useKursStand`)

Der Zustand wird aus der gespeicherten Position des offenen Kurses abgeleitet, ohne neues Speicherformat:

| Zustand | Bedingung | Statuskarte | Primäraktion |
|---|---|---|---|
| Erster Besuch | keine Position gespeichert | „Willkommen im Kurs“, drei Schritte | „Folien öffnen“ (zweiter Tab) |
| Im Kurs | Position vorhanden, nicht die letzte Station | keine, die Jetzt-Zeile in der Tageskarte von heute (§3.4, seit 30.11.2026) | je nach Station: „Zur Gruppenarbeit“, „Zur Übung“, „Zum Modul“, „Zum Wissenscheck“ |
| Nach dem Kurs | Position = letzte Station des Fahrplans | „Weiterlernen“ | „Übung fortsetzen“ |

Abgeleitet wird außerdem:

- **Heute:** der Tag des Blocks der Station.
- **Jetzt-Modul** (seit 30.11.2026, vorher „aktuelles Modul“ = letztes Modul im Block): das Modul, dessen Seite die Station ist. Ohne eigenes Modul (Gruppenarbeit, Wissenscheck, Begrüßung) gilt stattdessen das **Modul davor**: das letzte Modul desselben Tages vor der Station. Nach dessen Zeile steht die Station als eigene Zeile; gibt es keins, ganz oben.
- **Schritt des roten Fadens:** der höchste Faden-Schritt, dessen Disziplin ein Modul bis zur Station hatte. Beim ersten Besuch ist es 0, nach dem Kurs sind alle erledigt.

Hat die Station keine eigene Seite (Pfad = Übersicht, z. B. Begrüßung), führt die Primäraktion zur nächsten Station mit eigener Seite („Weiter: …“).

Ein Ablaufdatum gibt es bewusst nicht. Ein Kurs kann über Wochen verteilt sein. Wer den Abschluss nicht erreicht hat, sieht die letzte Station mit „Weiter“, und das bleibt richtig.

**Position nach dem Kurs halten** (`FahrplanLeiste`):

- Steht die Position auf der letzten Station, überschreiben Besuche von Kursseiten sie nicht mehr. Sonst fiele die Startseite nach „Übung fortsetzen“ auf „Jetzt im Kurs · Tag 1“ zurück.
- Nur das Blättern im Folien-Tab setzt sie neu, etwa wenn derselbe Rechner im nächsten Kurs wieder benutzt wird.
- Das Format bleibt, wie es ist.

### 3.2 Statuskarten

- **Willkommen** (über die ganze Breite unter dem Titel), drei Schritte:
  1. „Folien im zweiten Tab öffnen“, mit der Primäraktion.
  2. „Bei Claude oder ChatGPT anmelden“: Ein vorhandenes Konto reicht. Der Link führt zu Modul 1 und den Einstellungen dort.
  3. „Übungen hier abhaken“: Der Stand bleibt in diesem Browser.
- ~~**Jetzt im Kurs** (rechts neben dem Titel)~~: entfallen am 30.11.2026, siehe §7. Die Position steht nur noch in der Jetzt-Zeile der Tageskarte (§3.4).
- **Weiterlernen** (am selben Platz):
  - Übungen x von n mit Balken.
  - Die nächste offene Übung mit ihrem Modul.
  - Die optionalen Module des Kurses.
  - Ein Link zu den Folien.
  - Sind alle Übungen erledigt, führt die Primäraktion zum Wissenscheck.

Abweichung vom Entwurf (bis 30.11.2026): Dort stand die Jetzt-Karte über die ganze Breite. Rechts neben dem Titel spart sie etwa 80 px, und nur so passt die Seite weiter in 800 px.

### 3.3 Roter Faden mit Stand

`RoterFaden` bekommt `schritt`:

- Schritte davor sind erledigt (voller Knoten, Linie in Ziegel).
- Der aktuelle Schritt trägt „jetzt“.
- Spätere Schritte sind offen (Knoten mit Rand, Linie hell).

Ohne Prop sieht der Faden aus wie bisher.

### 3.4 Tageskarten und Modulzeilen

- **Tageskopf:** „n Module · Übungen x von y“ statt der abgeschnittenen Themenliste. Die Themenliste bleibt als Tooltip.
  - Im Zustand „Im Kurs“ trägt der heutige Tag die Marke „Heute“.
  - Unter `lg` steht der heutige Tag oben, die anderen Tage sind eingeklappt.
- **Modulzeile:** etwas dichter (py-2, ab lg py-1.5), das Jetzt-Modul mit gefülltem Nummernkreis und „jetzt“.
- **Jetzt-Zeile** (seit 30.11.2026, nur an der Karte von heute, `JetztZeile.tsx`): der eine Ort der Übersicht, der sagt, wo der Kurs steht.
  - Ist die Station eine Modulseite, bekommt die Modulzeile eine zweite Zeile: Typ (mit Stationstitel, wenn er vom Modultitel abweicht), Folie als Link in den Folien-Tab, ggf. „danach …“, rechts die Primäraktion. Die Dauer steht nur einmal (die des Moduls).
  - Sonst steht die Station als eigene Zeile nach dem Modul davor: Ortsmarke statt Nummer, Titel, Optional, „jetzt“, darunter Typ · Minuten · Folie, rechts die Primäraktion.
  - Ist die nächste Station ein Modul dieser Karte, trägt seine Zeile „als Nächstes“; sonst nennt die Jetzt-Zeile „danach …“ (gekürzt, voller Text im Tooltip). Führt der Knopf schon zur nächsten Station („Weiter: …“), entfällt beides.
  - Mobil steht der Knopf über die volle Breite unter den Angaben.
- **Übungs-Chip** statt umrandetem Knopf:
  - leise Fläche; offen in Ziegel-Soft, alles erledigt in Grün mit Haken;
  - Text nur „1/3“, damit Modultitel einzeilig bleiben. Das Wort „Übungen“ steht im Tageskopf, im Tooltip und für Screenreader.
  - mobil 44 px hoch.
- **Mobil:** Chip, Dauer und Pfeil stehen in einer zweiten Rasterzeile unter dem Titel, wie im 3-Tage-Kurs. Statuskarten setzen den Knopf unter den Text.
- **Nach dem Kurs:** Filter „Alle Module | Mit offenen Übungen (n)“. Er ist vorausgewählt und nennt, wie viele Module ausgeblendet sind.

### 3.5 Kacheln

- Der Fortschrittsbalken ist in Ziegel (`bg-primary`).
- Der Wissenscheck zeigt die Bestwerte je Tag („Tag 1: 5/6 · Tag 2 offen“).
- Nach dem Kurs ersetzt „Prompt-Vorlagen“ den Übungsstand, der dann in der Statuskarte steht.
- Spickzettel und Kursskript teilen sich eine Karte „Nachlesen“ mit zwei Links (Nachtrag 01.12.2026), es bleiben drei Kacheln.

### 3.6 Bausteine

Neuer Ordner `src/components/kurs/start/`, jede Datei unter 250 Zeilen:

- `useKursStand.ts`
- `WillkommenKarte.tsx`
- `JetztZeile.tsx` (bis 30.11.2026 `JetztKarte.tsx`)
- `WeiterlernenKarte.tsx`
- `TagesKarte.tsx` (mit Modulzeile)
- `StartKacheln.tsx`

`KursHome.tsx` setzt sie nur noch zusammen. Angepasst werden außerdem:

- `RoterFaden.tsx` und `uebung/UebungenAufUebersicht.tsx`.
- `live/FahrplanLeiste.tsx`: `TagesBalken` wird exportiert, die Position nach dem Kurs gehalten.
- `KursModulPage.tsx`: Sprung zu `#ueben`.
- `tailwind.config.ts`: `primary.deep`. Ohne den Eintrag erzeugte Tailwind `hover:bg-primary-deep` nicht, auch an sechs bestehenden Stellen.

## 4. Schritte

- S1 (ein Commit):
  - Bausteine nach §3.6.
  - `KursHome` umbauen.
  - Faden und Chip anpassen.
  - `npm run check`.
  - Abnahme im eingebauten Browser.

Es gibt keine Test-Infrastruktur (kein Test-Runner im Gate), daher kein S0 mit roten Tests.

## 5. Abnahmekriterien und Verifikation

1. `/kurs` ohne gespeicherte Position · öffnen · Karte „Willkommen im Kurs“ mit drei Schritten. Schritt 2 heißt „Bei Claude oder ChatGPT anmelden“ und sagt, dass ein vorhandenes Konto reicht. Auf der Seite gibt es genau einen Knopf in Ziegel: „Folien öffnen“.
2. `/kurs` mit Position `steuern-duell` · öffnen:
   - (seit 30.11.2026) In Tag 2 steht nach Modul 10 die Zeile „Steuern-Duell“ mit „Optional“, „jetzt“, „Gruppenarbeit · 25 Min · Folie 44“.
   - Modul 11 („Delegieren…“) trägt „als Nächstes“.
   - Die Primäraktion „Zur Gruppenarbeit“ führt zu `/kurs/gruppen#steuern-duell`. Sie ist der einzige Knopf in Ziegel, eine Jetzt-Karte im Kopf gibt es nicht.
3. Wie 2 · Roter Faden: Schritte 1–2 erledigt, Schritt 3 mit „jetzt“, Schritt 4 offen. Tag 2 trägt „Heute“. Nur die Zeile „Steuern-Duell“ trägt „jetzt“.
4. Wie 2, bei 1280×800 · ohne Scrollen sichtbar: Kopf, roter Faden, alle 14 Module mit Jetzt-Zeile und „Üben und wiederholen“. Die Seite ist höchstens 800 px hoch. Ebenso mit Position `start`, `lern-app` und `steuern`.
5. `/intensiv` mit Position `ki-assistent` · öffnen · Tag 2 trägt „Heute“, nach Modul 10 steht die Zeile „Mein KI-Assistent“ mit „jetzt“, Modul 11 („Artefakte…“) trägt „als Nächstes“, drei Tageskarten.
6. `/kurs` mit Position `abschluss` · öffnen:
   - Karte „Weiterlernen“ mit „x von 17 Übungen erledigt“, Primäraktion „Übung fortsetzen“ zum Modul der ersten offenen Übung.
   - Der Filter „Mit offenen Übungen“ ist aktiv und blendet Module ohne offene Übung aus.
   - Alle vier Faden-Schritte sind erledigt.
   - Nach „Übung fortsetzen“ und zurück auf `/kurs` steht dort weiter „Weiterlernen“.
7. Jede Tageskarte · Kopf zeigt „n Module · Übungen x von y“, nichts ist abgeschnitten.
8. Übungs-Chip · Klick · Er klappt die Übungen auf (`aria-expanded="true"`). Hat ein Modul alle Übungen erledigt, zeigt der Chip einen Haken auf grüner Fläche. Die Chips haben keinen Rahmen.
9. Kachel „Übungen erledigt“ · Balken in Ziegel (`bg-primary`), nicht grün.
10. Mobil (375 px) mit Position `steuern-duell` · Tag 2 steht vor Tag 1, Tag 1 ist eingeklappt und lässt sich aufklappen. Die Übungs-Chips sind mindestens 44 px hoch.

**Verifikation:**
- Gate: `npm run check`.
- Abnahme im eingebauten Browser. Die Position setze ich per `localStorage` (`kurs-position`, `kurs-position-intensiv`).

## 6. Bewusst draußen

- **Wie lange die Position gilt:** kein Ablauf nach Zeit (siehe §3.1).
- **Wissen, welche Module jemand gelesen hat:** Es gibt kein Tracking. „Optional“ nennt die optionalen Module des Kurses, nicht die tatsächlich ausgelassenen.
- **Kurztitel für Module** (Mobil-Entwurf): Das wären neue Daten. Mobil zeigen wir die vollen Titel.
- **Kein Scrollen beim ersten Besuch und im 3-Tage-Kurs:** nicht verlangt. Die Willkommenskarte und drei Tagesspalten brauchen mehr als 800 px.

## 7. Offene Fakten

Keine.

## 8. Nachtrag 30.11.2026: Position an einem Ort

> „als user sehe ich ich bin in modul 1 an tag 1 (screen 2) aber oben rechts (screen 3) wird steht folie 7, dann danach ...., dann der button zur übung — sollte der user nicht nur einen ort haben (die übersicht) wo er sieht an welcher stelle er ist, wie es weiter geht etc.“ — freigegeben mit „Ja, so umbauen“.

- Die Übersicht zeigte die Position dreimal: Jetzt-Karte im Kopf (mit dem Modultitel zweimal), „Heute“ am Tag, „jetzt“ an der Modulzeile.
- Jetzt steht sie nur noch in der Jetzt-Zeile der Tageskarte (§3.4). Die Jetzt-Karte ist entfallen, der Kopf zeigt im Kurs nur Titel und Kennzahlen. „Heute“ bleibt.
- Stationen ohne Modul (im 3-Tage-Kurs 14 von 33) bekommen eine eigene Zeile an ihrer Stelle im Ablauf; vorher markierte die Übersicht dann das letzte Modul im Block.
- Damit der 2-Tage-Kurs mit der zusätzlichen Zeile in 800 px bleibt, sind die Modulzeilen ab lg 4 px flacher (py-1.5) und die Angaben der Jetzt-Zeile einzeilig.
