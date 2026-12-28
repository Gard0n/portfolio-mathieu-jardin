import Image from "next/image";
import Link from "next/link";
import { Squiggle } from "@/components/Squiggle";
import { Numeral, Pill } from "@/components/case/CaseKit";
import { cn } from "@/lib/utils";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "Études de cas Shopify, chiffres compris",
  description:
    "Cinq études de cas Shopify réalisées en alternance : une boutique suivie pendant un an, une newsletter de 40 000 contacts et trois apps maison.",
  path: "/etudes-de-cas"
});

const ticker = [
  "+49 % de commandes",
  "82,5 % de clients récurrents",
  "×2,7 abonnés actifs",
  "42,6 % d'ouverture",
  "3 apps Shopify maison",
  "280+ fiches produit",
  "3 emails / semaine"
];

const apps = [
  {
    num: "03",
    href: "/etudes-de-cas/grdn-bonus",
    name: "Bonus",
    title: "Le cadeau qui s'ajoute tout seul au panier",
    body: "Règles par montant, produit ou historique d'achat, sans code.",
    tone: "surface" as const
  },
  {
    num: "04",
    href: "/etudes-de-cas/grdn-match",
    name: "Match",
    title: "Un cross-sell qui comprend le catalogue",
    body: "Scoring sur les métafields, dans le panier et au checkout.",
    tone: "accent" as const
  },
  {
    num: "05",
    href: "/etudes-de-cas/grdn-bridge",
    name: "Bridge",
    title: "Des prix d'abonnement toujours justes",
    body: "Remises Shopify répercutées sur les abonnements Recharge.",
    tone: "structure" as const
  }
];

function MiniStat({ value, label, dark }: { value: string; label: string; dark?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-[16px_16px_16px_4px] border px-4 py-3",
        dark ? "border-bg/25 bg-bg/10" : "border-border bg-surface"
      )}
    >
      <strong className={cn("block text-2xl", dark ? "text-bg" : "text-structure")}>{value}</strong>
      <span className={cn("font-mono text-[11px]", dark ? "text-bg/75" : "text-muted")}>{label}</span>
    </span>
  );
}

export default function CaseStudiesPage() {
  return (
    <div className="space-y-24">
      <section className="reveal grid gap-10 md:grid-cols-[1.5fr_0.8fr] md:items-end">
        <div className="min-w-0">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-ink">
            / études de cas · 2 en alternance, 3 apps maison
          </p>
          <h1 className="text-5xl font-bold leading-[0.92] tracking-[-0.045em] md:text-8xl">
            Ce que j&apos;ai
            <br />
            construit.
            <br />
            <span className="text-accent-hover">
              Et ce que
              <br />
              ça a donné.
            </span>
          </h1>
          <Squiggle className="mt-5 h-3 w-56 text-accent" />
        </div>
        <div>
          <p className="text-lg text-text">
            Pas de promesses, des missions réelles : le contexte, le problème, ce que j&apos;ai fait concrètement, et les
            chiffres à la fin.
          </p>
          <p className="mt-5 font-mono text-xs leading-relaxed">
            Les projets marqués « alternance » ont été réalisés chez Animaux Vie &amp; Santé, dans le cadre de mon master.
          </p>
        </div>
      </section>

      <div aria-hidden className="-rotate-1 overflow-hidden whitespace-nowrap rounded-[16px] bg-structure py-4">
        <div className="marquee-track inline-flex">
          {[0, 1].map((k) => (
            <span key={k} className="px-4 text-2xl font-semibold text-bg">
              {ticker.map((t) => (
                <span key={t}>
                  {t} <span className="px-3 text-accent">✶</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <article className="grid items-center gap-12 md:grid-cols-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-5">
            <Numeral n="01" className="text-[110px]" />
            <Pill>Réalisé en alternance · AVS</Pill>
          </div>
          <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-4xl">
            Un an sur Shopify : faire grandir une boutique, une brique à la fois
          </h2>
          <p className="mt-4 text-lg">
            Deux sites réunis en un, puis un an d&apos;améliorations continues : panier et abonnement, fiches produit, blog,
            fidélité, et des apps sur mesure.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <MiniStat value="+49 %" label="commandes en 2026" />
            <MiniStat value="×2,7" label="abonnés actifs" />
            <MiniStat value="82,5 %" label="clients récurrents" />
          </div>
          <Link
            href="/etudes-de-cas/un-an-sur-shopify-avs"
            className="mt-8 inline-flex items-center gap-2 border-b-2 border-accent pb-1 font-semibold text-structure"
          >
            Lire l&apos;étude de cas <span aria-hidden>→</span>
          </Link>
        </div>
        <Link href="/etudes-de-cas/un-an-sur-shopify-avs" className="block pb-5 pr-5">
          <Image
            src="/etudes/accueil-chien.jpg"
            alt="Accueil de l'univers chien de la boutique Animaux Vie & Santé"
            width={1411}
            height={640}
            className="h-auto w-full rounded-[32px_32px_32px_8px] border border-border shadow-[20px_20px_0_var(--accent)]"
          />
        </Link>
      </article>

      <article className="grid items-center gap-12 rounded-[40px_40px_40px_10px] bg-structure p-8 md:grid-cols-[0.8fr_1.2fr] md:p-14">
        <Link href="/etudes-de-cas/newsletter-chat-avs" className="order-2 block pb-5 pr-5 md:order-1">
          <Image
            src="/etudes/newsletter-avs.jpg"
            alt="Extrait d'une newsletter Chat Vie et Santé"
            width={1000}
            height={995}
            className="aspect-square h-auto w-full rounded-[32px_32px_32px_8px] object-cover object-top shadow-[20px_20px_0_var(--accent)]"
          />
        </Link>
        <div className="order-1 min-w-0 md:order-2">
          <div className="flex flex-wrap items-baseline gap-5">
            <span aria-hidden className="text-[110px] font-bold leading-[0.75] tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_var(--accent)]">
              02
            </span>
            <span className="rounded-full border border-bg/40 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-bg/80">
              Réalisé en alternance · AVS
            </span>
          </div>
          <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.03em] text-bg md:text-4xl">
            Reprendre une newsletter de 40 000 contacts, sans la casser
          </h2>
          <p className="mt-4 text-lg text-bg/85">
            Bascule par paliers vers un nouvel outil, grand ménage dans la liste, puis 3 emails par semaine écrits de A à Z,
            toute l&apos;année.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <MiniStat dark value="42,6 %" label="d'ouverture moyenne" />
            <MiniStat dark value="0,14 %" label="de désabonnement / envoi" />
            <MiniStat dark value="3 / sem." label="envois sur 12 mois" />
          </div>
          <Link
            href="/etudes-de-cas/newsletter-chat-avs"
            className="mt-8 inline-flex items-center gap-2 border-b-2 border-accent pb-1 font-semibold text-bg"
          >
            Lire l&apos;étude de cas <span aria-hidden>→</span>
          </Link>
        </div>
      </article>

      <section aria-labelledby="apps" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink">/ les apps maison</p>
            <h2 id="apps" className="mt-3 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
              3 apps Shopify, nées d&apos;un vrai besoin.
            </h2>
          </div>
          <p className="max-w-xs font-mono text-xs">Conçues et développées en alternance chez Animaux Vie &amp; Santé.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {apps.map((a) => {
            const dark = a.tone === "structure";
            return (
              <Link
                key={a.href}
                href={a.href}
                className={cn(
                  "group flex min-h-[300px] flex-col gap-3 rounded-[32px_32px_32px_8px] p-8 transition motion-safe:hover:-translate-y-1",
                  a.tone === "surface" && "border border-border bg-surface/80 shadow-glow",
                  a.tone === "accent" && "border border-accent/40 bg-accent/15",
                  dark && "bg-structure"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden
                    className={cn(
                      "text-6xl font-bold leading-none text-transparent",
                      dark ? "[-webkit-text-stroke:1.5px_var(--accent)]" : "[-webkit-text-stroke:1.5px_var(--structure)]"
                    )}
                  >
                    {a.num}
                  </span>
                  <span className={cn("font-mono text-[11px] uppercase tracking-[0.06em]", dark ? "text-bg/75" : "text-muted")}>{a.name}</span>
                </div>
                <h3 className={cn("mt-auto text-2xl font-semibold leading-tight", dark ? "text-bg" : "text-structure")}>{a.title}</h3>
                <p className={cn("text-sm", dark ? "text-bg/80" : "")}>{a.body}</p>
                <span className={cn("text-sm font-semibold", dark ? "text-bg" : "text-structure")}>
                  Lire l&apos;étude de cas <span aria-hidden>→</span>
                </span>
              </Link>
            );
          })}
        </div>
        <p className="pt-2 text-sm">
          Besoin d&apos;un outil qui n&apos;existe pas encore ?{" "}
          <Link href="/services/app-sur-mesure" className="font-semibold text-structure underline decoration-accent underline-offset-4">
            Le développement d&apos;app sur mesure
          </Link>
          .
        </p>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-8 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/15 p-8 md:p-14">
        <div className="min-w-0 max-w-2xl">
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.035em] md:text-5xl">Ton projet, c&apos;est la prochaine étude de cas ?</h2>
          <p className="mt-4 text-lg text-text">Raconte-moi où tu en es, je te réponds sous 24h.</p>
        </div>
        <Link href="/contact" className="rounded-full bg-structure px-8 py-4 text-lg font-semibold text-bg transition hover:opacity-90">
          Travailler ensemble <span aria-hidden>→</span>
        </Link>
      </section>
    </div>
  );
}
