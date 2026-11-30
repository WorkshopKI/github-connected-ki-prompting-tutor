/* ── Wissenscheck des 3-Tage-Kurses ──
 * Tag 1 übernimmt die Fragen des 2-Tage-Kurses. Tag 2 (Bild, Video, Musik, Assistent, Bewerten) und
 * Tag 3 (Agenten, NotebookLM, Mini-App, Projekt, Transfer) bekommen je mindestens sechs eigene Fragen (S4, S5);
 * passende Fragen aus Tag 2 des 2-Tage-Kurses (Steuern, Agenten) werden übernommen, nicht kopiert.
 * Ergebnis bleibt nur im Browser, je Kurs getrennt (`kursSchluessel(LS_KEYS.KURS_CHECK)`).
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.2, §3.6)
 */
import { WISSENSCHECK, type CheckFrage } from "../wissenscheck";

/** Fragen aus Tag 2 des 2-Tage-Kurses, nach ihrem Inhalt benannt (Reihenfolge dort). */
const [, STEUERN, AGENT_FREIGABE, PROMPT_INJECTION] = WISSENSCHECK[2];

const TAG2: CheckFrage[] = [
  {
    frage: "Ein Bild soll ruhig und geheimnisvoll wirken. Welche Angaben helfen am meisten?",
    antworten: ["Wörter wie „sehr schön“ und „hochwertig“", "Licht und Farben, z. B. „Nebel in der Dämmerung, gedeckte Blautöne“", "Möglichst viele Details zum Hintergrund"],
    richtig: 1,
    erklaerung: "Licht und Farbe tragen die Stimmung. Wertende Wörter wie „schön“ geben dem Modell kaum eine Richtung.",
  },
  {
    frage: "Du hast ChatGPT und Claude im Abo, aber kein Google-Konto. Wie kommst du zu einem Video-Clip?",
    antworten: ["ChatGPT erzeugt das Video direkt mit Sora.", "Den Prompt mit ChatGPT oder Claude schreiben, den Clip mit Kling oder Runway erzeugen.", "Claude erzeugt Videos als Artefakt."],
    richtig: 1,
    erklaerung: "Sora ist eingestellt, und Claude erzeugt keine Videos. Mit Google-Konto (ab 18) ginge auch Google Flow.",
  },
  {
    frage: "Ein realistisches KI-Video zeigt eine erfundene Person auf dem Marktplatz deiner Stadt. Was gilt?",
    antworten: ["Es muss als KI-erzeugt erkennbar sein.", "Kennzeichnen muss man nur Werbung.", "Weil die Person erfunden ist, ist nichts zu beachten."],
    richtig: 0,
    erklaerung: "Realistische KI-Bilder und -Videos von Menschen, Orten oder Ereignissen müssen nach Art. 50 der KI-Verordnung als künstlich erkennbar sein.",
  },
  {
    frage: "Was gilt für einen Song aus dem Gratistarif von Suno?",
    antworten: ["Du darfst ihn herunterladen und kommerziell nutzen.", "Kein Download, keine kommerzielle Nutzung; abspielen geht über den Link.", "Er gehört automatisch der GEMA."],
    richtig: 1,
    erklaerung: "Seit 03.09.2026 lädt Suno im Gratistarif nicht herunter. Mit Google-Konto bietet die Gemini-App einen Download als MP3.",
  },
  {
    frage: "Was gehört in die Anweisungen eines eigenen KI-Assistenten (Projekt)?",
    antworten: ["Rolle, Zielgruppe, Ablauf, Ausgabe und Grenzen", "Möglichst viele echte Kundendaten, damit er gut antwortet", "Ein Satz genügt: „Sei hilfreich.“"],
    richtig: 0,
    erklaerung: "Klare Anweisungen machen jeden Chat im Projekt kurz. Vertrauliche Daten gehören nicht hinein.",
  },
  {
    frage: "Wie prüfst du ein KI-Ergebnis am wirksamsten?",
    antworten: ["Fakten und Stil getrennt prüfen und jede Zahl mit einer Quelle abgleichen", "Die KI fragen, ob alles stimmt", "Auf einen sicheren Ton achten"],
    richtig: 0,
    erklaerung: "Getrennte Rollen sehen mehr. Eine KI, die ihren eigenen Text bestätigt, ersetzt keine Prüfung.",
  },
  STEUERN,
];

const TAG3: CheckFrage[] = [
  {
    frage: "Was unterscheidet einen Workflow von einem Agenten?",
    antworten: ["Der Workflow folgt festen Schritten, der Agent wählt seine Schritte selbst.", "Ein Workflow nutzt nie KI.", "Ein Agent braucht keinen Auftrag."],
    richtig: 0,
    erklaerung: "Workflows sind vorhersehbar und gut prüfbar. Agenten sind flexibel, brauchen aber klare Grenzen und Freigaben.",
  },
  {
    frage: "NotebookLM hat dir aus deinen Unterlagen eine Antwort mit Belegnummern gegeben. Was gilt?",
    antworten: ["Mit Belegen ist die Antwort sicher richtig.", "Wichtige Aussagen prüfst du, indem du den Beleg anklickst und die Stelle liest.", "Belege braucht man nur bei der Websuche."],
    richtig: 1,
    erklaerung: "NotebookLM stützt sich auf deine Quellen, kann sie aber verkürzen oder falsch zusammenfassen. Der Beleg führt dich direkt zur Stelle.",
  },
  {
    frage: "In Lovable hast du nur wenige Credits am Tag. Wie gehst du vor?",
    antworten: ["Viele kleine Änderungen nacheinander schicken", "Den Auftrag vorher mit ChatGPT oder Claude schärfen und Änderungen gebündelt schicken", "Ohne Beschreibung anfangen und schauen, was kommt"],
    richtig: 1,
    erklaerung: "Ein vollständiger erster Auftrag und gebündelte Änderungen sparen Credits und führen schneller zum Ziel.",
  },
  {
    frage: "Deine Mini-App soll Anmeldungen für den Verein sammeln. Was gilt für den ersten Test?",
    antworten: ["Echte Namen und Telefonnummern verwenden, damit es realistisch ist", "Nur Beispieldaten; echte Personendaten erst, wenn Datenschutz und Verantwortung geklärt sind", "Einen Login mit dem eigenen Passwort einbauen"],
    richtig: 1,
    erklaerung: "Prototypen laufen mit Beispieldaten. Wer echte Daten sammelt, braucht Datenschutzhinweise, einen geklärten Speicherort und eine verantwortliche Person.",
  },
  {
    frage: "Was gehört in einen Projekt-Steckbrief unbedingt hinein?",
    antworten: ["Nur das Tool, das man nutzen will", "Problem, Ziel, Ablauf, Prüfung durch Menschen und Risiken", "Eine Liste aller KI-Tools am Markt"],
    richtig: 1,
    erklaerung: "Der Steckbrief zeigt, wo Daten fließen und wo ein Mensch prüft. Das Tool folgt aus dem Problem, nicht umgekehrt.",
  },
  {
    frage: "Welches Vorhaben für die nächsten 30 Tage trägt am weitesten?",
    antworten: ["„Mehr mit KI machen“", "„Die Protokolle der Teamrunde jede Woche mit meinem ACTA-Prompt vorbereiten“", "„Alle Tools aus dem Tool-Atlas ausprobieren“"],
    richtig: 1,
    erklaerung: "Konkret und wiederkehrend: So wird aus dem Kurs eine Gewohnheit.",
  },
  AGENT_FREIGABE,
  PROMPT_INJECTION,
];

export const WISSENSCHECK_INTENSIV: Record<1 | 2 | 3, CheckFrage[]> = {
  1: WISSENSCHECK[1],
  2: TAG2,
  3: TAG3,
};
