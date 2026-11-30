# Zweiter Kurs: „Generative KI in Beruf und Alltag“ (3 Tage, `/intensiv`)

Stand: umgesetzt (29.11.2026). Foliensatz `KI Kurs 3 Tage Intensiv-v14.pptx` gebaut, Folienbereiche eingetragen, Folienbilder exportiert (Kriterium 16) · Ausgangspunkt: Grill-Runde vom 29.11.2026 zum 3-Tage-Intensivkurs der VHS Potsdam (drei Runden, Q1–Q20).

## 0. Anlass

> „ich will jetzt einen zweiten KI Kurs in die App integrieren, er geht über 3 Tage, die materialien sind hier: C:\01 generative-KI\01c KI Intensiv Workshop\3 Tage KI Intensiv Kurs — bitte analysieren und vorschläge machen“ (Nutzer, 29.11.2026)

Aus der Wooclap-Evaluation des Kurses (VHS Potsdam, November 2025): „eine WebApp oder andere Übersicht mit Zusammenfassung aller im Kurs behandelten KI-Tools mit Infos zu Nutzung (kostenlos, kostenpflichtig), welches Tool für was besonders gut ist“ · „Vielleicht ein Skript für die Nachbearbeitung“ · „Mehr Übungen zum Formulieren von Prompts.“

## 1. Warum

Der 3-Tage-Kurs „Generative KI in Beruf und Alltag einsetzen“ läuft bisher mit PowerPoint (v11, Stand März 2026) und Padlet. Ein Teil davon ist veraltet (GPT-4o, Bard, Sora, Veo 2, Auto-GPT). Der 2-Tage-Kurs „Mit KI arbeiten“ hat in dieser App aktuelle Module, Übungen, Gruppenarbeit, Folien und Wissenscheck. Diese Teile sind aber fest auf einen Kurs mit zwei Tagen zugeschnitten.

Eine Kopie für den 3-Tage-Kurs würde jede Aktualisierung (Modelle, Klickpfade, Tools) verdoppeln. Deshalb gibt es einen gemeinsamen Bestand an Modulen und je Kurs einen eigenen Fahrplan. Nebenbei erfüllt das die Wünsche der Evaluation: Tool-Übersicht, Skript zum Nacharbeiten, mehr Prompt-Übungen. Davon profitiert auch der 2-Tage-Kurs.

## 2. Befunde aus dem Bestand (29.11.2026)

**Material** (Ordner `3 Tage KI Intensiv Kurs`):

- **Zeitplan:** `Kursbeschreibung … -v3.docx` mit 3 Tagen × 4 Blöcken × 90 Minuten, 09:00–16:15.
  - Tag 1: Grundlagen, Text-KI im Vergleich, Prompt-Labor, Mini-Szenarien.
  - Tag 2: Kreativ (Bild, Video, Audio), „Mein KI-Assistent“, Workflow-Challenge, Reflexion und „Best Prompt“.
  - Tag 3: Agenten und Automatisierung, Projektphasen I und II, Reflexion und Transfer.
- **Folien:** `KI Kurs 3 Tage Intensiv-v11.pptx`, 142 Folien, davon 6 ausgeblendet, 212 MB. Die Folien 93–142 bestehen fast nur aus Bildern: Lovable-Vorlagen, Manus, ein n8n-Workflow mit mehreren Agenten über OpenRouter (Folien 104–114), Voice Agents, Gamma, Logo-Varianten.
- **Gruppenübungen:** `Gruppenübungen … .pdf` mit 8 Übungen. Prompt-Labor, Tool-Vergleich und Mini-Anwendungsfall stehen schon in `gruppenarbeit.ts`.
- **Evaluation** (Wooclap, November 2025, 8 Bewertungen): Kurs insgesamt 4,6 von 5, Weiterempfehlung 5,0 von 5, Schwierigkeit der Übungen 4,3 von 5.
- **Padlet:** `t1p.de/ki-pad` laut Folie 2.

**Überschneidung mit dem 2-Tage-Kurs:**

- Der Fahrplan in §3.5 übernimmt 12 der 14 Module aus `lernpfad.ts`. `sprechen-und-sehen` passt inhaltlich, hat im Zeitplan aber keinen Block. `mini-projekte` wird durch die Projektphase ersetzt.
- 7 Gruppenaufgaben sind vorhanden.
- Das Mini-Projekt „Song und Musikvideo“ wurde am 23.11.2026 mit dem Vermerk „eigener Kurs“ entfernt (Commit `c0bb984`) und lässt sich fertig zurückholen.

**Kopplung an einen Kurs mit zwei Tagen:**

- `tag: 1 | 2` an 9 Stellen: `fahrplan.ts:13`, `lernpfad.ts:18`, `gruppenarbeit.ts:17`, `wissenscheck.ts:13`, `RoterFaden.tsx:5`, `KursAblauf.tsx:15`, `KursGruppen.tsx:15`, `KursCheck.tsx:11`, `KursHome.tsx:73`.
- `fahrplan.json` wird in 14 Dateien geladen.
- Pfade mit `/kurs` sind an 41 Stellen in 16 Dateien fest eingetragen.
- `folien.json` wird in 9 Dateien geladen.
- `folien.py` hat feste Pfade (`FAHRPLAN`, `AUFBAU`, `FOLIEN_JSON`, `NOTIZEN_JSON`, `BILDER`).
- Die Präsentation startet immer die Leitstand-Verbindung (`KursPraesentation.tsx:21` `starteLeitung()`).

**Weitere Befunde:**

- **Prüfen mit KI:** Der Prüfprompt landet nur in der Zwischenablage (`Verbessern.tsx:14`), Links zu Assistenten gibt es nicht. Die Werkstatt ist im Kursbereich nicht verlinkt (`KursLayout.tsx:19`), nur Folie 7 des 2-Tage-Kurses verweist auf `/playground`.
- **Fortschritt:** 6 Schlüssel `LS_KEYS.KURS_*`, kein Abgleich mit Supabase, weil der Kursbereich ohne Login läuft.
- **Tests:** Es gibt keinen Testrunner (`package.json`). Das Gate ist `npm run check` mit build, typecheck und lint.
- **Fremdinhalte in v11:** Die Lehrer-Prompt-Tabellen stammen aus einem Buch, die 4S-Methode aus einem Midjourney-Kurs. Beides schreiben wir in eigenen Worten neu und kopieren es nicht.

**Tool-Stand** (Recherche vom 29.11.2026 zu 33 Tools; Anhang [2026-11-29-kurs-intensiv-tools.md](2026-11-29-kurs-intensiv-tools.md) mit den Quellen Q1–Q38):

- **Assistenten:**
  - Custom GPTs werden am 11.12.2026 abgeschaltet und wandern zu „Plugins“ (OpenAI-Hilfe, Q27).
  - Gemini Gems sind seit 17.11.2026 schreibgeschützt und werden am 17.12.2026 entfernt.
  - Eigene Mistral-Agenten gibt es nur in Enterprise.
  - Claude-Projekte gibt es auch gratis, bis zu 5 Projekte (Q28).
- **Bild:** Mit Abo geht es über ChatGPT Images 2.6; Claude erzeugt keine Bilder (Q38).
- **Video:** Mit ChatGPT- oder Claude-Abo gibt es keinen Weg, denn Sora ist seit 26.04.2026 eingestellt. Gratis geht es mit Google Flow (50 Credits pro Tag, etwa 5 Clips à 10 s in 360p) und Google Vids (6 Clips pro Monat). Beides braucht ein Google-Konto ab 18. Ohne Google bleiben Kling oder Runway.
- **Musik:** Mit Abo gibt es keinen Weg. Gratis gehen Lyria 3.5 in der Gemini-App, Google Flow Music (früher Riffusion) und Suno Free (50 Credits pro Tag, ohne Download, nicht kommerziell). Das GEMA-Urteil gegen Suno (LG München I, 31.07.2026) ist nicht rechtskräftig.
- **Stimme:** ElevenLabs Free mit 10.000 Credits pro Monat, etwa 10 Minuten, nicht kommerziell. Außerdem der Audio-Überblick in NotebookLM.
- **App-Bau:**
  - Claude Artifacts, auch im Gratistarif.
  - Google AI Studio Build, gratis, bis zu 2 Apps online.
  - Lovable gratis nur 5 Credits pro Tag, höchstens 30 im Monat.
- **Agenten:** ChatGPT Work ersetzt seit 09.07.2026 den Agent-Modus. Gumloop hat keinen Gratistarif mehr.

## 3. Entwurf

### Entscheidungen der Grill-Runde (29.11.2026)

- **Q1 Pfad:** `/intensiv` mit dem Titel „Generative KI in Beruf und Alltag“ und dem Untertitel „3-Tage-Intensivkurs“. So bleiben die Pfade des 2-Tage-Kurses unverändert, und niemand muss erst einen Kurs wählen.
- **Q2 Begriffe:** Kurs-Auftritt, Kurs, Modul und Fahrplan stehen in `CONTEXT.md`. Der 3-Tage-Kurs ist ein zweiter Kurs im selben Auftritt, kein dritter Auftritt.
- **Q3 Module:** Module gehören zu keinem bestimmten Kurs. Den Tag legt nur der Fahrplan fest, damit eine Aktualisierung in beiden Kursen wirkt.
- **Q4 Fortschritt:** Erledigte Übungen und die Konto-Checkliste gelten für beide Kurse. Position und Wissenscheck stehen je Kurs. Die alten Schlüssel bleiben dem 2-Tage-Kurs, es braucht keine Migration.
- **Q5 Kurs-KI:** Es gibt keine Kurs-KI und keine Werkstatt im 3-Tage-Kurs, denn die Teilnehmenden haben bezahlte Konten bei OpenAI und Anthropic. Geprüft wird über Prüfprompt und Bewertung in der Zwischenablage.
- **Q6 Folien:** Ein neuer Satz auf Basis von v33, ergänzt um Folien aus v11.
- **Q7 Tool-Atlas:** eine eigene Seite für beide Kurse; `stand.ts` behält Modelle und Neuigkeiten.
- **Q8 Musikvideo:** „Song und Musikvideo“ kommt zurück, als Variante der Tag-2-Aufgabe „Tools kombinieren“.
- **Q9 Tag 3:** Eine Mini-App bauen die Teilnehmenden selbst (Weg siehe Q19). n8n gibt es nur als Vorführung, mit `optional` markiert. Voice Agents entfallen.
- **Q10 Kursskript:** eine druckbare Seite je Kurs.
- **Q11 Umfang:** Es gibt genug Zeit, gebaut wird alles.
- **Q12 Foliensatz:** Ich liefere eine Folienliste, der Nutzer baut den Satz in PowerPoint zusammen.
- **Q13 Folien im 3-Tage-Kurs:** eine Folienseite und eine Präsentation für den Beamer, ohne Leitstand, Live-Code, QR-Codes und Kurzlinks. Genutzt werden nur die PCs im Schulungsraum.
- **Q14 Leitstand im 2-Tage-Kurs:** Er bleibt vorerst; ihn zu entfernen ist eine eigene Aufgabe danach.
- **Q15 Mit KI prüfen:** Neben dem Kopieren gibt es die Knöpfe „ChatGPT öffnen“, „Claude öffnen“ und „Mistral öffnen“, in beiden Kursen. Der Prompt steht nie in der Adresse.
- **Q16 Roter Faden:** Tag 1 Fragen, Tag 2 Gestalten und Steuern, Tag 3 Spezifizieren. Die Wortmarke bleibt „KI-Kurs“, mit dem Zusatz „Intensiv“.
- **Q17 Branch:** Zuerst wird `feat/kurs-titel-folien-ruhiger` gemergt, danach entsteht `feat/kurs-intensiv` von `main`.
- **Q18 Assistent:** Hauptweg ist ein Claude-Projekt, die Alternative ein ChatGPT-Projekt. Custom GPTs, Gems und Mistral-Agenten fallen weg (§2). Der Nutzer hat der Empfehlung nicht widersprochen.
- **Q19 Mini-App:** Hauptweg ist Lovable, weil die 5 Gratis-Credits im Kurs bisher für fast alle gereicht haben. Alternativen sind Claude Artifacts (im Abo) und Google AI Studio Build (Google-Konto).
- **Q20 Google-Konto:** Ein Google-Konto wird nicht vorausgesetzt. Wer eins hat, arbeitet für Video mit Google Flow; wer keins hat, mit Kling oder Runway. Musik läuft über Suno, im Gratiskonto reichen ein paar Lieder.

### 3.1 Kurs-Register und Kontext

- **`src/data/kurs/kurse.ts`:** `KursId = "mit-ki-arbeiten" | "intensiv"` und `KursDef` mit folgenden Feldern:
  - `id`, `titel`, `untertitel`, `zusatz` (Wortmarke), `basis` (`"/kurs"` | `"/intensiv"`), `padlet`
  - `fahrplan` (Inhalt der `fahrplan.json`), `tage` (§3.2), `folien`, `folienBasis`, `notizen` (nur mit Leitstand), `faden`, `wissenscheck`
  - `leitstand: boolean`, `kurzlinks: boolean`, `speicherSuffix`

  Der 2-Tage-Kurs nutzt die vorhandenen Dateien an ihrem Ort, damit sich weder `folien.py` noch die alten Commits ändern. Der 3-Tage-Kurs liegt in `src/data/kurs/intensiv/`.
- **`src/contexts/KursContext.tsx`:** `KursProvider` und `useKurs()`, dazu die Helfer `kursPfad(rest)` (statt fester `/kurs/…`-Pfade) und `kursSchluessel(lsKey)`. `kursSchluessel` gibt für den 2-Tage-Kurs den alten Schlüssel zurück und hängt beim 3-Tage-Kurs `-intensiv` an.
- **Routen:** Die flachen Kursrouten in `App.tsx` werden zu einer Komponente `KursRoutes`. Sie hängt an `/kurs/*` mit `mit-ki-arbeiten` und an `/intensiv/*` mit `intensiv`.
  - `/f/:nr` und `/kurs/leitstand` gibt es nur im 2-Tage-Kurs.
  - `PUBLIC_PREFIXES` in `edition.ts` bekommt `/intensiv`.
  - `/` im Kurs-Auftritt führt weiter auf `/kurs`.
- **Fehlerfall:** Ein unbekanntes Modul unter `/intensiv/:id` zeigt die vorhandene Seite „nicht gefunden“ des Kursbereichs.

### 3.2 Module, Gruppenaufgaben und Wissenscheck ohne festen Kurs

- **Module:** `KursModul.tag` entfällt. Der Fahrplan jedes Kurses bekommt `tage: [{ tag, titel, text, module: ModulId[], gruppen: GruppenId[], optional? }]`.
  - Daraus entstehen Übersicht, Tageskarten und die Zuordnung zum Tag.
  - `ModulId` und `GruppenId` sind Union-Typen aus `as const` (`src/data/kurs/ids.ts`), ein Tippfehler im Fahrplan fällt also beim typecheck auf.
  - `tage` steht deshalb in TypeScript (`src/data/kurs/tage.ts`, `src/data/kurs/intensiv/tage.ts`), nicht in `fahrplan.json`: Aus JSON kommen IDs nur als `string`, der typecheck sähe den Tippfehler nicht. Blöcke und Stationen bleiben in der JSON, die `folien.py` liest. Geändert beim Gerüst (S0), 29.11.2026.
  - Texte, die einen Tag nennen (`lernpfad.ts:68`, `lernpfad.ts:286` sowie alle Treffer für „Tag 1“ und „Tag 2“ in den Daten), werden neutral formuliert, etwa „später im Kurs“ oder „dein Anwendungsfall vom ersten Tag“.
- **`optional`:** Das Feld wandert aus Modul und Gruppenaufgabe in den Fahrplan, also nach `tage[].optional` und in die Station, weil es je Kurs gilt. `artefakte` etwa ist im 3-Tage-Kurs optional, im 2-Tage-Kurs nicht. Der Hinweistext bleibt am Modul.
- **Gruppenaufgaben:** `Gruppenaufgabe.tag` und `wann` entfallen. Tag und Zeitpunkt kommen aus der Station im Fahrplan des Kurses.
- **Wissenscheck:** Er wird zu `Record<number, CheckFrage[]>` je Kurs. Tag 1 übernimmt die Fragen des 2-Tage-Kurses, Tag 2 und Tag 3 bekommen eigene Fragen.
- **Neue Module:** Sie liegen in `src/data/kurs/lernpfadErweitert.ts`; `KURS_MODULE` vereint beide Dateien.

### 3.3 Fortschritt (Daten)

- **Für beide Kurse:** `KURS_UEBUNGEN` und `KURS_KONTO`. Wer ein Modul in beiden Kursen öffnet, sieht denselben Stand.
- **Je Kurs** über `kursSchluessel`: `KURS_POSITION`, `KURS_CHECK` und neu `KURS_PROJEKT` (Projekt-Steckbrief, nur im 3-Tage-Kurs).
  - *Umsetzung:* dazu `KURS_TRANSFER` für den Transferplan „Meine nächsten 30 Tage“; beide über `useKursNotiz`.
- **Ohne gespeicherten Stand** gelten die Vorgaben. Es gibt keine Supabase-Tabelle und keinen Abgleich.
- **Fensternamen:** App-Tab und Folien-Tab (`kursPosition.ts`, `TAB`) tragen je Kurs ein eigenes Suffix, damit sich die Tabs beider Kurse nicht gegenseitig ersetzen.

### 3.4 Folien und Präsentieren

- **`leitstand: false`** im 3-Tage-Kurs:
  - `KursPraesentation` ruft `starteLeitung()` nicht auf.
  - `PraesentationStart` blendet Leitstand und Live-Code aus.
  - Die Pfeiltasten blättern wie bisher.
  - *Umsetzung:* `starteLeitung()` läuft doch, aber ohne Verbindung (`verbindung: "aus"`, kein Token). Gespeichert wird nur lokal die aktuelle Folie, damit Taste L und „Zurück dorthin“ funktionieren.
- **`kurzlinks: false`:** keine Route `/i/:nr` und keine QR-Codes.
- **`folien.py`:** `--kurs intensiv` setzt alle fünf Pfade auf `src/data/kurs/intensiv/`, `scripts/folien/aufbau-intensiv.json` und `public/folien/intensiv/`. Ohne `--kurs` bleibt alles wie bisher. `bauen` setzt die Fußzeile „Tag · Block · Als Nächstes“, aber keinen QR-Code, wenn `qr` im Fahrplan leer ist.
- **Folienliste:** In `docs/kurs-intensiv-folienliste.md` steht je Station, woher die Folien kommen: v33 Folie n, v11 Folie m, oder „neu“ mit Inhalt in Stichpunkten. Der Nutzer stellt danach den Satz in PowerPoint zusammen. Die Folienbereiche der Stationen werden erst danach eingetragen; bis dahin zeigt `/intensiv/folien` „Folien folgen“. Umgesetzt: Der Satz wurde aus v33 und neuen Folien nach v33-Mustern per Skript gebaut (PowerPoint und python-pptx), v11 liefert keine Folie; die Liste zeigt jetzt den gebauten Satz.
- **„KI erklärt“:** Neu ist `/intensiv/erklaert`, gruppiert nach den Blöcken des 3-Tage-Fahrplans (`animationen` in dessen `fahrplan.json`). `/erklaert/:slug` bleibt für beide Kurse gleich.
  - *Abweichung in der Umsetzung:* Der 3-Tage-Kurs öffnet die Animationen unter `/intensiv/erklaert/:slug`, damit Kopf, Navigation und „Zurück“ im Kurs bleiben. `/erklaert/:slug` funktioniert weiter für alle.

### 3.5 Fahrplan des 3-Tage-Kurses

Je Tag 4 Blöcke zu 90 Minuten. Stationen sind entweder vorhanden oder **neu**.

| Tag · Block | Stationen |
|---|---|
| 1 · 1 Was ist generative KI? | Begrüßung · `konto-einrichten` · `wie-sprachmodelle-arbeiten` mit Animationen (Nächstes Wort, Tokens, Diffusion) |
| 1 · 2 Text-KI im Vergleich | `recherche` · Gruppe `tool-vergleich` |
| 1 · 3 Prompting Basics | `fragen-mit-acta` · Gruppe `prompt-labor` · `grenzen-und-recht` |
| 1 · 4 Mini-Szenarien | Gruppe `eigener-anwendungsfall` · Wissenscheck Tag 1 |
| 2 · 1 Kreative Inhalte | `bilder` · **`bilder-gezielt`** · **`video`** · **`musik-und-stimme`** |
| 2 · 2 Mein KI-Assistent | `gestalten` · **Gruppe `ki-assistent`** · `artefakte` (optional) |
| 2 · 3 Tools kombinieren | **Gruppe `tools-kombinieren`** (Musikvideo · Podcast · Produktvorstellung) |
| 2 · 4 Reflexion, Grenzen, Best Prompt | `steuern` · **Gruppe `ergebnisse-bewerten`** · Best-Prompt-Kür im Padlet · Wissenscheck Tag 2 |
| 3 · 1 Agenten und Automatisierung | `delegieren` · **`notebooklm`** (seit 30.11.2026 statt `spezifizieren`) · **`mini-app`** · **`automatisieren`** (optional, n8n-Vorführung) |
| 3 · 2 Projektphase I | **`projekt`** mit Projekt-Steckbrief · Gruppe `agenten-aufgabe` als möglicher Projekttyp |
| 3 · 3 Projektphase II und Präsentationen | **Gruppe `projektphase`** · Vorstellung |
| 3 · 4 Reflexion und Transfer | `ki-im-betrieb` (optional) · **`transfer`** · Wissenscheck Tag 3 · Feedback |

### 3.6 Neue Inhalte

**Module** (Ziel, Kernpunkte, Prompts, Übung, je mit Plan B ohne Abo; Tools nach §7):

| Modul | Inhalt |
|---|---|
| `bilder-gezielt` | Bilder beschreiben mit Subjekt, Szene, Setting und Stil, dazu Licht, Farbe, Stimmung und Komposition. Mit dem Baukasten `BildPromptBaukasten.tsx`: Felder füllen, Prompt zum Kopieren. |
| `video` | Text zu Video und Bild zu Video; Kamera, Bewegung, Dauer; Kennzeichnung nach Art. 50 (Verweis auf `grenzen-und-recht`). Mit Google-Konto über Google Flow, ohne über Kling oder Runway (Q20). |
| `musik-und-stimme` | Den Songtext mit ChatGPT oder Claude schreiben, den Song mit Suno erzeugen; wer die Datei braucht und ein Google-Konto hat, nimmt die Gemini-App (Lyria 3.5, Download als MP3 oder MP4 mit Cover). Stimme und Podcast mit ElevenLabs oder NotebookLM. Rechte: Suno Free ist nicht kommerziell und erlaubt seit 03.09.2026 keinen Download; Udio und ElevenLabs Music erlauben gratis ebenfalls keinen Download; Gemini-Tracks tragen ein SynthID-Wasserzeichen; das GEMA-Urteil ist nicht rechtskräftig. |
| `mini-app` | Eine Mini-App aus einer Beschreibung bauen; den Auftrag schärfen die Teilnehmenden vorher im Chat. Hauptweg ist Lovable mit 5 Gratis-Credits am Tag, also mit sparsamen, gut vorbereiteten Aufträgen. Alternativen sind Claude Artifacts und Google AI Studio Build (Q19). Grenzen: keine echten Daten, keine Logins. |
| `notebooklm` | Nachtrag 30.11.2026: Fragen an eigene Unterlagen mit Belegen, Quellen vergleichen, Audio-Überblick anpassen, Mindmap und Quiz. Drei Kurs-Übungen (`nblm-stimmt`, `nblm-frage`, `nblm-audio`), eine Frage im Wissenscheck Tag 3. Folie 66 (v16). |
| `automatisieren` | Workflow gegen Agent; n8n-Vorführung; als optional markiert. |
| `projekt` | Projekt-Steckbrief (`ProjektSteckbrief.tsx`). Abschnitte: Problem, Ziel, Werkzeuge, Ablauf Eingabe → KI → Ergebnis, Prüfung durch Menschen, Datenschutz und Risiken, Dos und Don'ts, nächste Schritte. Er speichert in `KURS_PROJEKT` und lässt sich drucken. |
| `transfer` | Meine nächsten 30 Tage: drei Vorhaben, eine eigene Regel, ein Termin. Druckbar. |

**Gruppenaufgaben** (Phasen mit Minuten, Rollen, Startprompt, Prüfkriterien, Varianten, Plan B, Vorlage für den Padlet-Beitrag):

- **`ki-assistent`:** einen Assistenten als Claude-Projekt oder ChatGPT-Projekt bauen, testen und Regeln für den Einsatz festhalten (Q18).
- **`tools-kombinieren`:** drei Varianten. Musikvideo stammt aus `c0bb984`, Podcast stützt sich auf `lernvideo`, Produktvorstellung ist neu. Für das Musikvideo gilt: Suno Free lädt nicht herunter. Mit Google-Konto erzeugt die Gruppe den Song in der Gemini-App und lädt ihn als MP3 herunter, dann lässt er sich mit den Clips zusammenschneiden. Ohne Google-Konto bleibt Suno: Die Gruppe spielt den Song per Link ab und zeigt Bilder oder Clips dazu als Diashow. Mit Suno Pro geht auch der Zusammenschnitt. Nachtrag 29.11.2026, Quellen im Anhang.
- **`ergebnisse-bewerten`:** Rollen Faktenprüfer und Stilprüfer, vorher/nachher, 3–5 Regeln für die Qualitätskontrolle.
- **`projektphase`:** Arbeit am Steckbrief und eine Vorstellung von drei Minuten.

**Kurs-Übungen:** je eine für `bilder-gezielt`, `video`, `musik-und-stimme`, `mini-app` und `automatisieren`, mit Selbstcheck, Musterlösung und Prüfprompt.

**Wissenscheck:** je mindestens 6 Fragen für Tag 2 und Tag 3.

### 3.7 Für beide Kurse

- **Tool-Atlas:** `src/data/kurs/tools.ts` und `KursTools.tsx` unter `kursPfad("tools")`.
  - Je Tool: Kategorie (Text, Recherche, Bild, Video, Musik und Stimme, Präsentation, App-Bau, Assistenten, Agenten und Automatisierung), Anbieter und Sitz, Gratis-Umfang, günstigstes Abo, Konto nötig, wofür gut, Nutzungsrechte, Link, Kurstage.
  - Filter nach Kategorie, `STAND_DATUM` sichtbar.
  - `TOOLS` aus `stand.ts` wandert in den Atlas; die Stand-Seite verweist darauf.
  - Eintrag „Tool-Atlas“ in der Navigation.
- **Mit KI prüfen:** `PruefKnoepfe.tsx` kopiert den Prüfprompt und zeigt dazu die Links auf chatgpt.com, claude.ai und chat.mistral.ai (neuer Tab, ohne Prompt in der Adresse). Die Knöpfe stehen in allen Kurs-Übungen.
- **Kursskript:** `KursSkript.tsx` unter `kursPfad("skript")` zeigt alle Module des Fahrplans in dessen Reihenfolge mit Ziel, Kernpunkten und Prompts. Der Druckstil ist der des Spickzettels. Ein Link steht auf der Übersicht.

### 3.8 Auftritt des 3-Tage-Kurses

- **Wortmarke:** `KursLogo` erhält einen Zusatz, für diesen Kurs „Intensiv“.
- **Roter Faden:** `RoterFaden` liest `kurs.faden`. Schritt 1 steht über Tag 1, die Schritte 2 und 3 über Tag 2, Schritt 4 über Tag 3.
- **Navigation:** `KursLayout` nimmt Navigation und Padlet aus dem Kurs.
- **Bildschirm:** Zielgröße sind PCs mit 1280×800 und mehr.

## 4. Schritte

Voraussetzung: `feat/kurs-titel-folien-ruhiger` ist gemergt, `feat/kurs-intensiv` von `main` angelegt (Q17). Vor jedem Schritt `git pull`, falls Lovable mitgeändert hat.

- [x] **S0 Gerüst:**
  - `kurse.ts`, `KursContext.tsx`, `KursRoutes`, `src/data/kurs/intensiv/fahrplan.json` (Blöcke und Stationen ohne Folien), `tage.ts` je Kurs.
  - Neue Dateien mit Kopfkommentar: `lernpfadErweitert.ts`, `tools.ts`, `intensiv/wissenscheck.ts`, `BildPromptBaukasten.tsx`, `ProjektSteckbrief.tsx`, `PruefKnoepfe.tsx`, `KursTools.tsx`, `KursSkript.tsx`.
  - Typen `ModulId` und `GruppenId`.
  - Rümpfe enden mit `throw new Error('Gerüst')`.
  - Weil es keinen Testrunner gibt, dient der typecheck als Prüfung: Ein Fahrplan mit unbekannter Modul-ID scheitert.
  - Der Nutzer sieht den Gerüst-Diff; S0 wird mit S1 committet.
- [x] **S1 Module ohne festen Kurs, Routing:**
  - `tag` raus aus Modulen und Gruppenaufgaben; Texte neutral formulieren.
  - `kursPfad` an den 41 Stellen, `kursSchluessel` für Position und Check.
  - `KursHome`, `KursGruppen`, `KursCheck`, `RoterFaden` und `KursAblauf` für beliebig viele Tage.
  - Fensternamen je Kurs.
  - Der 2-Tage-Kurs verhält sich unverändert (Kriterium 1).
- [x] **S2 3-Tage-Kurs sichtbar:**
  - Fahrplan mit den vorhandenen Modulen.
  - Übersicht, Gruppenarbeit, Wissenscheck Tag 1, Wortmarke, roter Faden, Padlet, Navigation.
  - Präsentation ohne Leitstand.
  - `/intensiv/erklaert`.
- [x] **S3 Für beide Kurse:** Tool-Atlas mit den Daten aus §7, Prüf-Knöpfe, Kursskript.
- [x] **S4 Tag 2:**
  - Module `bilder-gezielt` mit Baukasten, `video` und `musik-und-stimme`.
  - Gruppen `ki-assistent`, `tools-kombinieren` und `ergebnisse-bewerten`.
  - Übungen, Wissenscheck Tag 2.
- [x] **S5 Tag 3:**
  - Module `mini-app`, `automatisieren` (optional), `projekt` mit Steckbrief und `transfer`.
  - Gruppe `projektphase`.
  - Übungen, Wissenscheck Tag 3.
- [ ] **S6 Folien** (zur Hälfte: Folienliste und `--kurs` stehen, der Satz fehlt):
  - [x] Folienliste anlegen, der Nutzer baut den Satz.
  - [x] `folien.py --kurs` einbauen; `intensiv/folien.json` als Platzhalter.
  - [ ] `bauen` und `export` mit dem Satz laufen lassen.
  - [ ] Folienbereiche in den Fahrplan eintragen; Folienseite und Präsentation mit echten Bildern; danach `animationen` auf Foliennummern umstellen (§7).
- [x] **S7 Doku:**
  - CLAUDE.md, Abschnitt „Kurs-Auftritt“: zwei Kurse, Register, neue Seiten.
  - `CONTEXT.md` prüfen: Widerspruch `KursModul.tag` streichen.
  - Diese Spec auf `umgesetzt` setzen.

## 5. Abnahmekriterien und Verifikation

1. **`/kurs` und `/f/12`:** Die Seiten verhalten sich wie vor dem Umbau. Die Wortmarke ist „KI-Kurs“, der rote Faden läuft über 2 Tage, 14 Module sind sichtbar. `/f/12` öffnet dieselbe Seite wie vorher, und `/kurs/leitstand` verbindet sich mit der Präsentation.
2. **`/intensiv`:** Die Wortmarke lautet „KI-Kurs Intensiv“ mit „Generative KI in Beruf und Alltag“. Drei Tageskarten zeigen die Module aus §3.5. Der rote Faden steht mit Schritt 1 über Tag 1, den Schritten 2–3 über Tag 2 und Schritt 4 über Tag 3.
3. **`/intensiv/fragen-mit-acta`:** Der Inhalt ist derselbe wie unter `/kurs/fragen-mit-acta`. Die Leiste zeigt „Tag 1 · Block 3/4“, und alle Links der Seite beginnen mit `/intensiv/` oder `/erklaert/`.
4. **Fortschritt gemeinsam:** Eine Übung in `/intensiv/recherche` wird als erledigt markiert. Unter `/kurs/recherche` ist sie dann ebenfalls erledigt.
5. **Wissenscheck getrennt:** Der Wissenscheck Tag 1 wird unter `/intensiv/check` beantwortet. Unter `/kurs/check` bleibt Tag 1 unbeantwortet.
6. **`/intensiv/praesentation`:** Nach dem Start gibt es weder Leitstand-Knopf noch Live-Code. Die Pfeiltasten blättern, und die Netzwerkanfragen enthalten keine Verbindung zu Supabase Realtime.
7. **Tool-Atlas:** `/kurs/tools` und `/intensiv/tools` zeigen den Atlas mit Stand-Datum. Der Filter „Video“ zeigt nur Video-Tools. Jede Karte nennt Gratis-Umfang, ob ein Konto nötig ist, Sitz und Link.
8. **Mit KI prüfen:** Bei einer Kurs-Übung führt „Prüfprompt kopieren“ dazu, dass die Zwischenablage den Prüfprompt enthält. „ChatGPT öffnen“, „Claude öffnen“ und „Mistral öffnen“ öffnen chatgpt.com, claude.ai und chat.mistral.ai in einem neuen Tab, ohne Prompt in der Adresse.
9. **`/intensiv/gruppen`:** Die Tage 1–3 lassen sich einklappen. Tag 2 enthält „Mein KI-Assistent“, „Tools kombinieren“ mit Musikvideo, Podcast und Produktvorstellung sowie „Ergebnisse bewerten“.
10. **Optional markiert:** Auf `/intensiv` tragen `automatisieren` und `artefakte` den Hinweis „optional“.
11. **`/intensiv/projekt`:** Der Steckbrief wird ausgefüllt und die Seite neu geladen; die Eingaben bleiben. Die Druckansicht zeigt ihn ohne Navigation auf A4.
12. **`/intensiv/skript`:** Die Druckvorschau enthält alle Module der drei Tage in Fahrplan-Reihenfolge, mit Prompts und ohne Navigation.
13. **`/intensiv/check`:** Tag 2 und Tag 3 haben je mindestens 6 Fragen mit Auflösung.
14. **Keine Werkstatt:** Keine Seite unter `/intensiv` enthält einen Link nach `/playground`.
15. **`/intensiv/erklaert`:** Die Animationen sind nach den Blöcken des 3-Tage-Fahrplans gruppiert.
16. **`folien.py`:** `python scripts/folien/folien.py export --kurs intensiv --pptx <Satz>` schreibt nach `public/folien/intensiv/` und `src/data/kurs/intensiv/folien.json`. Ohne `--kurs` ändert sich an den Dateien des 2-Tage-Kurses nichts.
17. **Gate:** `npm run check` läuft ohne Fehler.

Verifikation:

- Gate.
- Abnahme im eingebauten Browser mit dem Kurs-Auftritt bei 1280×800.
- Kriterium 8 im echten Chrome, wegen der Zwischenablage.
- Kriterium 16 erst mit dem zusammengestellten Foliensatz (S6).
- Präsentieren am Beamer-PC zeigt nur die echte Umgebung.

## 6. Bewusst draußen

- **Kurs-KI und Werkstatt im 3-Tage-Kurs:** Die Teilnehmenden haben eigene bezahlte Konten (Q5).
- **Leitstand, Live-Code, QR-Codes und Kurzlinks im 3-Tage-Kurs:** Es wird nur am PC im Schulungsraum präsentiert und geblättert (Q13).
- **Leitstand des 2-Tage-Kurses entfernen:** Das ist eine eigene Aufgabe (Q14).
- **n8n als Übung für Teilnehmende und Voice Agents:** n8n braucht API-Schlüssel und Einarbeitung (Q9).
- **Neue Erklär-Animationen:** Die vorhandenen 16 reichen für Version 1.
- **Abstimmung „Best Prompt“ in der App:** Sie läuft im Padlet.
- **Optimierung fürs Handy unter `/intensiv`:** nur PCs. Kaputt darf es dort trotzdem nicht sein.
- **Inhalte aus Fremdquellen:** Lehrer-Prompt-Tabellen und 4S-Texte werden nicht übernommen, und auch kein veralteter Stand aus v11.
- **Supabase:** keine Änderung.
- **Zugangsdaten-CSV aus dem Materialordner:** gehört nicht ins Repo.

## 7. Offene Fakten

- **Tool-Stand:** Er ist mit Quellen geklärt (Anhang). Unklar bleiben die Punkte in Abschnitt 4 des Anhangs, etwa Gratis-Limits für Bilder, Kling und Hedra, NotebookLM-Tageslimits und einige Preise. Im Tool-Atlas stehen sie als „ohne feste Zahl“ und mit Stand-Datum. Gepflegt wird monatlich, wie `stand.ts`.
- **Foliensatz:** gebaut (v14, 77 Folien; seit 30.11.2026 v16 mit 80 Folien, siehe Folienliste). Ohne Poppler rendert `folien.py export` die Bilder mit PowerPoint.
- **Agenten-Aufgabe:** Die Phasen ergeben 70 Minuten, die Station hatte 60. Geklärt: `agenten-aufgabe` 70 Minuten, `projekt` (Steckbrief) 20, Block 3 · 2 bleibt bei 90.
- **Padlet des 3-Tage-Kurses:** geklärt, `t1p.de/ki-pad` (`KURS_PADLET_INTENSIV`, Folie 2).
- **„KI erklärt“ ohne Folien:** Im 2-Tage-Kurs ordnet `animationen` jede Animation einer Foliennummer zu, daraus folgt der Block. Bis der 3-Tage-Satz steht (S6), gibt es keine Foliennummern; S2 ordnet die Animationen deshalb vorerst den Stationen zu. Erledigt: Seit dem Foliensatz stehen dort Foliennummern; `diffusion` wandert dabei von den Grundlagen zu `bilder` (Tag 2).
- **Minuten je Station:** In S4 und S5 an die Inhalte angeglichen; die Phasen der Gruppenaufgaben ergeben die Minuten ihrer Station, jeder Block hat 90 Minuten.
