import Image from "next/image";
import Link from "next/link";
import { Squiggle } from "@/components/Squiggle";
import { Button } from "@/components/Button";
import { Bullets, Eyebrow, SectionTitle } from "@/components/case/CaseKit";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "À propos",
  description:
    "Mathieu Jardin, développeur Shopify et stratège e-commerce freelance basé à Lille. Parcours, formation, compétences et projets perso."
};

const timeline = [
  {
    date: "avr. 2025 → aujourd'hui",
    title: "Business Developer · Shopify",
    place: "Animaux Vie & Santé · stage puis alternance, Wasquehal",
    items: [
      "Boutique Shopify : migration, gestion et amélioration continue",
      "Newsletter Chat : 3 envois par semaine, toute l'année",
      "3 apps Shopify maison, partenariats, gestion de projet"
    ],
    current: true,
    href: "/etudes-de-cas/un-an-sur-shopify-avs"
  },
  {
    date: "sept. 2024 → mai 2025",
    title: "Développement commercial",
    place: "Gabby · freelance, Lille",
    items: ["Prospection B2C : 50 appels/jour", "Encadrement d'une équipe de 4 commerciaux", "Refonte du tableau de suivi"]
  },
  {
    date: "mai → juil. 2024",
    title: "Commercial B2C",
    place: "Gabby · stage, Lille",
    items: ["Prise de RDV pour agences immobilières partenaires", "Suivi clients B2B et B2C"]
  },
  {
    date: "2023 → 2025",
    title: "Jobs étudiants",
    place: "Koezio · Lidl, Lille",
    items: ["Responsable parcours en hauteur, accueil, formation SST", "Grande distribution : rayon, boulangerie, caisse"]
  }
];

const skills = [
  ["Shopify & Liquid", "Migration, gestion d'une boutique de 280+ produits, sections sur mesure, apps maison."],
  ["Apps Shopify", "Bonus, Match, Bridge : extensions panier et checkout, backends, synchros entre outils."],
  ["Newsletter & CRM", "3 envois par semaine sur ~33 000 profils, segmentation et automatisations de base."],
  ["Stratégie e-commerce", "Architecture du site, parcours client, fidélité, abonnement."],
  ["Analytics", "Shopify Analytics, GA4, lecture des KPIs pour décider quoi faire ensuite."],
  ["Commercial", "Prospection, négociation, management d'une petite équipe de vente."]
];

const lab = [
  { img: "/site/nexus.jpg", name: "Nexus", body: "Journal culturel : films, séries, livres, jeux, musique.", stack: "React · TypeScript", href: "/projects/nexus-journal-culturel" },
  { img: "/site/bullet.jpg", name: "Bullet Journal", body: "Daily log, habitudes, projets et reviews, 100 % local.", stack: "PWA", href: "/projects/bullet-journal" },
  { img: "/site/minus.jpg", name: "Minus", body: "Scorer et classer des parties de fléchettes entre amis.", stack: "PWA", href: "/projects/minus-flechettes" },
  { img: null, name: "Stepz", body: "Compter ses pas et se classer avec ses amis, chaque semaine.", stack: "React Native · Play Store", href: "/projects/stepz-app" }
];

export default function AboutPage() {
  return (
    <div className="space-y-24">
      <section className="reveal grid items-center gap-12 md:grid-cols-[1.5fr_0.9fr]">
        <div className="min-w-0">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-accent">/ à propos · Gard0n en ligne</p>
          <h1 className="text-6xl font-bold leading-[0.92] tracking-[-0.045em] md:text-8xl">
            Mathieu
            <br />
            Jardin<span className="text-accent">.</span>
          </h1>
          <Squiggle className="mt-5 h-3 w-56 text-accent" />
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-text">
            Formé au marketing et à la vente, développeur par curiosité. J&apos;ai appris Shopify en le faisant tourner pour de
            vrai, et le code en construisant mes propres outils.
          </p>
          <p className="mt-4 max-w-2xl">
            Aujourd&apos;hui en master Commerce &amp; Distribution Connectés à l&apos;IAE Lille, en alternance chez Animaux Vie
            &amp; Santé, et freelance sous le nom GRDN.
          </p>
        </div>
        <div className="space-y-4">
          <div className="pb-4 pr-4">
            <Image
              src="/site/photo-mathieu.jpg"
              alt="Portrait de Mathieu Jardin"
              width={800}
              height={800}
              priority
              className="aspect-square h-auto w-full rounded-[32px_32px_32px_8px] object-cover shadow-[18px_18px_0_var(--structure)]"
            />
          </div>
          <dl className="mr-4 space-y-2 rounded-[20px_20px_20px_6px] border border-border bg-surface/80 px-5 py-4 font-mono text-[13px]">
            {[
              ["basé à", "Lille · remote"],
              ["études", "Master CDC · IAE Lille"],
              ["alternance", "jusqu'à l'été 2027"]
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right text-text">{v}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-3">
              <dt className="text-muted">freelance</dt>
              <dd className="text-text">
                <span className="text-success">●</span> disponible
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="parcours" className="grid gap-12 md:grid-cols-[0.6fr_1.4fr]">
        <div>
          <SectionTitle eyebrow="parcours" title="Du terrain d'abord." id="parcours" />
          <p className="mt-4">Vente, prospection, grande distribution, puis l&apos;e-commerce. Le commercial m&apos;a appris à écouter avant de construire.</p>
        </div>
        <ol>
          {timeline.map((t, i) => (
            <li key={t.title} className="grid grid-cols-[24px_1fr] gap-4 md:grid-cols-[170px_24px_1fr]">
              <span className="hidden pt-1 font-mono text-xs text-muted md:block">{t.date}</span>
              <span className="flex flex-col items-center">
                <span className={cn("mt-1.5 h-4 w-4 shrink-0 rounded-full", t.current ? "bg-structure" : "bg-accent")} />
                {i < timeline.length - 1 ? <span className="w-0.5 flex-1 bg-border" /> : null}
              </span>
              <div className="pb-10">
                <p className="mb-1 font-mono text-xs text-muted md:hidden">{t.date}</p>
                <h3 className="text-xl font-semibold">{t.title}</h3>
                <p className="mb-3 mt-1 font-mono text-xs text-accent">{t.place}</p>
                <Bullets items={t.items} />
                {t.href ? (
                  <Link href={t.href} className="mt-3 inline-block font-mono text-xs text-structure underline decoration-accent underline-offset-4">
                    ↳ voir l&apos;étude de cas
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="formation" className="space-y-6">
        <Eyebrow>formation</Eyebrow>
        <h2 id="formation" className="sr-only">
          Formation
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[32px_32px_32px_8px] bg-structure p-8">
            <p className="font-mono text-xs text-bg/75">sept. 2025 → août 2027</p>
            <h3 className="mb-1.5 mt-2 text-2xl font-semibold text-bg">Master Commerce &amp; Distribution Connectés</h3>
            <p className="text-bg/85">IAE Lille · en alternance</p>
          </div>
          <div className="rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-8 shadow-glow">
            <p className="font-mono text-xs text-muted">2022 → 2025</p>
            <h3 className="mb-1.5 mt-2 text-2xl font-semibold">Bachelor Marketing</h3>
            <p>ISEG · marketing digital, négociation, études de marché</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="competences" className="space-y-8">
        <SectionTitle eyebrow="ce que je sais faire" title="Compétences, avec la preuve." id="competences" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(([t, d]) => (
            <div key={t} className="rounded-[28px_28px_28px_8px] border border-border bg-surface/80 p-6 shadow-glow">
              <h3 className="mb-2 text-lg font-semibold">{t}</h3>
              <p className="text-sm">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="labo" className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="le labo" title="Ce que je construis pour moi." id="labo" />
          <p className="max-w-sm text-[15px]">Des projets perso pour apprendre, tester des idées, et parce que c&apos;est fun.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {lab.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group flex flex-col overflow-hidden rounded-[28px_28px_28px_8px] border border-border bg-surface/80 shadow-glow transition motion-safe:hover:-translate-y-1"
            >
              {p.img ? (
                <Image src={p.img} alt={`Capture de ${p.name}`} width={1200} height={653} className="aspect-video h-auto w-full object-cover object-top" />
              ) : (
                <div className="flex aspect-video items-center justify-center bg-structure">
                  <span className="text-5xl font-bold text-bg">{p.name}</span>
                </div>
              )}
              <div className="flex flex-col gap-1.5 p-5">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="text-sm">{p.body}</p>
                <p className="font-mono text-[11px] text-accent">{p.stack}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="En dehors du boulot" className="flex flex-wrap items-center gap-6 rounded-[40px_40px_40px_10px] bg-accent/15 p-8 md:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-accent">/ en dehors du boulot</p>
        {["Manga", "Jeux vidéo", "Rap français"].map((i) => (
          <span key={i} className="flex items-center gap-6 text-2xl font-semibold text-structure md:text-3xl">
            {i}
            <span aria-hidden className="text-accent">
              ✶
            </span>
          </span>
        ))}
      </section>

      <section className="flex flex-wrap items-center justify-between gap-8 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/20 p-8 md:p-14">
        <div className="min-w-0 max-w-2xl">
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.035em] md:text-5xl">On travaille ensemble ?</h2>
          <p className="mt-4 text-lg text-text">Missions freelance ouvertes, réponse sous 24h.</p>
        </div>
        <Button href="/contact" size="lg" trackEvent="cta_click" trackParams={{ cta: "contact", location: "about_bottom" }}>
          Me contacter →
        </Button>
      </section>
    </div>
  );
}
