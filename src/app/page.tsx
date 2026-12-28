import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Squiggle } from "@/components/Squiggle";
import { Loop, Numeral, Pill, SectionTitle } from "@/components/case/CaseKit";
import { cn } from "@/lib/utils";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "Freelance Shopify à Lille : création, migration, amélioration",
  description:
    "Freelance Shopify à Lille : création de boutique dès 800 €, migration PrestaShop ou WooCommerce, audit et apps sur mesure. Prix affichés, avis franc.",
  path: "/",
  absolute: true
});

const ticker = [
  "+49 % de commandes",
  "82,5 % de clients récurrents",
  "×2,7 abonnés actifs",
  "3 apps Shopify maison",
  "42,6 % d'ouverture",
  "280+ fiches produit"
];

const offers = [
  {
    n: "01",
    title: "Créer & migrer",
    body: "Une boutique Shopify qui part de zéro ou qui quitte une autre plateforme, sans rien perdre en route.",
    tag: "Création & Migration · dès 800 €",
    href: "/services/creer-boutique-shopify-lille"
  },
  {
    n: "02",
    title: "Faire grandir",
    body: "Une boutique qui tourne mais que plus personne n'améliore : panier, fiches, fidélité, une brique par mois.",
    tag: "Maintenance & Retainer · dès 500 €/mois",
    href: "/services/ameliorer-boutique-shopify"
  },
  {
    n: "03",
    title: "Construire ce qui manque",
    body: "Quand aucune app du store ne colle, une app faite pour ta boutique, sur ton compte.",
    tag: "App sur mesure · sur devis",
    href: "/services/app-sur-mesure",
    dark: true
  },
  {
    n: "04",
    title: "Transmettre",
    body: "Des sessions 1:1 pour que tu sois autonome sur ta boutique, ta newsletter et ta stratégie.",
    tag: "Formation · 200 €/session",
    href: "/services"
  }
];

const apps = [
  { n: "03", name: "Bonus", stat: "~200 cadeaux distribués", href: "/etudes-de-cas/grdn-bonus" },
  { n: "04", name: "Match", stat: "+8 % de CA", href: "/etudes-de-cas/grdn-match" },
  { n: "05", name: "Bridge", stat: "100 % des prix alignés", href: "/etudes-de-cas/grdn-bridge" }
];

const testimonials = [
  {
    quote:
      "Proactif et fiable. J'ai pu travailler avec lui pendant plusieurs mois et je suis très satisfait de son implication, son autonomie et sa communication claire.",
    who: "Co-fondateur, entreprise e-commerce"
  },
  {
    quote:
      "Professionnel dans son travail. Il va au bout de ses idées et a totalement compris les enjeux du marketing et de la communication.",
    who: "Entrepreneur, secteur tech & influence"
  }
];

export default function HomePage() {
  return (
    <div className="space-y-24">
      <section className="reveal grid gap-12 md:grid-cols-[1.6fr_0.8fr] md:items-end">
        <div className="min-w-0">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-ink">/ freelance GRDN · Lille &amp; remote</p>
          <h1 className="text-5xl font-bold leading-[0.92] tracking-[-0.045em] sm:text-6xl md:text-8xl">
            Je fais grandir
            <br />
            des boutiques
            <br />
            Shopify.
            <br />
            <span className="text-accent-hover">
              Et je construis
              <br />
              ce qui manque.
            </span>
          </h1>
          <Squiggle className="mt-5 h-3 w-56 text-accent" />
          <p className="mt-6 max-w-2xl text-lg">
            Mathieu Jardin, développeur Shopify &amp; stratège e-commerce. Création, migration, amélioration continue, et des
            apps sur mesure quand le store ne suffit pas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact" size="lg" trackEvent="cta_click" trackParams={{ cta: "travailler_ensemble", location: "home_hero" }}>
              Travailler ensemble →
            </Button>
            <Button href="/etudes-de-cas" size="lg" variant="secondary" trackEvent="cta_click" trackParams={{ cta: "etudes_de_cas", location: "home_hero" }}>
              Voir les études de cas
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          <div className="pb-4 pr-4">
            <Image
              src="/site/photo-mathieu.jpg"
              alt="Portrait de Mathieu Jardin"
              width={800}
              height={800}
              priority
              className="aspect-square h-auto w-full rounded-[32px_32px_32px_8px] object-cover shadow-[18px_18px_0_var(--accent)]"
            />
          </div>
          <dl className="mr-4 space-y-2 rounded-[20px_20px_20px_6px] border border-border bg-surface/80 px-5 py-4 font-mono text-[13px]">
            <div className="flex justify-between">
              <dt className="text-muted">missions</dt>
              <dd className="text-text">
                <span className="text-success">●</span> ouvertes
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">réponse</dt>
              <dd className="text-text">sous 24h</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">où</dt>
              <dd className="text-text">Lille &amp; remote</dd>
            </div>
          </dl>
        </div>
      </section>

      <div>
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
        <p className="mt-5 text-right font-mono text-[11px]">
          Chiffres réalisés en alternance chez Animaux Vie &amp; Santé, janv.–nov. 2026 face à 2025.
        </p>
      </div>

      <section aria-labelledby="quoi" className="space-y-8">
        <SectionTitle eyebrow="ce que je fais" title="Quatre façons de travailler ensemble." id="quoi" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((o) => (
            <Link
              key={o.n}
              href={o.href}
              className={cn(
                "group flex min-h-[290px] flex-col gap-3 rounded-[28px_28px_28px_8px] p-7 transition motion-safe:hover:-translate-y-1",
                o.dark ? "bg-structure" : "border border-border bg-surface/80 shadow-glow"
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "text-6xl font-bold leading-none text-transparent",
                  o.dark ? "[-webkit-text-stroke:1.5px_var(--bg)]" : "[-webkit-text-stroke:1.5px_var(--structure)]"
                )}
              >
                {o.n}
              </span>
              <h3 className={cn("mt-auto text-2xl font-semibold leading-tight", o.dark && "text-bg")}>{o.title}</h3>
              <p className={cn("text-sm", o.dark && "text-bg/80")}>{o.body}</p>
              <p className={cn("font-mono text-[11px]", o.dark ? "text-bg/75" : "text-ink")}>{o.tag} →</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="preuves" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="la preuve" title="Des missions réelles, chiffres compris." id="preuves" />
          <Link href="/etudes-de-cas" className="border-b-2 border-accent pb-1 font-semibold text-structure">
            Toutes les études de cas →
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <Link
            href="/etudes-de-cas/un-an-sur-shopify-avs"
            className="grid items-center gap-7 rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-7 shadow-glow md:grid-cols-2"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-4">
                <Numeral n="01" className="text-[80px]" />
                <Pill>alternance · AVS</Pill>
              </div>
              <h3 className="mb-2 mt-5 text-2xl font-semibold leading-tight">Un an sur Shopify : faire grandir une boutique, une brique à la fois</h3>
              <p className="font-mono text-xs text-ink">+49 % de commandes · ×2,7 abonnés actifs →</p>
            </div>
            <div className="pb-3 pr-3">
              <Image
                src="/etudes/accueil-chien.jpg"
                alt="Accueil de la boutique Animaux Vie & Santé"
                width={1411}
                height={640}
                className="h-auto w-full rounded-[20px_20px_20px_6px] shadow-[12px_12px_0_var(--accent)]"
              />
            </div>
          </Link>
          <Link href="/etudes-de-cas/newsletter-chat-avs" className="flex flex-col gap-4 rounded-[32px_32px_32px_8px] bg-structure p-7">
            <span aria-hidden className="text-[80px] font-bold leading-[0.75] text-transparent [-webkit-text-stroke:2px_var(--bg)]">
              02
            </span>
            <h3 className="mt-auto text-2xl font-semibold leading-tight text-bg">Reprendre une newsletter de 40 000 contacts, sans la casser</h3>
            <p className="font-mono text-xs text-bg/75">42,6 % d&apos;ouverture · 3 envois / semaine →</p>
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {apps.map((a) => (
            <Link key={a.n} href={a.href} className="flex items-center gap-4 rounded-[24px_24px_24px_6px] bg-accent/15 px-6 py-5 transition hover:bg-accent/25">
              <span aria-hidden className="text-4xl font-bold text-transparent [-webkit-text-stroke:1.5px_var(--structure)]">
                {a.n}
              </span>
              <span>
                <strong className="block text-lg text-structure">{a.name}</strong>
                <span className="font-mono text-[11px] text-muted">{a.stat}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="methode" className="space-y-8 rounded-[40px_40px_40px_10px] border border-border bg-surface/80 p-8 shadow-glow md:p-12">
        <SectionTitle eyebrow="comment je bosse" title="Pas de grand soir. Une boucle qui avance." id="methode" />
        <Loop
          items={[
            ["Écouter", "Ce qui bloque vraiment, chiffres à l'appui."],
            ["Prioriser", "Ce qui rapporte le plus, en premier."],
            ["Construire", "Par étapes, avec des points réguliers."],
            ["Mesurer", "On regarde si ça bouge, puis on continue."]
          ]}
        />
      </section>

      <section aria-labelledby="avis" className="space-y-8">
        <SectionTitle eyebrow="ils en parlent" title="Ce qu'en disent ceux avec qui j'ai bossé." id="avis" />
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.who} className="m-0 flex flex-col gap-5 rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-8 shadow-glow md:p-9">
              <span aria-hidden className="text-7xl font-bold leading-[0.6] text-accent">
                “
              </span>
              <blockquote className="m-0 text-xl leading-relaxed tracking-[-0.01em] text-structure">{t.quote}</blockquote>
              <figcaption className="font-mono text-xs text-muted">{t.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-8 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/20 p-8 md:p-14">
        <div className="min-w-0 max-w-2xl">
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.035em] md:text-5xl">Ta boutique mérite mieux que « ça tourne ».</h2>
          <p className="mt-4 text-lg text-text">Raconte-moi où tu en es, je te réponds sous 24h.</p>
        </div>
        <Button href="/contact" size="lg" trackEvent="cta_click" trackParams={{ cta: "travailler_ensemble", location: "home_bottom" }}>
          Travailler ensemble →
        </Button>
      </section>
    </div>
  );
}
