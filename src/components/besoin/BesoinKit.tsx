import Link from "next/link";
import { Squiggle } from "@/components/Squiggle";
import { TrackedLink } from "@/components/TrackedLink";
import { SectionTitle } from "@/components/case/CaseKit";
import { cn } from "@/lib/utils";

/* Briques partagées des pages « par besoin » (création, migration, amélioration) et du diagnostic. */

export const besoins = [
  { key: "creer", href: "/services/creer-boutique-shopify-lille", need: "Je n'ai pas encore de boutique", title: "Créer ta boutique" },
  { key: "migrer", href: "/services/migration-prestashop-woocommerce-shopify", need: "Je veux quitter PrestaShop ou WooCommerce", title: "Passer à Shopify" },
  { key: "ameliorer", href: "/services/ameliorer-boutique-shopify", need: "J'ai une boutique, mais elle vend peu", title: "L'améliorer" },
  { key: "diagnostic", href: "/diagnostic", need: "Je ne sais pas trop ce qui coince", title: "Faire le diagnostic" }
] as const;

export type BesoinKey = (typeof besoins)[number]["key"];

export function BesoinHero({
  eyebrow,
  title,
  accent,
  lede,
  cta,
  location,
  facts,
  children
}: {
  eyebrow: string;
  title: string;
  accent: string;
  lede: string;
  cta: string;
  location: string;
  facts: string[];
  children: React.ReactNode;
}) {
  return (
    <section className="reveal grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
      <div className="min-w-0">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-ink">/ {eyebrow}</p>
        <h1 className="text-[2.6rem] font-bold leading-[0.96] tracking-[-0.045em] sm:text-6xl lg:text-[4.2rem]">
          {title} <span className="text-accent-hover">{accent}</span>
        </h1>
        <Squiggle className="mt-5 h-3 w-56 text-accent" />
        <p className="mt-6 max-w-xl text-lg text-text">{lede}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <TrackedLink
            href="/contact"
            event="cta_click"
            eventParams={{ cta: "parler_projet", location }}
            className="rounded-full bg-structure px-6 py-3.5 font-semibold text-bg transition hover:opacity-90"
          >
            {cta} <span aria-hidden>→</span>
          </TrackedLink>
          <Link href="/diagnostic" className="rounded-full border-[1.5px] border-structure px-6 py-3 font-semibold text-structure transition hover:bg-structure/5">
            Faire le diagnostic
          </Link>
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-ink">
          {facts.map((f) => (
            <li key={f}>✶ {f}</li>
          ))}
        </ul>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** Les partis pris de Mathieu, appliqués au besoin de la page. */
export function PartiPris({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <section aria-labelledby="partipris" className="rounded-[40px_40px_40px_10px] bg-structure p-8 md:p-12">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-bg/75">/ ma façon de voir</p>
      <h2 id="partipris" className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-bg md:text-5xl">
        {title}
      </h2>
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {items.map(([t, d]) => (
          <div key={t} className="border-t border-bg/25 pt-5">
            <h3 className="text-xl font-semibold leading-snug text-bg">{t}</h3>
            <p className="mt-2 text-bg/85">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PasPourToi({ title, items, line }: { title: string; items: string[]; line: string }) {
  return (
    <section aria-labelledby="paspourtoi" className="grid gap-8 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/15 p-8 md:grid-cols-[0.8fr_1.2fr] md:p-12">
      <div>
        <SectionTitle eyebrow="pour être honnête" title={title} id="paspourtoi" />
        <p className="mt-4 text-text">{line}</p>
      </div>
      <ul className="space-y-4 text-lg leading-snug text-text">
        {items.map((it) => (
          <li key={it} className="flex gap-4 border-t border-accent/40 pt-4 first:border-0 first:pt-0">
            <span aria-hidden className="font-bold text-accent-hover">✕</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <section aria-labelledby="faq" className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
      <SectionTitle eyebrow="faq" title="Avant que tu me le demandes." id="faq" />
      <div>
        {items.map(([q, a], i) => (
          <details key={q} open={i === 0} className="group border-t border-border py-5">
            <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg font-semibold text-structure [&::-webkit-details-marker]:hidden">
              <span>{q}</span>
              <span aria-hidden className="text-accent-hover transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Lien vers les autres besoins : sert au visiteur, et relie les pages entre elles pour Google. */
export function AutresBesoins({ current, title = "Tu n'es pas dans ce cas ?" }: { current?: BesoinKey; title?: string }) {
  return (
    <section aria-labelledby="autres" className="space-y-6">
      <SectionTitle eyebrow="tu pars d'où" title={title} id="autres" />
      <ul className={cn("grid gap-4 sm:grid-cols-2", current ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
        {besoins
          .filter((b) => b.key !== current)
          .map((b) => (
            <li key={b.key}>
              <Link
                href={b.href}
                className="group flex h-full flex-col justify-between gap-6 rounded-[28px_28px_28px_8px] border border-border bg-surface/80 p-6 shadow-glow transition motion-safe:hover:-translate-y-1"
              >
                <span className="text-xl font-semibold leading-snug text-structure">« {b.need} »</span>
                <span className="text-base font-semibold text-ink">
                  {b.title} <span aria-hidden>→</span>
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}

export function FinalCta({ title, line, cta, location }: { title: string; line: string; cta: string; location: string }) {
  return (
    <section className="flex flex-wrap items-center justify-between gap-8 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/20 p-8 md:p-14">
      <div className="min-w-0 max-w-2xl">
        <h2 className="text-3xl font-semibold leading-none tracking-[-0.035em] md:text-5xl">{title}</h2>
        <p className="mt-4 text-lg text-text">{line}</p>
      </div>
      <TrackedLink
        href="/contact"
        event="cta_click"
        eventParams={{ cta: "parler_projet", location }}
        className="rounded-full bg-structure px-8 py-4 text-lg font-semibold text-bg transition hover:opacity-90"
      >
        {cta} <span aria-hidden>→</span>
      </TrackedLink>
    </section>
  );
}


/** Les réponses directes, en haut de page : utiles au visiteur pressé, et faciles à citer. */
export function EnBref({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <section aria-labelledby="enbref">
      <h2 id="enbref" className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{title}</h2>
      <dl className="mt-6 grid gap-x-10 md:grid-cols-2">
        {items.map(([q, a]) => (
          <div key={q} className="border-t border-structure/30 py-5">
            <dt className="text-lg font-semibold text-structure">{q}</dt>
            <dd className="mt-1.5 text-text">{a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Qui parle, depuis quand, et sur quoi il s'appuie. */
export function Signature({ maj, sources }: { maj: string; sources: [string, string][] }) {
  return (
    <aside aria-label="Auteur et sources" className="border-t border-border pt-6 text-base text-text">
      <p className="text-text">
        Écrit par{" "}
        <Link href="/about" className="font-semibold text-structure underline decoration-accent decoration-2 underline-offset-4">
          Mathieu Jardin
        </Link>
        , freelance Shopify à Lille. Mis à jour le {maj}.
      </p>
      <p className="mt-2 text-text">
        Sources :{" "}
        {sources.map(([l, h], i) => (
          <span key={h}>
            {i ? ", " : ""}
            <a href={h} target="_blank" rel="noreferrer" className="underline decoration-accent underline-offset-4">
              {l}
            </a>
          </span>
        ))}
        .
      </p>
    </aside>
  );
}
