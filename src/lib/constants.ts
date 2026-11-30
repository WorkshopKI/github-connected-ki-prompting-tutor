/* ── Zentralisierte Konstanten ──
 * Alle Magic Strings an einem Ort, damit Coding-Agenten
 * konsistent arbeiten können.
 */

/* ── Route-Pfade ── */
export const ROUTES = {
  HOME: "/",
  LIBRARY: "/library",
  PLAYGROUND: "/playground",
  ONBOARDING: "/onboarding",
  SETTINGS: "/settings",
  LOGIN: "/login",
  ADMIN_PARTICIPANTS: "/admin/teilnehmer",
  ADMIN_FEEDBACK: "/admin/feedback",
  KURS: "/kurs",
  KURS_FOLIEN: "/kurs/folien",
  KURS_PRAESENTATION: "/kurs/praesentation",
  KURS_LEITSTAND: "/kurs/leitstand",
  KURS_VORLAGEN: "/kurs/vorlagen",
  KURS_GRUPPEN: "/kurs/gruppen",
} as const;

/* ── Kurs-Adressen (auf Folien, Spickzettel und im Padlet gleich halten) ── */
export const KURS_PADLET = "t1p.de/chat-kurs";
/** Padlet des 3-Tage-Kurses (Folie 2 im Foliensatz Intensiv). */
export const KURS_PADLET_INTENSIV = "t1p.de/ki-pad";
export const KURS_APP = "prompting-studio.kilab.org/kurs";

/* ── localStorage Keys ── */
export const LS_KEYS = {
  ORG_SCOPE: "org_scope",
  THINKING_ENABLED: "thinking_enabled",
  CUSTOM_MODELS: "custom_openrouter_models",
  AI_ROUTING: "ai_routing_config",
  MY_SKILLS: "my_skills",
  PROMPT_RATINGS: "prompt_ratings",
  CONVERSATIONS: "playground_conversations",
  ACTIVE_CONVERSATION: "playground_active_id",
  DAILY_CHALLENGE: "daily_challenge_history",
  NUDGE_DISMISSED: "iteration_nudge_dismissed",
  GUEST_BANNER_DISMISSED: "guest_banner_dismissed",
  PLATFORM_SETTINGS: "platform_settings",
  COMPLIANCE_SETTINGS: "compliance_settings",
  PROGRESS: "user_progress_v2",
  LEGACY_HISTORY: "playground_history",
  APP_MODE: "app_mode",
  STANDALONE_PROFILE: "standalone_profile",
  STANDALONE_EXERCISES: "standalone_exercises",
  STANDALONE_LESSONS: "standalone_lessons",
  STANDALONE_QUIZZES: "standalone_quizzes",
  STANDALONE_CHALLENGES: "standalone_challenges",
  STANDALONE_API_KEY: "standalone_api_key",
  STANDALONE_ENDPOINT: "standalone_endpoint",
  PLAYGROUND_MODE: "playground_mode",
  TOUR_COMPLETED: "tour_completed",
  KI_CONTEXT: "ps-ki-context",
  CONSTRAINTS: "ps-constraints",
  REJECTION_NUDGE_COOLDOWN: "ps-rejection-nudge-cooldown",
  LERNPFAD_PROGRESS: "ps-lernpfad-progress",
  COMPARISON_HISTORY: "ps-comparison-history",
  KURS_UEBUNGEN: "kurs-uebungen-erledigt",
  KURS_CHECK: "kurs-wissenscheck",
  KURS_LIVE: "kurs-live",
  KURS_POSITION: "kurs-position",
  /** Ausgeblendete Kurstage (number[]), je Kurs, gilt auf allen Seiten mit Tagesabschnitten. */
  KURS_TAGE_ZU: "kurs-tage-zu",
  KURS_KONTO: "kurs-konto-checkliste",
  KURS_PROJEKT: "kurs-projekt",
  KURS_TRANSFER: "kurs-transfer",
  EDITION: "app-edition",
  KURS_LEITSTAND: "kurs-leitstand",
  FEEDBACK_ITEMS: "ps-feedback",
  FEEDBACK_CONFIG: "ps-feedback-config",
} as const;

/* ── Semantische Badge-Farben (3-Stufen) ──
 * Verwende diese Konstanten für Risiko/Priorität/Severity-Badges.
 * Confidentiality-Badges nutzen eigene Styles in ConfidentialityBadge.tsx.
 * NICHT die Tailwind-Strings manuell kopieren!
 */
export const BADGE_COLORS = {
  /** Marken-Akzent für aktive Zustände */
  low: "bg-brand-soft text-brand-soft-ink",
  /** Hinweis / mittleres Risiko */
  medium: "bg-warning-soft text-warning",
  /** Hohe Priorität / Fehler — NICHT für Confidentiality */
  high: "bg-danger-soft text-danger",
  /** Erfolg / abgeschlossen */
  success: "bg-success-soft text-success",
  /** Neutral (Einordnung, z. B. Prompt-Level) */
  neutral: "bg-muted text-muted-foreground",
} as const;

/** Mapping für deutsche Prioritäts-Labels → Badge-Farben */
export const PRIORITY_COLORS: Record<string, string> = {
  niedrig: BADGE_COLORS.neutral,
  mittel: BADGE_COLORS.medium,
  hoch: BADGE_COLORS.high,
};

/** Mapping für deutsche Risiko-Labels → Badge-Farben */
export const RISK_COLORS: Record<string, string> = {
  niedrig: BADGE_COLORS.low,
  mittel: BADGE_COLORS.medium,
  hoch: BADGE_COLORS.high,
  kritisch: BADGE_COLORS.high,
};

/** Mapping für Severity-Labels → Badge-Farben */
export const SEVERITY_COLORS: Record<string, string> = {
  kritisch: BADGE_COLORS.high,
  mittel: BADGE_COLORS.medium,
  hinweis: BADGE_COLORS.neutral,
};

/* ── Badge-Farben für Prompt-Level ── */
// Level ist eine Einordnung, kein Risiko — daher durchgehend neutral (Design-System: Badge).
export const LEVEL_BADGE_COLORS: Record<string, string> = {
  alltag: BADGE_COLORS.neutral,
  beruf: BADGE_COLORS.neutral,
  websuche: BADGE_COLORS.neutral,
  research: BADGE_COLORS.neutral,
  blueprint: BADGE_COLORS.neutral,
  organisation: BADGE_COLORS.neutral,
};

/* ── Alert/Warning-Card Farben ──
 * Für Alert-Boxen und Warnhinweis-Karten mit border + bg + text + dark:-Varianten.
 * NICHT die Tailwind-Strings manuell kopieren!
 */
export const ALERT_COLORS = {
  /** 🟡 Warnung — amber */
  warning: "border-warning/30 bg-warning-soft text-warning",
  /** 🔴 Gefahr */
  danger: "border-danger/30 bg-danger-soft text-danger",
  /** Information / Tipp */
  info: "border-info/30 bg-info-soft text-info",
  /** Erfolg */
  success: "border-success/30 bg-success-soft text-success",
} as const;

/* ── Feedback-Kategorie-Farben ── */
export const FEEDBACK_CATEGORY_COLORS: Record<string, string> = {
  praise: BADGE_COLORS.low,
  problem: BADGE_COLORS.high,
  idea: BADGE_COLORS.neutral,
  question: BADGE_COLORS.medium,
};

/* ── Feedback-Status-Farben ── */
export const FEEDBACK_STATUS_COLORS: Record<string, string> = {
  neu: BADGE_COLORS.medium,
  in_bearbeitung: BADGE_COLORS.low,
  umgesetzt: BADGE_COLORS.low,
  abgelehnt: BADGE_COLORS.high,
  archiviert: BADGE_COLORS.neutral,
};

/* ── Default-Modelle ── */
export const DEFAULT_MODEL = "openai/gpt-6-luna";
export const SECONDARY_MODEL = "anthropic/claude-haiku-5.5";
