import Image from "next/image";
import Link from "next/link";
import { Squiggle } from "@/components/Squiggle";
import { TrackedLink } from "@/components/TrackedLink";
import { cn } from "@/lib/utils";

/* Briques partagées des études de cas. Couleurs uniquement via les tokens du thème
   (bg, surface, text, muted, accent, structure, border) pour marcher en clair et en sombre. */

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-xs uppercase tracking-[0.08em] text-ink", className)}>
      / {children}
    </p>
  );
}

export function SectionTitle({ eyebrow, title, id, className }: { eyebrow: string; title: string; id?: string; className?: string }) {
  return (
    <div className={className}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

export function Numeral({ n, className }: { n: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "font-bold leading-[0.75] tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_var(--structure)]",
        className
      )}
    >
      {n}
    </span>
  );
}

export function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-accent/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-ink",
        className
      )}
    >
      {children}
    </span>
  );
}

export function BackLink() {
  return (
    <Link href="/etudes-de-cas" className="font-mono text-xs text-muted hover:text-text">
      ← toutes les études de cas
    </Link>
  );
}

export function CaseHero({
  num,
  badges,
  kicker,
  title,
  lede,
  aside
}: {
  num: string;
  badges: string[];
  kicker?: string;
  title: string;
  lede: string;
  aside?: React.ReactNode;
}) {
  return (
    <section className="reveal grid gap-10 md:grid-cols-[1.4fr_0.9fr] md:items-start">
      <div className="min-w-0">
        <BackLink />
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Numeral n={num} className="text-[120px] md:text-[160px]" />
          <div className="flex flex-col items-start gap-2">
            {badges.map((b) => (
              <Pill key={b}>{b}</Pill>
            ))}
          </div>
        </div>
        {kicker ? <p className="mt-8 font-mono text-sm font-bold text-ink">{kicker}</p> : null}
        <h1 className={cn("text-4xl font-semibold leading-[1] tracking-[-0.04em] md:text-6xl", kicker ? "mt-2" : "mt-8")}>
          {title}
        </h1>
        <Squiggle className="mt-4 h-3 w-48 text-accent" />
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{lede}</p>
      </div>
      {aside ? <div className="min-w-0">{aside}</div> : null}
    </section>
  );
}

export function Fiche({ rows, stack }: { rows: [string, string][]; stack: string[] }) {
  return (
    <dl className="space-y-3 rounded-[28px_28px_28px_8px] border border-border bg-surface/80 p-6 font-mono text-[13px] shadow-glow">
      {rows.map(([k, v]) => (
        <div key={k} className="border-b border-dashed border-border pb-3">
          <dt className="text-[11px] uppercase tracking-[0.06em] text-muted">{k}</dt>
          <dd className="mt-0.5 text-text">{v}</dd>
        </div>
      ))}
      <div>
        <dt className="text-[11px] uppercase tracking-[0.06em] text-muted">Stack</dt>
        <dd className="mt-2 flex flex-wrap gap-1.5">
          {stack.map((s) => (
            <span key={s} className="rounded-md bg-accent/15 px-2 py-0.5 text-text">
              {s}
            </span>
          ))}
        </dd>
      </div>
    </dl>
  );
}

export type Stat = { value: string; label: string; pending?: boolean };

/** Bandeau de gros chiffres sur fond "structure". */
export function StatBand({ stats, source, title, eyebrow }: { stats: Stat[]; source?: string; title?: string; eyebrow?: string }) {
  return (
    <section className="rounded-[40px_40px_40px_10px] bg-structure p-8 text-bg md:p-12">
      {eyebrow ? <p className="font-mono text-xs uppercase tracking-[0.08em] text-bg/70">/ {eyebrow}</p> : null}
      {title ? <h2 className="mb-8 mt-3 text-3xl font-semibold tracking-tight text-bg md:text-4xl">{title}</h2> : null}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={cn(s.pending && "rounded-[20px_20px_20px_6px] border-2 border-dashed border-bg/40 p-4")}>
            <p className={cn("font-bold leading-none tracking-[-0.05em]", s.pending ? "text-4xl text-bg/80" : "text-6xl md:text-7xl text-bg")}>
              {s.value}
            </p>
            <p className="mt-3 font-mono text-xs leading-relaxed text-bg/75">{s.label}</p>
          </div>
        ))}
      </div>
      {source ? <p className="mt-8 font-mono text-[11px] text-bg/70">{source}</p> : null}
    </section>
  );
}

export function StatTiles({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3", className)}>
      {stats.map((s) => (
        <div key={s.label} className="rounded-[20px_20px_20px_6px] bg-accent/15 p-5">
          <p className="text-3xl font-bold leading-none tracking-[-0.03em] text-structure">{s.value}</p>
          <p className="mt-2 font-mono text-xs leading-relaxed text-muted">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

export type Shot = { src: string; alt: string; width: number; height: number; caption?: string };

export function Figure({ shot, className, shadow = "accent" }: { shot: Shot; className?: string; shadow?: "accent" | "structure" }) {
  return (
    <figure className={cn("m-0 min-w-0 pb-4 pr-4", className)}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        className={cn(
          "h-auto w-full rounded-[24px_24px_24px_6px] border border-border",
          shadow === "accent" ? "shadow-[14px_14px_0_var(--accent)]" : "shadow-[14px_14px_0_var(--structure)]"
        )}
      />
      {shot.caption ? <figcaption className="mt-6 font-mono text-xs text-muted">{shot.caption}</figcaption> : null}
    </figure>
  );
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2.5 text-base leading-relaxed text-text">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-[2px] bg-accent" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function Chantier({
  num,
  tag,
  title,
  period,
  did,
  stats,
  note,
  tall,
  gallery
}: {
  num: string;
  tag: string;
  title: string;
  period: string;
  did: React.ReactNode[];
  stats: Stat[];
  note?: React.ReactNode;
  tall?: Shot;
  gallery?: (Shot & { grow?: number })[];
}) {
  return (
    <article className="grid gap-8 rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-6 shadow-glow md:grid-cols-2 md:p-9">
      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-mono text-sm text-ink">{num}</span>
          <Pill className="text-[10px]">{tag}</Pill>
          <span className="font-mono text-xs text-muted">{period}</span>
        </div>
        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.025em] md:text-3xl">{title}</h3>
        <Bullets items={did} />
        {note ? <p className="font-mono text-xs leading-relaxed text-muted">{note}</p> : null}
      </div>
      <div className="flex min-w-0 flex-wrap items-start gap-5">
        {tall ? (
          <div className="w-[220px] shrink-0">
            <Figure shot={tall} />
          </div>
        ) : null}
        <StatTiles stats={stats} className="min-w-[200px] flex-1" />
      </div>
      {gallery && gallery.length ? (
        <div className="flex flex-wrap gap-6 md:col-span-2">
          {gallery.map((g) => (
            <div key={g.src} className="min-w-[240px]" style={{ flex: `${g.grow ?? 1} 1 300px` }}>
              <Figure shot={g} />
            </div>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export function Honest({ items, intro, title = "Ce qui n'a pas progressé." }: { items: { value: string; title: string; body: string }[]; intro?: string; title?: string }) {
  return (
    <section aria-labelledby="honnete" className="rounded-[40px_40px_40px_10px] border border-accent/30 bg-accent/10 p-8 md:p-12">
      <SectionTitle eyebrow="pour être honnête" title={title} id="honnete" />
      {intro ? <p className="mt-4 max-w-3xl">{intro}</p> : null}
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {items.map((it) => (
          <div key={it.title} className="rounded-[28px_28px_28px_8px] bg-surface/80 p-6">
            <p className="text-4xl font-bold leading-none tracking-[-0.04em] text-structure">{it.value}</p>
            <h3 className="mt-3 text-lg font-semibold">{it.title}</h3>
            <p className="mt-2 text-sm">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Quotes({ items }: { items: string[] }) {
  return (
    <section aria-labelledby="retiens">
      <Eyebrow>ce que j&apos;en retiens</Eyebrow>
      <h2 id="retiens" className="sr-only">
        Ce que j&apos;en retiens
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((q) => (
          <blockquote key={q} className="m-0 rounded-[28px_28px_28px_8px] border border-border bg-surface/80 p-6 text-xl leading-snug tracking-[-0.01em] text-structure">
            « {q} »
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export function CaseCta({
  eyebrow,
  title,
  line,
  button,
  href,
  next
}: {
  eyebrow: string;
  title: string;
  line: string;
  button: string;
  href: string;
  next: { href: string; label: string; num: string; title: string };
}) {
  return (
    <section className="grid gap-6 md:grid-cols-[2fr_1fr]">
      <div className="flex flex-col items-start gap-4 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/15 p-8 md:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink">{eyebrow}</p>
        <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-4xl">{title}</h2>
        <p className="text-text">{line}</p>
        <TrackedLink
          href={href}
          event="cta_click"
          eventParams={{ cta: button, location: "case_study" }}
          className="mt-2 rounded-full bg-structure px-7 py-3.5 font-medium text-bg transition hover:opacity-90"
        >
          {button} <span aria-hidden>→</span>
        </TrackedLink>
      </div>
      <Link
        href={next.href}
        className="group flex flex-col justify-between gap-6 rounded-[40px_40px_40px_10px] bg-structure p-8 text-bg transition hover:opacity-95 md:p-10"
      >
        <span className="font-mono text-xs uppercase tracking-[0.06em] text-bg/75">{next.label}</span>
        <span aria-hidden className="text-8xl font-bold leading-[0.8] text-transparent [-webkit-text-stroke:2px_var(--bg)]">
          {next.num}
        </span>
        <span className="text-xl font-semibold leading-tight text-bg">
          {next.title} <span aria-hidden className="inline-block transition group-hover:translate-x-1">→</span>
        </span>
      </Link>
    </section>
  );
}

export function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
      {items.map(([t, d], i) => (
        <li key={t} className={cn("border-t-[3px] pt-5", i < (items.length + 1) / 2 ? "border-structure" : "border-accent")}>
          <span className="font-mono text-sm text-ink">0{i + 1}</span>
          <h3 className="mb-2 mt-2 text-lg font-semibold">{t}</h3>
          <p className="text-sm">{d}</p>
        </li>
      ))}
    </ol>
  );
}

export function Loop({ items }: { items: [string, string][] }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {items.map(([t, d], i) => (
        <div key={t} className="flex min-w-[200px] flex-1 items-center gap-3">
          <div className={cn("flex-1 rounded-full px-6 py-5", i % 2 === 0 ? "bg-structure text-bg" : "border border-accent/50 bg-accent/15")}>
            <p className={cn("text-xl font-bold", i % 2 === 0 ? "text-bg" : "text-structure")}>{t}</p>
            <p className={cn("mt-1 text-sm leading-snug", i % 2 === 0 ? "text-bg/80" : "text-muted")}>{d}</p>
          </div>
          {i < items.length - 1 ? (
            <span aria-hidden className="text-2xl text-accent">
              →
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/** Frise de chantiers. start/end en mois depuis le mois 0, total = nombre de mois affichés. */
export function Gantt({
  rows,
  total,
  ticks,
  marker
}: {
  rows: { name: string; start: number; end: number; tone: "structure" | "accent"; note: string }[];
  total: number;
  ticks: [number, string][];
  marker?: { at: number; label: string };
}) {
  const pct = (m: number) => `${(m / total) * 100}%`;
  return (
    <>
    <ul className="space-y-3 md:hidden">
      {rows.map((r) => (
        <li key={r.name} className="flex gap-3 border-b border-border pb-3">
          <span aria-hidden className={cn("mt-1.5 h-3 w-3 shrink-0 rounded-full", r.tone === "structure" ? "bg-structure" : "bg-accent")} />
          <div>
            <p className="font-semibold text-structure">{r.name}</p>
            <p className="font-mono text-xs text-muted">{r.note}</p>
          </div>
        </li>
      ))}
    </ul>
    <div className="hidden overflow-x-auto pb-2 md:block">
      <div role="img" aria-label="Frise des chantiers" className="min-w-[900px]">
        <div className="grid grid-cols-[200px_1fr_220px] gap-4">
          <span />
          <div className="relative h-6">
            {ticks.map(([t, l]) => (
              <span key={l} className="absolute top-0 font-mono text-[11px] text-muted" style={{ left: pct(t) }}>
                {l}
              </span>
            ))}
          </div>
          <span />
        </div>
        <div className="space-y-1.5">
          {rows.map((r) => (
            <div key={r.name} className="grid min-h-[44px] grid-cols-[200px_1fr_220px] items-center gap-4">
              <span className="text-sm font-semibold text-structure">{r.name}</span>
              <div className="relative h-9">
                {marker ? (
                  <span aria-hidden className="absolute -bottom-1 -top-1 border-l-2 border-dashed border-danger" style={{ left: pct(marker.at) }} />
                ) : null}
                <span
                  className={cn("absolute top-1 h-7 rounded-[14px_14px_14px_4px]", r.tone === "structure" ? "bg-structure" : "bg-accent")}
                  style={{ left: pct(r.start), width: pct(r.end - r.start) }}
                />
              </div>
              <span className="font-mono text-[11px] leading-snug text-muted">{r.note}</span>
            </div>
          ))}
        </div>
        {marker ? (
          <div className="grid grid-cols-[200px_1fr_220px] gap-4">
            <span />
            <p className="mt-2 font-mono text-[11px] text-danger">┆ {marker.label}</p>
            <span />
          </div>
        ) : null}
      </div>
    </div>
    </>
  );
}
