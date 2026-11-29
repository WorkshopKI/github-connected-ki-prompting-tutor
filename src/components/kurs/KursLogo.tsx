/**
 * Wortmarke „KI-Kurs“: Source Serif mit dem roten Faden als Unterstrich, der in einem Knoten endet
 * (Motiv des Zeitstrahls auf der Kursübersicht). Der Faden liegt absolut, damit die Breite vom Wort kommt.
 */
export function KursLogo() {
  return (
    <span className="relative inline-block pb-2">
      <span className="block font-serif text-xl font-semibold leading-tight">KI-Kurs</span>
      <svg viewBox="0 0 80 8" className="absolute inset-x-0 bottom-0 h-2 w-full text-brand-ink" aria-hidden="true">
        <path d="M1 5 C 14 1, 26 8, 40 4.5 S 64 1.5, 74 4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <circle cx="76.5" cy="4.5" r="2.25" fill="currentColor" />
      </svg>
    </span>
  );
}
