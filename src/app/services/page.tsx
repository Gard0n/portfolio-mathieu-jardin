import Link from "next/link";
import { Squiggle } from "@/components/Squiggle";
import { TrackedLink } from "@/components/TrackedLink";
import { AutresBesoins } from "@/components/besoin/BesoinKit";
import { Bullets, SectionTitle, Steps } from "@/components/case/CaseKit";

export const metadata = {
  title: "Services et tarifs Shopify, freelance à Lille",
  alternates: { canonical: "/services/" },
  description:
    "Création et migration Shopify, newsletter, stratégie e-commerce, maintenance, formation et apps sur mesure. Missions freelance pour TPE, PME et créateurs."
};

const featured = [
  "Boutique Shopify personnalisée (thème + apps)",
  "Architecture produits, collections, navigation",
  "Newsletter : bienvenue, panier abandonné, post-achat",
  "Calendrier éditorial + 4 premières newsletters",
  "Formation à la prise en main"
];

const offers = [
  {
    n: "01",
    title: "Création & Migration Shopify",
    body: "Lancement from scratch ou migration depuis une autre plateforme : architecture produits, thème personnalisé, apps clés et SEO.",
    items: ["Boutique Shopify opérationnelle", "Thème personnalisé (sections/blocs)", "Intégration des apps essentielles", "Redirections 301 & SEO de base"],
    price: "À partir de 800 €",
    delay: "2–3 semaines",
    proof: { label: "Étude 01 · un an sur Shopify", href: "/etudes-de-cas/un-an-sur-shopify-avs" }
  },
  {
    n: "02",
    title: "Newsletter & emailing",
    body: "Mettre en place une newsletter qui part vraiment, et la tenir dans le temps : automatisations de base, calendrier, premières newsletters. Appris sur le terrain, pas en certification.",
    items: ["Mise en place Klaviyo", "Flows bienvenue, panier abandonné, post-achat", "Calendrier éditorial + rédaction", "Point mensuel sur les chiffres"],
    price: "À partir de 600 €",
    delay: "~1 semaine",
    proof: { label: "Étude 02 · newsletter Chat", href: "/etudes-de-cas/newsletter-chat-avs" }
  },
  {
    n: "03",
    title: "Stratégie & Audit e-commerce",
    body: "Un regard extérieur sur ta boutique : ce qui bloque, ce qui rapporte, dans quel ordre s'y attaquer.",
    items: ["Audit complet de la boutique", "Rapport de recommandations", "Roadmap priorisée", "Session de restitution (1h)"],
    price: "À partir de 300 €",
    delay: "~1 semaine"
  },
  {
    n: "04",
    title: "Maintenance & Retainer",
    body: "Pour les boutiques déjà en place : thème, apps, contenus, petits chantiers récurrents, chaque mois.",
    items: ["Nombre d'heures défini ensemble", "Modifications Shopify (thème, pages, apps)", "Newsletters et flows au fil de l'eau", "Point mensuel de bilan"],
    price: "À partir de 500 €/mois",
    delay: "Engagement mensuel",
    proof: { label: "Étude 01 · un an sur Shopify", href: "/etudes-de-cas/un-an-sur-shopify-avs" }
  },
  {
    n: "05",
    title: "Formation & Accompagnement",
    body: "Des sessions 1:1 adaptées à ton profil : Shopify, stratégie, emailing, vente.",
    items: ["Shopify (thème, apps, gestion quotidienne)", "Stratégie e-commerce & emailing", "Techniques de vente, négociation", "Support écrit + ressources"],
    price: "200 €/session",
    delay: "Selon le programme"
  }
];

const faqs = [
  {
    q: "Comment se passe une mission concrètement ?",
    a: "On commence par un échange pour cadrer ton besoin, puis je t'envoie un devis détaillé. Une fois validé, je travaille par étapes avec des points réguliers. Livraison, retours, ajustements : tout est documenté."
  },
  {
    q: "Tu travailles en remote ?",
    a: "Oui, à 100 %. Je suis basé à Lille mais je travaille avec des clients partout en France. Les échanges se font par visio, email ou messagerie selon ta préférence."
  },
  {
    q: "Les tarifs sont fixes ?",
    a: "Non, ce sont des fourchettes indicatives. Chaque projet est différent : le devis final dépend du périmètre, du niveau de personnalisation et des délais souhaités."
  },
  {
    q: "Tu peux intervenir sur une boutique existante ?",
    a: "Oui, c'est même la majorité des cas : migration, refonte partielle, ajout de fonctionnalités, audit. Je m'adapte à l'existant."
  },
  {
    q: "Quel est le délai de réponse ?",
    a: "Je réponds sous 24h en semaine. Pour un projet urgent, dis-le moi directement dans ton message."
  }
];

export default function ServicesPage() {
  return (
    <div className="space-y-24">
      <section className="reveal grid gap-10 md:grid-cols-[1.6fr_0.8fr] md:items-end">
        <div className="min-w-0">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-ink">/ services · tarifs indicatifs</p>
          <h1 className="text-5xl font-bold leading-[0.92] tracking-[-0.045em] md:text-8xl">
            Des offres claires.
            <br />
            <span className="text-accent-hover">Des prix affichés.</span>
          </h1>
          <Squiggle className="mt-5 h-3 w-56 text-accent" />
        </div>
        <div>
          <p className="text-lg text-text">
            Shopify, emailing, stratégie. Pour celles et ceux qui veulent une boutique qui vend, pas juste une boutique qui
            tourne.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["TPE & PME", "petites boutiques", "indépendants"].map((c) => (
              <span key={c} className="rounded-full border border-accent/60 px-3 py-1 font-mono text-[11px] text-ink">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <AutresBesoins title="Dis-moi où tu en es." />

      <section aria-label="Pack vedette" className="grid items-center gap-10 rounded-[40px_40px_40px_10px] bg-structure p-8 md:grid-cols-[1.5fr_1fr] md:p-12">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.06em] text-bg/75">/ pack vedette · pour partir de zéro</p>
          <h2 className="mb-3 mt-3 text-4xl font-semibold leading-none tracking-[-0.035em] text-bg md:text-5xl">Pack Lancement Complet</h2>
          <p className="text-lg text-bg/85">Boutique Shopify + newsletter configurées et prêtes à vendre, avec la formation pour être autonome.</p>
          <ul className="mt-6 space-y-2.5 text-base text-bg">
            {featured.map((f) => (
              <li key={f} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-[2px] bg-accent" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2.5 rounded-[28px_28px_28px_8px] bg-bg p-8">
          <p className="font-mono text-xs text-ink">à partir de</p>
          <p className="text-6xl font-bold leading-none tracking-[-0.04em] text-structure">1 400 €</p>
          <p className="font-mono text-xs leading-relaxed">
            ~4 semaines · 350 €/semaine
            <br />
            ajustable selon le périmètre
          </p>
          <TrackedLink
            href="/contact"
            event="cta_click"
            eventParams={{ cta: "pack_lancement", location: "services_featured" }}
            className="mt-3 rounded-full bg-structure px-6 py-3.5 text-center font-semibold text-bg transition hover:opacity-90"
          >
            Lancer ma boutique →
          </TrackedLink>
        </div>
      </section>

      <section aria-labelledby="carte" className="space-y-8">
        <SectionTitle eyebrow="à la carte" title="Chaque offre peut se prendre seule." id="carte" />
        <div className="grid gap-6 md:grid-cols-2">
          {offers.map((o) => (
            <article key={o.n} className="flex flex-col gap-4 rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-7 shadow-glow md:p-8">
              <div className="flex items-start justify-between gap-3">
                <span aria-hidden className="text-6xl font-bold leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_var(--structure)]">
                  {o.n}
                </span>
                <div className="text-right">
                  <p className="text-xl font-bold text-structure">{o.price}</p>
                  <p className="mt-1 font-mono text-[11px]">{o.delay}</p>
                </div>
              </div>
              <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em]">{o.title}</h3>
              <p className="text-[15px]">{o.body}</p>
              <Bullets items={o.items} />
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-border pt-4">
                {o.proof ? (
                  <Link href={o.proof.href} className="font-mono text-xs text-ink hover:text-structure">
                    ↳ {o.proof.label}
                  </Link>
                ) : (
                  <span />
                )}
                <TrackedLink
                  href="/contact"
                  event="cta_click"
                  eventParams={{ cta: "travailler_ensemble", location: "services_offer", service: o.title }}
                  className="rounded-full border-[1.5px] border-structure px-4 py-2 text-sm font-semibold text-structure transition hover:bg-structure hover:text-bg"
                >
                  En parler →
                </TrackedLink>
              </div>
            </article>
          ))}
          <Link
            href="/services/app-sur-mesure"
            className="flex flex-col gap-4 rounded-[32px_32px_32px_8px] border border-accent/40 bg-accent/20 p-7 transition hover:bg-accent/30 md:p-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink">06 · nouveau</p>
            <h3 className="mt-auto text-3xl font-semibold leading-tight tracking-[-0.03em]">App Shopify sur mesure</h3>
            <p className="text-text">Quand aucune app du store ne colle : un outil construit pour ta boutique, frais maîtrisés et contrôle complet.</p>
            <p className="text-xl font-bold text-structure">Sur devis →</p>
          </Link>
        </div>
      </section>

      <section aria-labelledby="deroule" className="space-y-8">
        <SectionTitle eyebrow="comment ça se passe" title="Une mission, quatre temps." id="deroule" />
        <Steps
          items={[
            ["Échange", "30 minutes pour comprendre ton besoin et ta boutique."],
            ["Devis", "Un devis détaillé, avec le périmètre écrit noir sur blanc."],
            ["Réalisation", "Par étapes, avec des points réguliers et une boutique de test."],
            ["Livraison", "Retours, ajustements, et tout est documenté."]
          ]}
        />
      </section>

      <section aria-labelledby="faq" className="grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
        <SectionTitle eyebrow="faq" title="Les questions qu'on me pose souvent." id="faq" />
        <div>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-t border-border py-5">
              <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg font-semibold text-structure [&::-webkit-details-marker]:hidden">
                <span>{f.q}</span>
                <span aria-hidden className="text-accent transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-8 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/20 p-8 md:p-14">
        <div className="min-w-0 max-w-2xl">
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.035em] md:text-5xl">Projet spécifique ou budget différent ?</h2>
          <p className="mt-4 text-lg text-text">Parlons-en, je m&apos;adapte. Réponse sous 24h.</p>
        </div>
        <TrackedLink
          href="/contact"
          event="cta_click"
          eventParams={{ cta: "travailler_ensemble", location: "services_bottom" }}
          className="rounded-full bg-structure px-8 py-4 text-lg font-semibold text-bg transition hover:opacity-90"
        >
          Travailler ensemble →
        </TrackedLink>
      </section>
    </div>
  );
}
