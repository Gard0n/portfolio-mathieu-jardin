import Image from "next/image";
import { Squiggle } from "@/components/Squiggle";
import { Button } from "@/components/Button";
import { cn } from "@/lib/utils";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "Le labo : mes projets perso",
  description:
    "Les projets perso de Mathieu Jardin, construits pour un vrai besoin et testés pour de vrai : Nexus, Bullet Journal et GRDN Music.",
  path: "/labo"
});

const principles = [
  ["Un vrai besoin d'abord", "Chaque projet part d'un problème que j'ai moi-même. Pas d'exercice pour l'exercice."],
  ["Testé pour de vrai", "Je m'en sers avant de juger si l'idée tient. Certaines tiennent, d'autres non, et c'est ok."],
  ["Le plus léger possible", "Pas de compte quand on peut s'en passer, pas de pub, et mes données restent à moi."]
];

const projects = [
  {
    n: "01",
    name: "Nexus",
    status: "projet perso",
    img: "/site/nexus.jpg",
    idea: "Un seul endroit pour tout ce que je regarde, lis, joue et écoute.",
    problem:
      "Films sur une appli, livres sur une autre, jeux et musique nulle part. Impossible d'avoir une vue d'ensemble de ce que je consomme vraiment.",
    how: [
      "Une recherche unique branchée sur 4 sources (films et séries, livres, jeux, musique)",
      "Un journal avec notes, tags, dates et statut",
      "Une wishlist, un top 10 et un « ADN culturel » en graphiques"
    ],
    learn: "Brancher 4 sources qui ne parlent pas pareil, ça s'organise avant de coder.",
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    tone: "surface" as const
  },
  {
    n: "02",
    name: "Bullet Journal",
    status: "projet perso · v2.13",
    img: "/site/bullet.jpg",
    idea: "Un bullet journal numérique, sans compte et sans tracking.",
    problem:
      "Les applis d'organisation sont soit trop lourdes, soit elles veulent un compte et mes données. Je voulais l'esprit du carnet papier, en plus pratique.",
    how: [
      "Un daily log en entrées rapides, avec tags",
      "Un suivi d'habitudes qui montre la régularité",
      "Projets, tâches, et des bilans chaque semaine et chaque mois"
    ],
    learn: "Se servir de son propre outil, c'est le meilleur test qui existe.",
    stack: ["JavaScript", "PWA", "100 % local"],
    tone: "accent" as const
  },
  {
    n: "03",
    name: "GRDN Music",
    status: "projet perso · v0.2 · Android",
    img: null,
    idea: "Un lecteur de musique Android pour écouter et ranger ma propre bibliothèque.",
    problem:
      "Je voulais une appli qui me convienne vraiment, pas un outil bridé par un abonnement. Et surtout avoir ma musique, pas juste un accès à un catalogue.",
    how: [
      "Elle lit la musique stockée sur le téléphone : paroles synchronisées, égaliseur 10 bandes, fondu enchaîné, minuteur de sommeil et Android Auto",
      "Elle range la bibliothèque toute seule : infos d'albums vérifiées, albums manquants ou incomplets signalés, nouveaux fichiers repérés",
      "On peut ajouter de la musique directement depuis l'appli, en cherchant un artiste ou un album"
    ],
    learn: "Avancer par petites étapes validées, avec des tests à chaque build, plutôt que tout coder d'un coup.",
    stack: ["Kotlin", "Jetpack Compose", "Media3", "Room"],
    tone: "surface" as const
  }
];

const bars = [38, 64, 92, 70, 48, 80, 100, 58, 74, 42];

function PlayerVisual() {
  return (
    <div
      aria-hidden
      className="flex aspect-[16/10] w-full flex-col justify-between rounded-[24px_24px_24px_6px] border border-border bg-structure p-7 text-bg shadow-[16px_16px_0_var(--accent)]"
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] opacity-70">
        <span>bibliothèque locale</span>
        <span>10 bandes</span>
      </div>
      <div className="flex h-1/2 items-end gap-2">
        {bars.map((h, k) => (
          <span key={k} className="flex-1 rounded-t-md bg-accent" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="space-y-2">
        <div className="h-1.5 w-full rounded-full bg-bg/20">
          <div className="h-1.5 w-2/5 rounded-full bg-bg" />
        </div>
        <div className="flex justify-between font-mono text-[11px] opacity-70">
          <span>1:42</span>
          <span>4:05</span>
        </div>
      </div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 font-mono text-xs uppercase tracking-[0.06em] text-ink">/ {children}</p>;
}

export default function LabPage() {
  return (
    <div className="space-y-16">
      <section className="reveal grid gap-10 md:grid-cols-[1.6fr_0.8fr] md:items-end">
        <div className="min-w-0">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-ink">/ le labo · projets perso</p>
          <h1 className="text-5xl font-bold leading-[0.92] tracking-[-0.045em] md:text-8xl">
            Des idées,
            <br />
            <span className="text-accent-hover">testées pour de vrai.</span>
          </h1>
          <Squiggle className="mt-5 h-3 w-56 text-accent" />
        </div>
        <p className="text-lg text-text">
          Ici, je construis pour moi : des outils et des idées que je veux tester. Chaque projet part d&apos;un besoin perso, et
          c&apos;est en m&apos;en servant que je vois si l&apos;idée tient.
        </p>
      </section>

      <section aria-label="Principes" className="grid gap-8 border-y border-border py-9 md:grid-cols-3">
        {principles.map(([t, d]) => (
          <div key={t} className="flex gap-4">
            <span aria-hidden className="text-4xl font-bold leading-[0.9] text-accent">
              ✶
            </span>
            <div>
              <h2 className="mb-1.5 text-xl font-semibold">{t}</h2>
              <p className="text-[15px]">{d}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="space-y-10">
        {projects.map((p, i) => (
          <article
            key={p.name}
            className={cn(
              "grid items-start gap-12 rounded-[40px_40px_40px_10px] p-8 md:grid-cols-2 md:p-12",
              p.tone === "surface" ? "border border-border bg-surface/80 shadow-glow" : "bg-accent/15"
            )}
          >
            <div className={cn("min-w-0 space-y-3", i % 2 === 1 && "md:order-2")}>
              <div className="flex flex-wrap items-center gap-4">
                <span aria-hidden className="text-8xl font-bold leading-[0.75] text-transparent [-webkit-text-stroke:2px_var(--structure)]">
                  {p.n}
                </span>
                <div>
                  <p className="text-2xl font-bold text-structure">{p.name}</p>
                  <p className="mt-1 font-mono text-[11px] text-muted">{p.status}</p>
                </div>
              </div>
              <Label>l&apos;idée</Label>
              <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-4xl">{p.idea}</h2>
              <Label>pourquoi</Label>
              <p className="text-lg text-text">{p.problem}</p>
              <Label>comment ça marche</Label>
              <ol className="space-y-2.5 text-base text-text">
                {p.how.map((h, k) => (
                  <li key={h} className="flex gap-3">
                    <span className="shrink-0 pt-0.5 font-mono text-sm text-ink">0{k + 1}</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className={cn("min-w-0 space-y-6", i % 2 === 1 && "md:order-1")}>
              <div className="pb-4 pr-4">
                {p.img ? (
                <Image
                  src={p.img}
                  alt={`Capture de ${p.name}`}
                  width={1200}
                  height={653}
                  className={cn(
                    "aspect-[16/10] h-auto w-full rounded-[24px_24px_24px_6px] border border-border object-cover object-top",
                    p.tone === "accent" ? "shadow-[16px_16px_0_var(--structure)]" : "shadow-[16px_16px_0_var(--accent)]"
                  )}
                />
                ) : (
                  <PlayerVisual />
                )}
              </div>
              <blockquote className="m-0 border-l-[3px] border-accent pl-5 text-xl leading-snug text-structure">« {p.learn} »</blockquote>
              <div className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-lg bg-structure/10 px-2.5 py-1 font-mono text-[11px] text-structure">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="flex flex-wrap items-center justify-between gap-8 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/20 p-8 md:p-14">
        <div className="min-w-0 max-w-2xl">
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.035em] md:text-5xl">Une idée d&apos;outil pour ta boutique ?</h2>
          <p className="mt-4 text-lg text-text">C&apos;est exactement ce que je fais en sur mesure.</p>
        </div>
        <Button href="/services/app-sur-mesure" size="lg" trackEvent="cta_click" trackParams={{ cta: "app_sur_mesure", location: "labo_bottom" }}>
          Voir l&apos;app sur mesure →
        </Button>
      </section>
    </div>
  );
}
