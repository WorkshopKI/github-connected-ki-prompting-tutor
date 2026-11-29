import { ExternalLink } from "lucide-react";
import { KONTO_LABEL, type AtlasTool } from "@/data/kurs/tools";
import { BADGE_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const host = (url: string) => new URL(url).host.replace(/^www\./, "");

function Zeile({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <>
      <dt className="text-muted-foreground">{titel}</dt>
      <dd>{children}</dd>
    </>
  );
}

/**
 * Eine Karte im Tool-Atlas: wofür, Gratis-Umfang, Abo, Konto, Rechte, Sitz und Link.
 * `tage` sind die Kurstage des offenen Kurses, an denen das Tool vorkommt.
 */
export function ToolKarte({ t, tage }: { t: AtlasTool; tage?: number[] }) {
  return (
    <article className="flex flex-col rounded-lg border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold leading-snug">{t.name}</h3>
        {tage && tage.length > 0 && (
          <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold", BADGE_COLORS.low)}>
            Im Kurs: Tag {tage.join(" und ")}
          </span>
        )}
      </div>
      <p className="text-xs text-muted-foreground">
        {t.anbieter} · Sitz: {t.sitz}
      </p>
      <p className="mt-2 text-sm">{t.wofuer}</p>
      <dl className="mt-3 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-2 gap-y-1 text-sm">
        <Zeile titel="Gratis">{t.gratis}</Zeile>
        {t.abo && <Zeile titel="Abo">{t.abo}</Zeile>}
        <Zeile titel="Konto">
          {KONTO_LABEL[t.konto]}
          {t.ab18 && ", ab 18"}
        </Zeile>
        {t.rechte && <Zeile titel="Rechte">{t.rechte}</Zeile>}
      </dl>
      {t.hinweis && <p className={cn("mt-3 rounded-md px-3 py-2 text-xs", BADGE_COLORS.medium)}>{t.hinweis}</p>}
      <a
        href={t.url}
        target="_blank"
        rel="noreferrer"
        className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-brand-ink hover:underline"
      >
        {host(t.url)} <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
      </a>
    </article>
  );
}
