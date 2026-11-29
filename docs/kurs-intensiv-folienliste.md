# Folienliste: 3-Tage-Kurs „Generative KI in Beruf und Alltag“

Stand 29.11.2026. Der Foliensatz ist gebaut: **`KI Kurs 3 Tage Intensiv-v13.pptx`** im Materialordner `3 Tage KI Intensiv Kurs` (Spec `docs/specs/2026-11-29-kurs-intensiv.md`, §3.4, Q6 und Q12).

- 77 Folien: 44 aus v33, 11 davon angepasst, und 33 neue Folien im Stil von v33, jeweils nach einer v33-Folie als Muster.
- Die Folienbereiche je Station stehen als `"folien": [von, bis]` in `src/data/kurs/intensiv/fahrplan.json`, die Animationen als Foliennummern unter `animationen`.
- Der schrittweise Aufbau steht in `scripts/folien/aufbau-intensiv.json` (67 Folien, 205 Klicks). Die Schritte stammen aus `aufbau.json`, von der Quell- bzw. Musterfolie in v33.
- **v33** = `Kurs-ChatGPT-Einführung-und-Fortgeschrittene-Nov2026-v33.pptx` (2-Tage-Kurs). Aus v11 (`KI Kurs 3 Tage Intensiv-v11.pptx`) ist keine Folie übernommen.
- Keine QR-Codes, keine Kurzlinks, kein Live-Code (Q13). Adresse der Lern-App: `prompting-studio.kilab.org/intensiv`.

**Neu bauen und exportieren** (im Repo-Ordner, der Satz `v13` ist schon gebaut):

```
python scripts/folien/folien.py bauen  --kurs intensiv --ein <Satz ohne Aufbau>.pptx --aus "KI Kurs 3 Tage Intensiv-v13.pptx"
python scripts/folien/folien.py export --kurs intensiv --pptx "KI Kurs 3 Tage Intensiv-v13.pptx"
```

`bauen` setzt Fußzeile, Schrittleiste, Abschnitte je Block und den Aufbau. Kleine Korrekturen gehen direkt in v13. `export` braucht LibreOffice und Poppler (`pdftoppm`).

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
| 14 |  | v33 F15 | Freundlich heißt nicht richtig |
| 15 |  | v33 F16, angepasst | Nie zweimal dieselbe Antwort |
| 16 |  | v33 F19 | Nachdenken macht Rechnen sicherer |

### Tag 1 · Block 2 · Text-KI im Vergleich

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 17 | `recherche` | v33 F27 | Deep Research spart Zeit, prüfen musst du selbst |
| 18 |  | neu nach v33 F8 | Der Forschungsstand in fünf Minuten |
| 19 | `tool-vergleich` | v33 F17 | Alle können viel, die Stärken unterscheiden sich |
| 20 |  | v33 F18 | Merk dir drei Klassen statt vieler Namen |
| 21 |  | v33 F28 | Tool-Vergleich: Drei Assistenten, eine Frage |

### Tag 1 · Block 3 · Prompting Basics

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 22 | `acta` | v33 F22 | Präzise fragen mit der ACTA-Methode |
| 23 |  | v33 F23 | ACTA macht aus einer Frage einen Auftrag |
| 24 |  | v33 F24 | Aus einer Bitte wird ein Auftrag |
| 25 |  | v33 F25 | Ein ACTA-Prompt für deinen Alltag |
| 26 | `prompt-labor` | v33 F26 | Prompt-Labor: Welcher Baustein wirkt? |
| 27 | `grenzen` | v33 F20 | Wahrscheinlich ist nicht wahr |
| 28 |  | v33 F21 | Ohne Wissen klingt Erfundenes plausibel |
| 29 |  | v33 F29 | Was du eintippst, verlässt deinen Rechner |
| 30 |  | v33 F30 | Was 2026 für dich gilt |

### Tag 1 · Block 4 · Mini-Szenarien

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 31 | `anwendungsfall` | v33 F36, angepasst | Mein Anwendungsfall |
| 32 | `check-1` | neu nach v33 F8 | Was bleibt von Tag 1? |

### Tag 2 · Block 1 · Kreative Inhalte

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 33 | `bilder` | neu nach v33 F37 | Bilder, Video, Musik und dein eigener Assistent |
| 34 |  | v33 F32 | Vier S machen aus einer Idee ein Bild |
| 35 |  | v33 F33 | Aus Rauschen wird Schritt für Schritt ein Bild |
| 36 |  | v33 F34 | Genaue Prompts, überraschende Bilder |
| 37 |  | v33 F35 | Alte Muster tauchen im Bild wieder auf |
| 38 | `bilder-gezielt` | neu nach v33 F32 | Vier Angaben steuern, wie dein Bild wirkt |
| 39 |  | neu nach v33 F27 | Immer nur einen Baustein ändern |
| 40 | `video` | neu nach v33 F41 | Ein Clip entsteht aus Text oder aus einem Bild |
| 41 |  | neu nach v33 F30 | Was gratis geht, Stand November 2026 |
| 42 |  | neu nach v33 F8 | Realistische KI-Videos müssen erkennbar sein |
| 43 | `musik-und-stimme` | neu nach v33 F25 | Erst der Songtext, dann die Musik |
| 44 |  | neu nach v33 F30 | Song und Stimme: was gratis geht |
| 45 |  | neu nach v33 F20 | Erst die Bedingungen lesen, dann veröffentlichen |

### Tag 2 · Block 2 · Mein KI-Assistent

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 46 | `gestalten` | v33 F38, angepasst | Vier Disziplinen vom Fragen zum Delegieren |
| 47 |  | v33 F39 | Richte die KI einmal dauerhaft ein |
| 48 |  | v33 F40 | Lange Chats vergessen ihren Anfang |
| 49 | `ki-assistent` | neu nach v33 F41 | Assistenten baust du 2026 mit Projekten |
| 50 |  | neu nach v33 F26 | Mein KI-Assistent |
| 51 | `artefakte` | v33 F41, angepasst | Ergebnisse als Dokument, Folien oder Tabelle |
| 52 |  | v33 F42, angepasst | Vom Chat zum fertigen Ergebnis |

### Tag 2 · Block 3 · Tools kombinieren

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 53 | `tools-kombinieren` | neu nach v33 F49 | Eine Werkzeugkette, ein kleines Produkt |
| 54 |  | neu nach v33 F26 | Tools kombinieren: so arbeitet ihr |
| 55 |  | neu nach v33 F25 | Ein Text, aus dem alle Prompts entstehen |

### Tag 2 · Block 4 · Reflexion, Grenzen, Best Prompt

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 56 | `steuern` | v33 F43 | Ein klares Ziel wirkt mehr als viele Regeln |
| 57 | `ergebnisse-bewerten` | neu nach v33 F26 | Ergebnisse bewerten: Fakten und Stil |
| 58 | `best-prompt` | neu nach v33 F8 | Welcher Prompt hat heute am meisten bewirkt? |
| 59 | `check-2` | neu nach v33 F8 | Was bleibt von Tag 2? |

### Tag 3 · Block 1 · Agenten und Automatisierung

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 60 | `delegieren` | neu nach v33 F37 | Vom Auftrag zum eigenen Projekt |
| 61 |  | v33 F45 | Agenten arbeiten allein, freigeben tust du |
| 62 |  | v33 F46 | Webseiten können Agenten austricksen |
| 63 | `spezifizieren` | v33 F47 | Ein Auftrag, den ein Agent allein erledigen kann |
| 64 | `mini-app` | neu nach v33 F41 | Aus einer Beschreibung wird eine Web-App |
| 65 |  | neu nach v33 F25 | Der erste Auftrag an den App-Baukasten |
| 66 | `automatisieren` | neu nach v33 F41 | Fester Ablauf oder Agent? |
| 67 |  | neu nach v33 F32 | Auslöser, KI-Schritt, Prüfung, Aktion |

### Tag 3 · Block 2 · Projektphase I

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 68 | `projekt` | neu nach v33 F27 | Dein KI-Projekt auf einer Seite |
| 69 |  | neu nach v33 F20 | Ein Steckbrief für Kursanfragen |
| 70 | `agenten-aufgabe` | neu nach v33 F26 | Agenten-Aufgabe: eine Aufgabe delegieren |

### Tag 3 · Block 3 · Projektphase II und Präsentationen

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 71 | `projektphase` | neu nach v33 F26 | Projektphase: vom Steckbrief zum Prototyp |
| 72 |  | neu nach v33 F8 | Drei Minuten für dein Projekt |

### Tag 3 · Block 4 · Reflexion und Transfer

| Folie | Station | Quelle | Titel |
|---|---|---|---|
| 73 | `ki-im-betrieb` | v33 F48 | Mehr als die Hälfte der Betriebe nutzt KI |
| 74 | `transfer` | neu nach v33 F27 | Drei Vorhaben, eine Regel, ein Termin |
| 75 | `check-3` | neu nach v33 F8 | Was bleibt von Tag 3? |
| 76 | `abschluss` | neu nach v33 F8 | Was nimmst du mit, was hat gefehlt? |
| 77 |  | v33 F51, angepasst | Probier es diese Woche an einer echten Aufgabe aus |

---

## Gebaut anders als geplant

- **Muster:** Gruppenfolien nach v33 F26 (Phasenbalken, Rollen, Prüffragen, Padlet), Karten nach F49, Tool-Übersichten nach F30, Prompt-Folien nach F25, Folien mit Lern-App-Screenshot nach F27, Kapitelfolien für Tag 2 und 3 nach F37, Wissenscheck und Feedback nach F8.
- **Gruppenfolien:** Phasen, Rollen, Prüffragen und Padlet-Zeile kommen aus `gruppenarbeit.ts` bzw. `gruppenarbeitErweitert.ts`, damit Folie und Gruppenseite übereinstimmen. Die Überzeile nennt die Summe der Phasen.
- **Wissenscheck:** Je Tag „Was bleibt von Tag n?“ mit Ausblick auf den nächsten Tag statt einer gemeinsamen Vorlage.
- **Agenten-Aufgabe:** eigene Gruppenfolie (70) statt v33 F49 und F50.
- **Transfer und Abschluss:** v33 F51 schließt den Kurs ab (Station `abschluss`), die Feedback-Folie ist neu.
- **Padlet:** v33 F2 mit `t1p.de/ki-pad`, ohne QR-Code.
- **Nicht genutzt aus v33:** F4 (Kursablauf zwei Tage), F7 (Werkstatt), F31 (Bild hochladen), F37 und F49 (nur als Muster), F44 (Steuern-Duell), F50 (Rollen der 2-Tage-Projekte).
- **Animationen:** `diffusion` liegt jetzt auf Folie 35 (Station `bilder`, Tag 2), vorher vorläufig bei den Grundlagen.

## Noch offen

- **Agenten-Aufgabe 70 statt 60 Minuten:** Die Phasen in `gruppenarbeit.ts` ergeben 70 Minuten, die Station im 3-Tage-Fahrplan hat 60. Folie 70 zeigt wie die Gruppenseite 70.
- **Folienbilder:** `public/folien/intensiv/` und `intensiv/folien.json` entstehen erst mit `export` (Kriterium 16).

## v11: was nicht übernommen wird

- **Veraltet:** F32–F38 (Prompts mit Websuche, Deep Research in alter Form), F26–F27 (Riffusion), F54–F55 (typeset.io-Screenshots), F64 (AI Act, Stand 2024), F123–F124 (Voice Agents, Q9), F142 (Feedback mit altem Wooclap-Link und Hinweisen zum Google-Konto).
- **Fremdquellen:** F48–F50 (Lehrer-Prompt-Tabellen aus „ChatGPT im Beruf“), F78–F88 (Vorlagen und Bildfolgen aus einem Midjourney-Kurs); Spec §6.
- **Durch neue Folien ersetzt:** F10 (Satz vervollständigen), F24 (Lyrics-Prompt, jetzt Folie 43), F43 (Persona-Prompt), F53 (Fachrecherche, jetzt Folie 18), F63 (Mensch als Kontrolle), F90–F92 (Bild-Prompts, jetzt Folien 38 und 39).
- **Allgemeine KI-Einführung:** F56–F63, F65–F68 (Begriffe, Geschichte, Marktentwicklung, Zukunft). v33 F10–F11 deckt das kürzer ab.
- **Ohne Text:** F3, F22–F23, F28–F29, F39, F51–F52, F69–F75, F93–F122, F125–F127, F130–F140 sind Bild- oder Videofolien. Nur Beispiele übernehmen, deren Tool es noch gibt und deren Rechte geklärt sind.
