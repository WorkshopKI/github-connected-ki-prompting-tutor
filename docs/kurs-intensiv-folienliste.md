# Folienliste: 3-Tage-Kurs „Generative KI in Beruf und Alltag“

Stand 29.11.2026. Bauplan für den neuen Foliensatz (Spec `docs/specs/2026-11-29-kurs-intensiv.md`, §3.4 und Q6, Q12).

**So lesen:**
- Je Station des Fahrplans (`src/data/kurs/intensiv/fahrplan.json`), in Kursreihenfolge.
- **v33 F n** = Folie n aus `Kurs-ChatGPT-Einführung-und-Fortgeschrittene-Nov2026-v33.pptx` (2-Tage-Kurs). Titel wie in `src/data/kurs/folien.json`.
- **v11 F n** = Folie n aus `KI Kurs 3 Tage Intensiv-v11.pptx` (Materialordner). Nur übernehmen, was noch stimmt (Spec §6: kein veralteter Stand aus v11).
- **neu** = Folie im Stil von v33 neu bauen; Inhalt in Stichpunkten. Zahlen und Tool-Stand aus dem Tool-Atlas (`src/data/kurs/tools.ts`, Stand 29.11.2026).
- Überzeilen wie in v33: Versalien, bei Übungen mit Dauer und Sozialform („GRUPPENÜBUNG · 50 MIN · ZU ZWEIT“).
- Keine QR-Codes, keine Kurzlinks, kein Live-Code (Q13). Adresse der Lern-App: `prompting-studio.kilab.org/intensiv`.

**Danach:** Satz als PPTX speichern, Folienbereiche je Station als `"folien": [von, bis]` in `intensiv/fahrplan.json` eintragen, dann

```
python scripts/folien/folien.py bauen  --kurs intensiv --ein <Satz>.pptx --aus <Satz>-gebaut.pptx
python scripts/folien/folien.py export --kurs intensiv --pptx <Satz>-gebaut.pptx
```

Schrittweiser Aufbau je Folie (optional): `scripts/folien/aufbau-intensiv.json`, gleiches Format wie `aufbau.json`.

Grob geschätzt: 70 bis 80 Folien, davon etwa 45 aus v33, 5 aus v11 und 25 neu.

---

## Tag 1 · Verstehen und Fragen

### Block 1 · Was ist generative KI?

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `start` Begrüßung und Organisatorisches | 20 | v33 F1, neu (Kursablauf), v33 F5, F6, F8 | F1: Titel „Generative KI in Beruf und Alltag“, Überzeile „VHS-WORKSHOP · DREI TAGE“. F2 (Padlet) erst, wenn der Padlet-Link feststeht. F7 (Werkstatt) entfällt: Der Kurs nutzt keine Werkstatt. F6: Adresse auf `/intensiv` ändern. |
| `konto` Konto einrichten | 25 | v33 F3 | unverändert |
| `grundlagen` Was hinter ChatGPT & Co. steckt | 45 | v33 F9–F16, F19 | Optional als Mitmach-Einstieg: v11 F10 („Ich bin so glücklich, weil …“, Satz vervollständigen). |

**neu · Kursablauf** (ersetzt v33 F4)
- Überzeile „KURSABLAUF“, Titel „Drei Tage: verstehen, gestalten, anwenden“
- Drei Spalten: Tag 1 Verstehen und Fragen · Tag 2 Gestalten und Steuern · Tag 3 Spezifizieren und Anwenden
- Roter Faden darüber: 1 Fragen (Tag 1), 2 Gestalten und 3 Steuern (Tag 2), 4 Spezifizieren (Tag 3)

### Block 2 · Text-KI im Vergleich

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `recherche` Websuche und Deep Research | 30 | v33 F27 | v11 F32–F38 („Prompts mit Websuche“, Deep-Research-Prompts) **nicht** übernehmen: „Nutze die Websuche“ ist seit den aktuellen Modellen überholt. Für Fachrecherche: v11 F53 (Aufgabe „Forschungsstand Plastikverschmutzung“) mit neuem Screenshot aus SciSpace (früher typeset.io); v11 F54–F55 nicht übernehmen. |
| `tool-vergleich` Gruppe: Tool-Vergleich | 60 | v33 F17, F18, F28 | F17 und F18 (Assistenten 2026, drei Modellklassen) hier statt in den Grundlagen: Sie leiten den Vergleich ein. |

### Block 3 · Prompting Basics

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `acta` Fragen mit der ACTA-Methode | 35 | v33 F22–F25 | Optional als Vertiefung: v11 F43 (Persona-Prompt), Text an ACTA angleichen („Rolle“ statt „primen“). |
| `prompt-labor` Gruppe: Prompt-Labor | 35 | v33 F26 | Überzeile auf „35 MIN“ |
| `grenzen` Grenzen, Datenschutz und Recht | 20 | v33 F20, F21, F29, F30 | v11 F64 (AI Act) entfällt, F30 ist aktueller. |

### Block 4 · Mini-Szenarien

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `anwendungsfall` Gruppe: Mein Anwendungsfall | 70 | v33 F36 | Überzeile „70 MIN“; Hinweis auf zweite Runde (zwei Anwendungsfälle je Person). |
| `check-1` Wissenscheck Tag 1 | 20 | neu | |

**neu · Wissenscheck Tag 1** (gleiche Folie für Tag 2 und 3, nur Tag ändern)
- Überzeile „WISSENSCHECK · TAG 1“, Titel „Sechs Fragen, eine Minute je Frage“
- Lern-App → Kurs → Wissenscheck; Ergebnis bleibt nur im Browser
- Danach im Plenum: Welche Frage war am schwersten?

---

## Tag 2 · Gestalten und Steuern

### Block 1 · Kreative Inhalte

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `bilder` Bilder im Dialog erstellen | 20 | neu (Tagesbeginn), v33 F32–F35 | Optional: v11 F86–F88 (Roboter-Lehrer Schritt für Schritt) nur, wenn die Bilder selbst erzeugt sind; die Vorlage stammt aus einem Midjourney-Kurs. |
| `bilder-gezielt` Bilder gezielt beschreiben | 25 | neu (2), v11 F90–F92 | v11 F90–F92 (Schnellstart-, Stil- und Story-Prompts) als Ideensammlung. |
| `video` Video aus Text und Bild | 25 | neu (3) | v11-Bildfolien vorher sichten (siehe unten). |
| `musik-und-stimme` Musik und Stimme | 20 | v11 F24, neu (2) | v11 F24 (Lyrics-Prompt) übernehmen, den Song selbst neu erzeugen; v11 F25 entfällt (Dopplung). |

**neu · Tagesbeginn Tag 2** (nach dem Vorbild von v33 F37)
- Überzeile „TAG 2 · GESTALTEN UND STEUERN“, Titel „Heute: Bild, Video, Musik und dein eigener Assistent“
- Rückblick Tag 1 in einem Satz: präzise fragen mit ACTA, Ergebnisse prüfen
- Roter Faden mit Schritt 2 und 3 hervorgehoben

**neu · Bilder gezielt beschreiben (2 Folien)**
1. Überzeile „BILDER GEZIELT“, Titel „Vier S sagen, was zu sehen ist. Vier weitere, wie es wirkt“
   - Licht: Tageszeit, Lichtquelle (Morgenlicht, Gegenlicht, Kerzenschein)
   - Farbe: Palette, Sättigung (Erdtöne, kräftige Grundfarben, Schwarz-Weiß)
   - Stimmung: was man fühlen soll (ruhig, festlich, geheimnisvoll)
   - Komposition: Perspektive, Ausschnitt, Format, Platz für Text
2. Überzeile „ÜBUNG · 15 MIN · ALLEIN“, Titel „Immer nur einen Baustein ändern“
   - Dasselbe Motiv zweimal, nur das Licht geändert (zwei selbst erzeugte Bilder nebeneinander)
   - Baukasten in der Lern-App: `/intensiv/bilder-gezielt` (Screenshot)
   - Ohne Abo: Gemini (Google-Konto) oder Bing Image Creator (privates Microsoft-Konto)

**neu · Video aus Text und Bild (3 Folien)**
1. Überzeile „VIDEO“, Titel „Zwei Wege zum Clip: aus Text oder aus einem Bild“
   - Text zu Video: Szene, Handlung, Kamera, Ton
   - Bild zu Video: Standbild hochladen, nur die Bewegung beschreiben, Figuren bleiben gleich
   - Kamera: Totale, Nahaufnahme, Kamerafahrt, Schwenk · Dauer: 5 bis 10 Sekunden je Clip
2. Überzeile „VIDEO-TOOLS · STAND 29.11.2026“, Titel „Mit Google-Konto Flow, ohne Kling oder Runway“
   - Google Flow: 50 Credits am Tag, etwa fünf Clips à 10 s in 360p, ab 18
   - Kling (Wasserzeichen, Anbieter in China), Runway (125 Credits einmalig)
   - ChatGPT und Claude erzeugen kein Video, Sora ist eingestellt; sie schreiben den Video-Prompt
3. Überzeile „KENNZEICHNEN“, Titel „Realistische KI-Videos müssen erkennbar sein“
   - Art. 50 KI-Verordnung: Deepfakes von Menschen, Orten, Ereignissen kennzeichnen
   - Keine echten Personen ohne Einwilligung, keine Marken oder bekannten Figuren

**neu · Musik und Stimme (2 Folien)**
1. Überzeile „MUSIK · STAND 29.11.2026“, Titel „Den Text schreibt der Chatbot, die Musik ein eigenes Tool“
   - Suno: 50 Credits am Tag, im Gratistarif kein Download, nicht kommerziell
   - Gemini-App (Lyria 3.5, Google-Konto ab 18): Download als MP3 oder MP4 mit Cover, SynthID-Wasserzeichen
   - Stil beschreiben statt Künstler nennen
2. Überzeile „STIMME UND RECHTE“, Titel „Vorlesen, Podcast und was du darfst“
   - ElevenLabs: etwa 10 Minuten Sprache im Monat gratis, nicht kommerziell
   - NotebookLM: Podcast aus eigenen Unterlagen (Audio-Überblick auf Deutsch)
   - GEMA gegen Suno: LG München I, 31.07.2026, nicht rechtskräftig
   - Keine fremden Stimmen klonen

### Block 2 · Mein KI-Assistent

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `gestalten` Kontext gestalten | 20 | v33 F38–F40 | F38 (roter Faden): „Vier Disziplinen in drei Tagen“. |
| `ki-assistent` Gruppe: Mein KI-Assistent | 50 | neu (2) | |
| `artefakte` Artefakte (optional) | 20 | v33 F41, F42 | Überzeile mit „OPTIONAL“ (setzt `bauen` automatisch in die Fußzeile). |

**neu · Mein KI-Assistent (2 Folien)**
1. Überzeile „GRUPPENÜBUNG · 50 MIN · ZU ZWEIT ODER ZU DRITT“, Titel „Bau einen Assistenten für eine Aufgabe, die immer wiederkommt“
   - Ablauf: Aufgabe wählen · Anweisungen schreiben · Projekt anlegen · mit drei Fällen testen · drei Regeln festhalten
   - Rollen: Bau, Test, Protokoll
2. Überzeile „PROJEKTE STATT GPTs“, Titel „So legst du ein Projekt an“
   - Claude: Projekte → Neues Projekt → Anweisungen und Dateien (gratis bis zu 5 Projekte)
   - ChatGPT: Projekt mit Projektanweisungen
   - Custom GPTs werden am 11.12.2026 abgeschaltet, Gemini Gems werden zu Skills

### Block 3 · Tools kombinieren

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `tools-kombinieren` Gruppe: Tools kombinieren | 90 | neu (3) | v11 F26–F27 (Musikvideo mit Riffusion und Hedra) und F30 (Podcast mit NotebookLM, ElevenLabs, Spotify) **nicht** übernehmen: Riffusion heißt jetzt Google Flow Music, die Wege haben sich geändert. Nur Ideen und eigene Beispielbilder. |

**neu · Tools kombinieren (3 Folien)**
1. Überzeile „GRUPPEN-CHALLENGE · 90 MIN · ZU DRITT BIS VIERT“, Titel „Wählt eine Werkzeugkette“ (Aufbau wie v33 F49: drei Karten nebeneinander)
   - Song und Musikvideo: Songtext → Song → Bilder oder Clips → Schnitt oder Diashow
   - Podcast: Quellen → Skript oder NotebookLM → Stimme → Cover
   - Produktvorstellung: Kernbotschaft → Produktbild und Clip → Folien mit Gamma
2. Überzeile „SO ARBEITET IHR“, Titel „Vier Rollen, ein Ergebnis“ (wie v33 F50)
   - Regie, Text, Bild und Ton, Rechte
   - Je Baustein höchstens drei Versuche
   - Am Ende: zwei Minuten Vorstellung
3. Überzeile „MUSIKVIDEO · STAND 29.11.2026“, Titel „Mit Google-Konto schneiden, ohne als Diashow zeigen“
   - Mit Google-Konto: Song in der Gemini-App, als MP3 herunterladen, mit den Clips schneiden
   - Ohne: Suno-Song per Link abspielen, Bilder oder Clips als Diashow dazu
   - Mit Suno Pro geht der Zusammenschnitt ebenfalls

### Block 4 · Reflexion, Grenzen, Best Prompt

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `steuern` Steuern: klares Ziel statt Regeln | 20 | v33 F43 | |
| `ergebnisse-bewerten` Gruppe: Ergebnisse bewerten | 35 | neu | |
| `best-prompt` Best-Prompt-Kür im Padlet | 20 | neu | Padlet-Link fehlt noch (Spec §7). |
| `check-2` Wissenscheck Tag 2 | 15 | neu | Folie „Wissenscheck“ mit Tag 2 |

**neu · Ergebnisse bewerten**
- Überzeile „GRUPPENÜBUNG · 35 MIN · ZU ZWEIT“, Titel „Fakten und Stil getrennt prüfen“
- Rollen: Faktenprüfer (Zahlen, Namen, Daten, Quellen), Stilprüfer (Ton, Zielgruppe)
- Befunde an die KI geben, vorher und nachher vergleichen
- Ergebnis: drei bis fünf Regeln für die eigene Qualitätskontrolle

**neu · Best Prompt**
- Überzeile „BEST PROMPT“, Titel „Welcher Prompt hat heute am meisten bewirkt?“
- Jede Gruppe postet ihren besten Prompt mit Ergebnis ins Padlet, alle stimmen ab
- Kür: Was macht den Gewinner-Prompt stark?

---

## Tag 3 · Spezifizieren und Anwenden

### Block 1 · Agenten und Automatisierung

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `delegieren` Delegieren an KI-Agenten | 20 | neu (Tagesbeginn), v33 F45, F46 | v11 F123–F124 (Voice Agents) entfallen (Q9). |
| `spezifizieren` Spezifizieren | 20 | v33 F47 | |
| `mini-app` Eine Mini-App bauen | 35 | neu (2) | |
| `automatisieren` Abläufe automatisieren (optional) | 15 | neu (2) | Überzeile mit „OPTIONAL“ |

**neu · Tagesbeginn Tag 3**
- Überzeile „TAG 3 · SPEZIFIZIEREN UND ANWENDEN“, Titel „Heute: Aufträge für Agenten und dein eigenes Projekt“
- Roter Faden mit Schritt 4 hervorgehoben
- Ablauf des Tages: Agenten und Mini-App · Projektphase I und II · Transfer

**neu · Mini-App (2 Folien)**
1. Überzeile „MINI-APP · STAND 29.11.2026“, Titel „Aus einer Beschreibung wird eine App“
   - Lovable: 5 Credits am Tag, höchstens 30 im Monat; Änderungen bündeln
   - Alternativen: Claude Artifacts (auch gratis), Google AI Studio Build (Google-Konto)
   - Klein anfangen: eine Seite, eine Aufgabe
2. Überzeile „ÜBUNG · 35 MIN · ALLEIN ODER ZU ZWEIT“, Titel „Erst den Auftrag schärfen, dann bauen“
   - Auftrag: Zweck, Funktionen, Aussehen, Daten, „fertig, wenn …“
   - Grenzen: Beispieldaten, kein Login, keine Zahlungen
   - Höchstens drei Änderungsrunden

**neu · Abläufe automatisieren (2 Folien, optional)**
1. Überzeile „OPTIONAL · AUTOMATISIEREN“, Titel „Feste Schritte oder freies Ziel?“
   - Workflow: immer gleiche Schritte, gut prüfbar
   - Agent: wählt seine Schritte selbst, braucht Grenzen und Freigaben
   - Faustregel: gleich → Workflow, jedes Mal anders → Mensch oder Agent mit Freigabe
2. Überzeile „VORFÜHRUNG · n8n“, Titel „Auslöser, KI-Schritt, Aktion“
   - Screenshot des Vorführ-Ablaufs (z. B. Rechnung im Postfach → KI liest Betrag → Zeile in Tabelle)
   - n8n: Anbieter aus Deutschland, selbst betrieben kostenlos, Cloud ab 20 € im Monat
   - Prüfschritt durch einen Menschen vor allem, was nach außen geht

### Block 2 · Projektphase I

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `projekt` Projekt-Steckbrief | 30 | neu (2) | |
| `agenten-aufgabe` Gruppe: Agenten-Aufgabe | 60 | v33 F49 (nur Karte „Eine Aufgabe delegieren“), F50 | Als möglicher Projekttyp ankündigen; F49 auf eine Karte kürzen oder neu setzen. |

**neu · Projekt-Steckbrief (2 Folien)**
1. Überzeile „PROJEKT-STECKBRIEF · 30 MIN“, Titel „Dein Vorhaben auf einer Seite“
   - Acht Felder: Problem, Ziel, Werkzeuge, Ablauf Eingabe → KI → Ergebnis, Prüfung durch Menschen, Datenschutz und Risiken, Dos und Don'ts, nächste Schritte
   - In der Lern-App unter `/intensiv/projekt`, speichert im Browser, druckbar
2. Überzeile „BEISPIEL“, Titel „Antworthilfe für Kursanfragen“
   - Ausgefüllter Beispiel-Steckbrief (Beispiele aus der App übernehmen)

### Block 3 · Projektphase II und Präsentationen

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `projektphase` Gruppe: Projektphase und Vorstellung | 90 | neu (2) | |

**neu · Projektphase (2 Folien)**
1. Überzeile „PROJEKTPHASE · 90 MIN“, Titel „Vom Steckbrief zum ersten Prototyp“
   - Kleinster Teil, der heute funktioniert: Prompt, Assistent, Mini-App oder Agenten-Auftrag
   - Mit drei anonymisierten Fällen testen, Steckbrief nachtragen
2. Überzeile „VORSTELLUNG · 3 MIN JE PROJEKT“, Titel „Problem, Lösung, Vorführung, was noch fehlt“
   - Danach aus der Runde: eine Frage, ein Tipp

### Block 4 · Reflexion und Transfer

| Station | Min | Folien | Hinweis |
|---|---|---|---|
| `ki-im-betrieb` KI im Betrieb einführen (optional) | 20 | v33 F48 | Optional dazu v11 F63 („Mensch als Kontrolle und letzte Instanz“), sprachlich angleichen. |
| `transfer` Meine nächsten 30 Tage | 30 | neu, v33 F51 | F51 („Probier es diese Woche …“) als Abschluss der Station. |
| `check-3` Wissenscheck Tag 3 | 20 | neu | Folie „Wissenscheck“ mit Tag 3 |
| `abschluss` Feedback und Abschluss | 20 | v11 F142, neu | v11 F142 („Organisatorisches – Feedback“) mit aktuellem Feedback-Weg (z. B. Wooclap wie im November 2025). |

**neu · Meine nächsten 30 Tage**
- Überzeile „TRANSFER · 30 MIN · ALLEIN“, Titel „Drei Vorhaben, eine Regel, ein Termin“
- Vorhaben konkret und wiederkehrend („Protokolle mit meinem ACTA-Prompt“ statt „mehr KI nutzen“)
- Eine eigene Regel, z. B. „Zahlen und Zitate prüfe ich an der Quelle“
- Termin in 30 Tagen im Kalender; Plan in der Lern-App unter `/intensiv/transfer`, druckbar

**neu · Abschluss**
- Überzeile „ABSCHLUSS“, Titel „Was bleibt: Lern-App, Vorlagen, Tool-Atlas“
- Lern-App bleibt online: Kurs, Prompt-Vorlagen, Tool-Atlas, Spickzettel, Kursskript
- Modelle und Tools ändern sich monatlich, den Stand zeigt „Aktuelle Modelle“

---

## v11: was nicht übernommen wird

- **Veraltet:** F32–F38 (Prompts mit Websuche, Deep Research in alter Form), F26–F27 (Riffusion), F54–F55 (typeset.io-Screenshots), F64 (AI Act, Stand 2024), F123–F124 (Voice Agents, Q9).
- **Fremdquellen:** F48–F50 (Lehrer-Prompt-Tabellen aus „ChatGPT im Beruf“), F78–F85 (Vorlagen aus einem Midjourney-Kurs); Spec §6.
- **Allgemeine KI-Einführung:** F56–F63, F65–F68 (Begriffe, Geschichte, Marktentwicklung, Zukunft). v33 F10–F11 deckt das kürzer ab.
- **Ohne Text:** F3, F22–F23, F28–F29, F39, F51–F52, F69–F75, F93–F122, F125–F127, F130–F140 sind Bild- oder Videofolien. Vor einer Übernahme sichten; nur Beispiele, deren Tool es noch gibt und deren Rechte geklärt sind.
