/* ── Neue Gruppenaufgaben für den 3-Tage-Kurs ──
 * Gehören wie alle Gruppenaufgaben zu keinem bestimmten Kurs; Tag und Zeitpunkt legt der Fahrplan fest.
 *   Tag 2 (S4): ki-assistent, tools-kombinieren (Musikvideo · Podcast · Produktvorstellung), ergebnisse-bewerten
 *   Tag 3 (S5): projektphase
 * Minuten der Phasen = Minuten der Station in intensiv/fahrplan.json. Tool-Stand 29.11.2026:
 * docs/specs/2026-11-29-kurs-intensiv-tools.md.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.6)
 */
import type { Gruppenaufgabe } from "./gruppenarbeit";

const GRUPPEN_TAG2: Gruppenaufgabe[] = [
  {
    id: "ki-assistent",
    titel: "Mein KI-Assistent",
    ziel: "Ihr baut einen Assistenten für eine Aufgabe, die immer wiederkommt, testet ihn mit schwierigen Fällen und haltet fest, wofür er taugt.",
    gruppe: "zu zweit oder zu dritt",
    rollen: [
      "Bau: richtet das Projekt ein und schreibt die Anweisungen",
      "Test: denkt sich drei schwierige Testfälle aus",
      "Protokoll: notiert, was gewirkt hat, und hält die Regeln fest",
    ],
    phasen: [
      { min: 5, text: "Aufgabe wählen, die ihr oft erledigt: Antworten auf Anfragen, Protokolle, Beiträge für Social Media, Lernhilfe für Kinder. Für wen ist der Assistent?" },
      { min: 10, text: "Anweisungen schreiben (Startprompt): Rolle, Zielgruppe, Ablauf, Ausgabe, Grenzen. Eine Beispieldatei ohne echte Namen vorbereiten." },
      { min: 10, text: "In Claude ein Projekt anlegen (Projekte → Neues Projekt), Anweisungen einfügen, Datei hochladen. Alternative: ein ChatGPT-Projekt mit Projektanweisungen." },
      { min: 15, text: "Mit drei Fällen testen: ein normaler, ein unklarer (fragt er nach?) und einer, der nicht zu seiner Aufgabe gehört (lehnt er ab?). Nach jedem Fall die Anweisungen nachschärfen." },
      { min: 10, text: "Drei Regeln für den Einsatz festhalten: wofür ja, wofür nein, was ein Mensch immer prüft." },
    ],
    startPrompt: "Du bist {Rolle} und hilfst {Zielgruppe} bei {Aufgabe}.\nSo gehst du vor:\n1. Wenn Angaben fehlen, frag nach, bevor du loslegst.\n2. {Arbeitsschritt}\n3. {Arbeitsschritt}\nAusgabe: {Format, Länge, Ton}.\nGrenzen: keine Rechts- oder Gesundheitsberatung, keine erfundenen Fakten. Was nicht in den Projektdateien steht, kennzeichnest du als allgemeines Wissen.",
    pruefen: [
      "Fragt der Assistent nach, wenn etwas fehlt?",
      "Bleibt er bei seiner Aufgabe, wenn man ihn ablenkt?",
      "Würdet ihr das Ergebnis ohne Nacharbeit verwenden? Was prüft ihr immer selbst?",
    ],
    varianten: {
      einsteiger: "Ohne Datei, nur mit Anweisungen: die Vorlage ausfüllen und testen.",
      fortgeschritten: "Zusätzlich ein Beispiel für die perfekte Antwort hochladen und vergleichen, ob die Antworten danach näher am Ziel liegen.",
    },
    tools: ["Claude-Projekte", "ChatGPT-Projekte"],
    ersatz: "Ohne Abo: Claude erlaubt gratis bis zu 5 Projekte. Sonst die Anweisungen als ersten Prompt in einen neuen Chat kopieren.",
    padlet: "Aufgabe · Anweisungen · drei Regeln für den Einsatz",
    hinweis: "Custom GPTs werden am 11.12.2026 abgeschaltet, Gemini Gems werden zu Skills. Darum bauen wir mit Projekten. Keine vertraulichen Daten in die Projektdateien.",
  },
  {
    id: "tools-kombinieren",
    titel: "Tools kombinieren: eine Werkzeugkette",
    ziel: "Ihr verbindet Text-, Bild-, Ton- und Video-Tools zu einem kleinen Produkt und merkt, wo die Übergaben zwischen den Tools haken.",
    gruppe: "zu dritt bis viert, eine Aufgabe zur Wahl",
    rollen: [
      "Regie: hält Ziel und Zeit im Blick",
      "Text: schreibt Drehbuch, Songtext oder Skript",
      "Bild und Ton: erzeugt Bilder, Clips, Musik oder Stimme",
      "Rechte: prüft Nutzungsbedingungen und Kennzeichnung",
    ],
    zurWahl: [
      {
        id: "musikvideo",
        titel: "Song und Musikvideo",
        ablauf: [
          "Songtext und Stilbeschreibung mit ChatGPT oder Claude",
          "Song in der Gemini-App (Download als MP3) oder in Suno",
          "Bilder oder kurze Clips zu Strophe und Refrain",
          "Zusammenschneiden oder als Diashow zum Song zeigen",
        ],
        tools: ["Gemini-App Musik (Lyria 3.5)", "Suno", "Google Flow", "ChatGPT Bilder"],
        ersatz: "Ohne Google-Konto: den Suno-Song per Link abspielen und Bilder oder Clips dazu als Diashow zeigen.",
      },
      {
        id: "podcast",
        titel: "Podcast oder Hörbeitrag",
        ablauf: [
          "Thema und zwei bis drei Quellen wählen",
          "Audio-Überblick in NotebookLM oder Skript mit ChatGPT oder Claude",
          "Skript mit ElevenLabs vertonen",
          "Cover-Bild und Beschreibung der Folge",
        ],
        tools: ["NotebookLM", "ElevenLabs", "ChatGPT", "Claude"],
        ersatz: "Ohne Google-Konto: Skript mit Claude schreiben, mit ElevenLabs vertonen oder selbst einsprechen.",
      },
      {
        id: "produktvorstellung",
        titel: "Produktvorstellung",
        ablauf: [
          "Produkt oder Angebot wählen, z. B. Vereinsangebot, Hofladen, eigene Dienstleistung",
          "Kernbotschaft und drei Vorteile mit ChatGPT oder Claude",
          "Produktbild und ein kurzer Clip",
          "Drei Folien oder eine Seite mit Gamma",
        ],
        tools: ["ChatGPT", "Claude", "ChatGPT Bilder", "Google Flow", "Gamma"],
        ersatz: "Ohne Google-Konto: den Clip mit Kling oder Runway erzeugen oder nur mit Bildern und Folien arbeiten.",
      },
    ],
    phasen: [
      { min: 10, text: "Eine Aufgabe wählen, Thema und Publikum festlegen. Die Werkzeugkette auf Papier skizzieren: welches Tool, was wird übergeben?" },
      { min: 15, text: "Text zuerst: Drehbuch, Songtext oder Skript mit ChatGPT oder Claude. Daraus die Prompts für die anderen Tools ableiten lassen (Startprompt)." },
      { min: 35, text: "Bausteine erzeugen: Bilder, Clips, Song oder Stimme. Je Baustein höchstens drei Versuche, dann mit dem besten weiterarbeiten." },
      { min: 15, text: "Zusammensetzen: schneiden, als Diashow abspielen oder in Folien einbauen." },
      { min: 5, text: "Rechte und Kennzeichnung prüfen: Was darf gezeigt oder veröffentlicht werden? Wo steht „KI-erzeugt“?" },
      { min: 10, text: "Ergebnis festhalten und in zwei Minuten vorstellen." },
    ],
    startPrompt: "Wir bauen in einer Stunde {Produkt} zum Thema {Thema} für {Publikum}. Werkzeuge: {Tools}.\nSchreib zuerst {Drehbuch, Songtext oder Skript}.\nLeite daraus für jedes weitere Tool einen fertigen Prompt ab, nummeriert in der Reihenfolge, in der wir sie brauchen. Halte Figuren, Farben und Stil in allen Prompts gleich.",
    pruefen: [
      "Passt das Ergebnis zum Publikum?",
      "An welcher Übergabe zwischen zwei Tools ging am meisten verloren?",
      "Ist alles Künstliche gekennzeichnet, und dürft ihr es so zeigen?",
    ],
    varianten: {
      einsteiger: "Nur zwei Tools: Text und Bild, z. B. ein Plakat mit Slogan oder ein illustriertes Gedicht.",
      fortgeschritten: "Zuerst mit der KI einen Stil-Leitfaden schreiben (Figuren, Farben, Ton) und jeden Baustein danach erzeugen.",
    },
    padlet: "Aufgabe · Werkzeugkette · Ergebnis oder Link · eine Übergabe, die gehakt hat",
    hinweis: "Musikvideo: Suno lädt im Gratistarif nicht herunter. Mit Google-Konto den Song in der Gemini-App erzeugen und als MP3 herunterladen, dann lässt er sich mit den Clips schneiden. Mit Suno Pro geht der Zusammenschnitt ebenfalls. Stand 29.11.2026.",
  },
  {
    id: "ergebnisse-bewerten",
    titel: "Ergebnisse bewerten: Fakten und Stil",
    ziel: "Ihr prüft ein KI-Ergebnis von heute systematisch und leitet daraus Regeln für eure eigene Qualitätskontrolle ab.",
    gruppe: "zu zweit",
    rollen: [
      "Faktenprüfer: prüft Zahlen, Namen, Daten und Quellen",
      "Stilprüfer: prüft Ton, Verständlichkeit und Zielgruppe",
    ],
    phasen: [
      { min: 5, text: "Ein Ergebnis von heute wählen: Antwort des Assistenten, Skript oder Folien aus der Werkzeugkette." },
      { min: 10, text: "Getrennt prüfen: Der Faktenprüfer markiert jede überprüfbare Aussage mit stimmt, falsch oder unklar. Der Stilprüfer markiert Stellen, die nicht zur Zielgruppe passen." },
      { min: 10, text: "Überarbeiten lassen: die Befunde an die KI geben (Startprompt) und die neue Fassung mit der alten vergleichen." },
      { min: 10, text: "Drei bis fünf Regeln für eure Qualitätskontrolle formulieren, z. B. „Jede Zahl braucht eine Quelle“." },
    ],
    startPrompt: "Hier ist ein Text, den du erstellt hast, und unsere Prüfung.\nFaktenprüfung: {Befunde}\nStilprüfung: {Befunde}\nÜberarbeite den Text. Ändere nur, was wir bemängelt haben, und markiere jede Änderung. Wo eine Aussage nicht belegbar ist, streich sie oder kennzeichne sie als Annahme.\n\n{Text}",
    pruefen: [
      "Wie viele Aussagen waren falsch oder unklar?",
      "Hat die KI nur das Bemängelte geändert?",
      "Welche eurer Regeln hätte den größten Fehler verhindert?",
    ],
    varianten: {
      einsteiger: "Ein kurzer Text von einer halben Seite, nur die Faktenprüfung.",
      fortgeschritten: "Zusätzlich eine zweite KI als Gegenprüfer: Sie soll nur Fehler suchen, nicht loben.",
    },
    tools: ["ChatGPT", "Claude"],
    padlet: "Vorher · nachher · eure drei bis fünf Regeln",
  },
];

const GRUPPEN_TAG3: Gruppenaufgabe[] = [
  {
    id: "projektphase",
    titel: "Projektphase und Vorstellung",
    ziel: "Ihr macht aus eurem Projekt-Steckbrief einen ersten Prototyp und stellt das Projekt in drei Minuten vor.",
    gruppe: "allein oder zu zweit am selben Projekt",
    rollen: [
      "Umsetzung: baut Prompt, Assistent, Mini-App oder Agenten-Auftrag",
      "Prüfung: testet mit drei Fällen und notiert Schwächen",
      "Vorstellung: bereitet die drei Minuten vor",
    ],
    phasen: [
      { min: 10, text: "Steckbrief vom Vormittag ansehen: Was ist der kleinste Teil, der heute schon funktionieren kann?" },
      { min: 35, text: "Prototyp bauen: ein wiederverwendbarer Prompt, ein Assistent als Projekt, eine Mini-App oder ein Agenten-Auftrag, je nach Steckbrief." },
      { min: 10, text: "Mit drei echten, aber anonymisierten Fällen testen. Im Steckbrief Prüfung, Risiken und nächste Schritte nachtragen." },
      { min: 10, text: "Vorstellung vorbereiten: Problem, Lösung, kurze Vorführung, was noch fehlt. Höchstens drei Minuten." },
      { min: 25, text: "Vorstellungsrunde: je drei Minuten, danach eine Frage und ein Tipp aus der Runde." },
    ],
    startPrompt: "Hier ist mein Projekt-Steckbrief:\n{Steckbrief}\n\nHilf mir, in 30 Minuten einen ersten Prototyp zu bauen. Schlag den kleinsten sinnvollen Teil vor, der heute funktionieren kann, und gib mir dafür einen fertigen Prompt oder Auftrag. Stell zuerst Rückfragen, falls etwas fehlt.",
    pruefen: [
      "Löst der Prototyp einen echten Teil des Problems?",
      "Wo prüft ein Mensch, bevor das Ergebnis wirkt?",
      "Was ist der nächste Schritt nach dem Kurs, und wer macht ihn?",
    ],
    varianten: {
      einsteiger: "Der Prototyp ist ein guter, wiederverwendbarer Prompt mit Platzhaltern.",
      fortgeschritten: "Der Prototyp ist eine Mini-App oder ein Agenten-Auftrag mit Abnahmekriterien aus dem Steckbrief.",
    },
    tools: ["ChatGPT", "Claude", "Claude-Projekte", "Lovable", "ChatGPT Work"],
    padlet: "Projektname · Problem in einem Satz · Prototyp oder Link · nächster Schritt",
    hinweis: "Keine echten Kunden- oder Personendaten im Prototyp. Was nach außen geht, prüft vorher ein Mensch.",
  },
];

export const GRUPPENAUFGABEN_ERWEITERT: Gruppenaufgabe[] = [...GRUPPEN_TAG2, ...GRUPPEN_TAG3];
