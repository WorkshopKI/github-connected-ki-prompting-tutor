# Folienliste: 3-Tage-Kurs „Generative KI in Beruf und Alltag“

Stand 30.11.2026. Der Foliensatz ist gebaut: **`KI Kurs 3 Tage Intensiv-v16.pptx`** im Materialordner `3 Tage KI Intensiv Kurs` (Spec `docs/specs/2026-11-29-kurs-intensiv.md`, §3.4, Q6 und Q12).

- 80 Folien: 44 aus v33, 11 davon angepasst, und 36 neue Folien im Stil von v33, jeweils nach einer v33-Folie als Muster. v15 ergänzt drei Folien (14, 15, 51), angeregt durch den NotebookLM-Satz „Decoding the Glass Box“; aus ihm ist kein Bild übernommen.
- Die Folienbereiche je Station stehen als `"folien": [von, bis]` in `src/data/kurs/intensiv/fahrplan.json`, die Animationen als Foliennummern unter `animationen`.
- Der schrittweise Aufbau steht in `scripts/folien/aufbau-intensiv.json` (70 Folien, 214 Klicks). Die Schritte stammen aus `aufbau.json`, von der Quell- bzw. Musterfolie in v33.
- **v33** = `Kurs-ChatGPT-Einführung-und-Fortgeschrittene-Nov2026-v33.pptx` (2-Tage-Kurs). Aus v11 (`KI Kurs 3 Tage Intensiv-v11.pptx`) ist keine Folie übernommen.
- Keine QR-Codes, keine Kurzlinks, kein Live-Code (Q13). Adresse der Lern-App: `prompting-studio.kilab.org/intensiv`.

**Neu bauen und exportieren** (im Repo-Ordner, der Satz `v16` ist schon gebaut):

```
python scripts/folien/folien.py bauen  --kurs intensiv --ein <Satz ohne Aufbau>.pptx --aus "KI Kurs 3 Tage Intensiv-v16.pptx"
python scripts/folien/folien.py export --kurs intensiv --pptx "KI Kurs 3 Tage Intensiv-v16.pptx"
```

`bauen` setzt Fußzeile, Schrittleiste, Abschnitte je Block und den Aufbau. Kleine Korrekturen gehen direkt in v16. `export` braucht LibreOffice und Poppler (`pdftoppm`).

Wer Folien einfügt oder löscht, muss `folien` und `animationen` in `intensiv/fahrplan.json` und die Nummern in `aufbau-intensiv.json` nachziehen.

---

## Folien je Station

### Tag 1 · Block 1 · Was ist generative KI?

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 1 | `start` | v33 F1, angepasst | Generative KI in Beruf und Alltag |
| 2 |  | v33 F2, angepasst | Alles, was du brauchst, steht im Padlet |
| 3 |  | neu nach v33 F49 | Drei Tage: verstehen, gestalten, umsetzen |
| 4 |  | v33 F5 | 16 Animationen zum Mitklicken |
| 5 |  | v33 F6, angepasst | Üben und wiederholen, auch nach dem Kurs |
| 6 |  | v33 F8, angepasst | Was bringst du mit, was willst du mitnehmen? |
| 7 | `konto` | v33 F3, angepasst | Richte dein Konto in zehn Minuten ein |
| 8 | `grundlagen` | v33 F9 | Wie Sprachmodelle arbeiten |
| 9 |  | v33 F10 | Von Chatbots zu Agenten in neun Jahren |
| 10 |  | v33 F11 | Generative KI ist ein kleiner, neuer Teil der KI |
| 11 |  | v33 F12 | Ein Sprachmodell schreibt Wort für Wort |
| 12 |  | v33 F13 | Ein Modell rechnet mit Wortteilen und Zahlen |
| 13 |  | v33 F14 | Der Kontext entscheidet, was ein Wort bedeutet |
| 14 |  | neu nach v33 F49 | Ein Wort am Ende ändert, worauf „er“ zeigt |
| 15 |  | neu nach v33 F38 | Vier Schritte für jedes neue Wort |
| 16 |  | v33 F15 | Freundlich heißt nicht richtig |
| 17 |  | v33 F16, angepasst | Nie zweimal dieselbe Antwort |
| 18 |  | v33 F19 | Nachdenken macht Rechnen sicherer |

### Tag 1 · Block 2 · Text-KI im Vergleich

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 19 | `recherche` | v33 F27 | Deep Research spart Zeit, prüfen musst du selbst |
| 20 |  | neu nach v33 F8 | Der Forschungsstand in fünf Minuten |
| 21 | `tool-vergleich` | v33 F17 | Alle können viel, die Stärken unterscheiden sich |
| 22 |  | v33 F18 | Merk dir drei Klassen statt vieler Namen |
| 23 |  | v33 F28 | Tool-Vergleich: Drei Assistenten, eine Frage |

### Tag 1 · Block 3 · Prompting Basics

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 24 | `acta` | v33 F22 | Präzise fragen mit der ACTA-Methode |
| 25 |  | v33 F23 | ACTA macht aus einer Frage einen Auftrag |
| 26 |  | v33 F24 | Aus einer Bitte wird ein Auftrag |
| 27 |  | v33 F25 | Ein ACTA-Prompt für deinen Alltag |
| 28 | `prompt-labor` | v33 F26 | Prompt-Labor: Welcher Baustein wirkt? |
| 29 | `grenzen` | v33 F20 | Wahrscheinlich ist nicht wahr |
| 30 |  | v33 F21 | Ohne Wissen klingt Erfundenes plausibel |
| 31 |  | v33 F29 | Was du eintippst, verlässt deinen Rechner |
| 32 |  | v33 F30 | Was 2026 für dich gilt |

### Tag 1 · Block 4 · Mini-Szenarien

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 33 | `anwendungsfall` | v33 F36, angepasst | Mein Anwendungsfall |
| 34 | `check-1` | neu nach v33 F8 | Was bleibt von Tag 1? |

### Tag 2 · Block 1 · Kreative Inhalte

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 35 | `bilder` | neu nach v33 F37 | Bilder, Video, Musik und dein eigener Assistent |
| 36 |  | v33 F32 | Vier S machen aus einer Idee ein Bild |
| 37 |  | v33 F33 | Aus Rauschen wird Schritt für Schritt ein Bild |
| 38 |  | v33 F34 | Genaue Prompts, überraschende Bilder |
| 39 |  | v33 F35 | Alte Muster tauchen im Bild wieder auf |
| 40 | `bilder-gezielt` | neu nach v33 F32 | Vier Angaben steuern, wie dein Bild wirkt |
| 41 |  | neu nach v33 F27 | Immer nur einen Baustein ändern |
| 42 | `video` | neu nach v33 F41 | Ein Clip entsteht aus Text oder aus einem Bild |
| 43 |  | neu nach v33 F30 | Was gratis geht, Stand November 2026 |
| 44 |  | neu nach v33 F8 | Realistische KI-Videos müssen erkennbar sein |
| 45 | `musik-und-stimme` | neu nach v33 F25 | Erst der Songtext, dann die Musik |
| 46 |  | neu nach v33 F30 | Song und Stimme: was gratis geht |
| 47 |  | neu nach v33 F20 | Erst die Bedingungen lesen, dann veröffentlichen |

### Tag 2 · Block 2 · Mein KI-Assistent

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 48 | `gestalten` | v33 F38, angepasst | Vier Disziplinen vom Fragen zum Delegieren |
| 49 |  | v33 F39 | Richte die KI einmal dauerhaft ein |
| 50 |  | v33 F40 | Lange Chats vergessen ihren Anfang |
| 51 | `ki-assistent` | neu nach v33 F41 | Drei Wege, eine KI an deine Arbeit anzupassen |
| 52 |  | neu nach v33 F41 | Assistenten baust du 2026 mit Projekten |
| 53 |  | neu nach v33 F26 | Mein KI-Assistent |
| 54 | `artefakte` | v33 F41, angepasst | Ergebnisse als Dokument, Folien oder Tabelle |
| 55 |  | v33 F42, angepasst | Vom Chat zum fertigen Ergebnis |

### Tag 2 · Block 3 · Tools kombinieren

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 56 | `tools-kombinieren` | neu nach v33 F49 | Eine Werkzeugkette, ein kleines Produkt |
| 57 |  | neu nach v33 F26 | Tools kombinieren: so arbeitet ihr |
| 58 |  | neu nach v33 F25 | Ein Text, aus dem alle Prompts entstehen |

### Tag 2 · Block 4 · Reflexion, Grenzen, Best Prompt

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 59 | `steuern` | v33 F43 | Ein klares Ziel wirkt mehr als viele Regeln |
| 60 | `ergebnisse-bewerten` | neu nach v33 F26 | Ergebnisse bewerten: Fakten und Stil |
| 61 | `best-prompt` | neu nach v33 F8 | Welcher Prompt hat heute am meisten bewirkt? |
| 62 | `check-2` | neu nach v33 F8 | Was bleibt von Tag 2? |

### Tag 3 · Block 1 · Agenten und Automatisierung

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 63 | `delegieren` | neu nach v33 F37 | Vom Auftrag zum eigenen Projekt |
| 64 |  | v33 F45 | Agenten arbeiten allein, freigeben tust du |
| 65 |  | v33 F46 | Webseiten können Agenten austricksen |
| 66 | `notebooklm` | v15 F66, umgeschrieben | Fragen an die eigenen Unterlagen |
| 67 | `mini-app` | neu nach v33 F41 | Aus einer Beschreibung wird eine Web-App |
| 68 |  | neu nach v33 F25 | Der erste Auftrag an den App-Baukasten |
| 69 | `automatisieren` | neu nach v33 F41 | Fester Ablauf oder Agent? |
| 70 |  | neu nach v33 F32 | Auslöser, KI-Schritt, Prüfung, Aktion |

### Tag 3 · Block 2 · Projektphase I

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 71 | `projekt` | neu nach v33 F27 | Dein KI-Projekt auf einer Seite |
| 72 |  | neu nach v33 F20 | Ein Steckbrief für Kursanfragen |
| 73 | `agenten-aufgabe` | neu nach v33 F26 | Agenten-Aufgabe: eine Aufgabe delegieren |

### Tag 3 · Block 3 · Projektphase II und Präsentationen

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 74 | `projektphase` | neu nach v33 F26 | Projektphase: vom Steckbrief zum Prototyp |
| 75 |  | neu nach v33 F8 | Drei Minuten für dein Projekt |

### Tag 3 · Block 4 · Reflexion und Transfer

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 76 | `ki-im-betrieb` | v33 F48 | Mehr als die Hälfte der Betriebe nutzt KI |
| 77 | `transfer` | neu nach v33 F27 | Drei Vorhaben, eine Regel, ein Termin |
| 78 | `check-3` | neu nach v33 F8 | Was bleibt von Tag 3? |
| 79 | `abschluss` | neu nach v33 F8 | Was nimmst du mit, was hat gefehlt? |
| 80 |  | v33 F51, angepasst | Probier es diese Woche an einer echten Aufgabe aus |

---

## Gebaut anders als geplant

- **Muster:** Gruppenfolien nach v33 F26 (Phasenbalken, Rollen, Prüffragen, Padlet), Karten nach F49, Tool-Übersichten nach F30, Prompt-Folien nach F25, Folien mit Lern-App-Screenshot nach F27, Kapitelfolien für Tag 2 und 3 nach F37, Wissenscheck und Feedback nach F8.
- **Gruppenfolien:** Phasen, Rollen, Prüffragen und Padlet-Zeile kommen aus `gruppenarbeit.ts` bzw. `gruppenarbeitErweitert.ts`, damit Folie und Gruppenseite übereinstimmen. Die Überzeile nennt die Summe der Phasen.
- **Wissenscheck:** Je Tag „Was bleibt von Tag n?“ mit Ausblick auf den nächsten Tag statt einer gemeinsamen Vorlage.
- **Agenten-Aufgabe:** eigene Gruppenfolie (73) statt v33 F49 und F50.
- **Transfer und Abschluss:** v33 F51 schließt den Kurs ab (Station `abschluss`), die Feedback-Folie ist neu.
- **Padlet:** v33 F2 mit `t1p.de/ki-pad`, ohne QR-Code.
- **Nicht genutzt aus v33:** F4 (Kursablauf zwei Tage), F7 (Werkstatt), F31 (Bild hochladen), F37 und F49 (nur als Muster), F44 (Steuern-Duell), F50 (Rollen der 2-Tage-Projekte).
- **Animationen:** `diffusion` liegt jetzt auf Folie 37 (Station `bilder`, Tag 2), vorher vorläufig bei den Grundlagen.

- **Projektphase I:** Steckbrief 20 Minuten, Agenten-Aufgabe 70 (so viel ergeben ihre Phasen); der Block bleibt bei 90.
- **Folienbilder:** mit `export --renderer powerpoint` erzeugt (`public/folien/intensiv/`).
- **v15 (30.11.2026):** Folie 14 (Pokal und Koffer) gibt Aufmerksamkeit ein zweites Beispiel, weil „Bank“ im letzten Durchgang nicht gereicht hat; die Notizen enthalten Live-Test und eine Übung ohne Technik. Folie 15 fasst Tokens, Bedeutungsraum, Aufmerksamkeit und nächstes Wort als Schleife zusammen. Folie 51 stellt Prompt, Projekt mit Dateien (RAG) und Fine-Tuning gegenüber. Das Training hat schon Folie 16 (vier Phasen), dafür keine neue Folie. Folie 13 hat einen neuen Screenshot (Prozentzahlen stehen jetzt am Wort, vorher wirkten sie wie Werte des Worts darüber) und als dritten Satz denselben wie die Animation („Flussufer“ statt „Marktplatz“); die Animation „Aufmerksamkeit“ zeigt nach „Bank“ auch Pokal und Koffer (7 Schritte). Im 2-Tage-Satz v33 (F14) steht noch der alte Screenshot.
- **v16 (30.11.2026):** Tag 3 ohne Modul `spezifizieren`. Folie 66 zeigt statt der Agenten-Vorlage eine Vorlage für NotebookLM (Station und Modul `notebooklm`, 20 Minuten, gleicher Platz im Block), Nummerierung und Fußzeilen bleiben. Im 2-Tage-Kurs bleibt `spezifizieren`.

## v11: was nicht übernommen wird

- **Veraltet:** F32–F38 (Prompts mit Websuche, Deep Research in alter Form), F26–F27 (Riffusion), F54–F55 (typeset.io-Screenshots), F64 (AI Act, Stand 2024), F123–F124 (Voice Agents, Q9), F142 (Feedback mit altem Wooclap-Link und Hinweisen zum Google-Konto).
- **Fremdquellen:** F48–F50 (Lehrer-Prompt-Tabellen aus „ChatGPT im Beruf“), F78–F88 (Vorlagen und Bildfolgen aus einem Midjourney-Kurs); Spec §6.
- **Durch neue Folien ersetzt:** F10 (Satz vervollständigen), F24 (Lyrics-Prompt, jetzt Folie 45), F43 (Persona-Prompt), F53 (Fachrecherche, jetzt Folie 20), F63 (Mensch als Kontrolle), F90–F92 (Bild-Prompts, jetzt Folien 40 und 41).
- **Allgemeine KI-Einführung:** F56–F63, F65–F68 (Begriffe, Geschichte, Marktentwicklung, Zukunft). v33 F10–F11 deckt das kürzer ab.
- **Ohne Text:** F3, F22–F23, F28–F29, F39, F51–F52, F69–F75, F93–F122, F125–F127, F130–F140 sind Bild- oder Videofolien. Nur Beispiele übernehmen, deren Tool es noch gibt und deren Rechte geklärt sind.
