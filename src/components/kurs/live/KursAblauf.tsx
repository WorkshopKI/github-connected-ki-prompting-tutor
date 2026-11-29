import { cn } from "@/lib/utils";
import { OptionalBadge } from "@/components/kurs/OptionalBadge";
import { TYP_LABEL, folienLabel, type Station } from "@/data/kurs/fahrplan";
import { useKurs } from "@/contexts/KursContext";

interface KursAblaufProps {
  /** Station, die gerade angesehen wird. */
  aktiv?: string;
  onWahl: (s: Station) => void;
}

/** Ablauf aller Kurstage: Blöcke mit ihren Stationen und Folien. */
export function KursAblauf({ aktiv, onWahl }: KursAblaufProps) {
  const { fp } = useKurs();
  return (
    <div className={cn("grid gap-6 md:grid-cols-2", fp.tage.length > 2 && "lg:grid-cols-3")}>
      {fp.tage.map((tag) => (
        <section key={tag} aria-labelledby={`ablauf-t${tag}`}>
          <h2 id={`ablauf-t${tag}`} className="mb-2 text-lg font-semibold">
            Tag {tag}
          </h2>
          <ol className="grid gap-3">
            {fp.bloecke.filter((b) => b.tag === tag).map((b) => (
              <li key={b.id} className="rounded-lg border border-border bg-card p-3">
                <div className="mb-1 text-sm font-semibold">
                  <span className="text-ink-subtle">Block {b.nr} · </span>
                  {b.titel}
                </div>
                <ul className="grid gap-0.5">
                  {fp.stationen.filter((s) => s.block === b.id).map((s) => (
                    <li key={s.id}>
                      <button
                        onClick={() => onWahl(s)}
                        aria-current={s.id === aktiv ? "step" : undefined}
                        className={cn(
                          "flex w-full items-baseline gap-2 rounded-md px-2 py-1 text-left text-sm hover:bg-accent",
                          s.id === aktiv && "bg-brand-soft text-brand-soft-ink",
                        )}
                      >
                        <span className="min-w-0 flex-1">
                          {s.titel}
                          {s.optional && <OptionalBadge className="ml-2 align-middle" />}
                        </span>
                        <span className="shrink-0 text-xs text-ink-subtle">
                          {[TYP_LABEL[s.typ], folienLabel(s).replace("Folien", "Folie")].filter(Boolean).join(" · ")}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
