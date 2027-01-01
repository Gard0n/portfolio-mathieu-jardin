import type { Metadata } from "next";
import { MockupPreview } from "@/components/MockupPreview";
import { Squiggle } from "@/components/Squiggle";
import { TrackedLink } from "@/components/TrackedLink";
import { Bullets, Figure, SectionTitle, Steps } from "@/components/case/CaseKit";
import { siteContent } from "@/content/siteContent";

/* Page de présentation d'une maquette : hors menu, hors plan du site, non indexée. */

const title = "Une idée de refonte pour Les Graminades";
const description = "Une maquette à essayer sur ordinateur et téléphone, préparée par Mathieu Jardin.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, url: `${siteContent.site.url}/les-graminades/`, locale: "fr_FR", type: "website" },
  twitter: { card: "summary", title, description }
};

const mailto = `mailto:${siteContent.site.email}?subject=${encodeURIComponent("La boutique des Graminades")}`;

const constats = [
  {
    title: "Les farines arrivent tard sur téléphone",
    body: "Le logo passe sur le cadre des horaires, et le premier écran ne montre aucune farine. Un visiteur pressé peut repartir avant d'en voir une."
  },
  {
    title: "Chaque poids a sa propre fiche",
    body: "Le même pain revient en 2, 5 et 25 kg dans une longue liste sans filtre. Comparer les farines demande de la patience."
  },
  {
    title: "Le panier annonce une livraison gratuite",
    body: "Il l'affiche avant le choix du transporteur, alors que le port est payant. Un client peut abandonner en découvrant le vrai prix."
  }
];

export default function LesGraminadesPage() {
  return (
    <div className="space-y-24">
      <section className="reveal">
        <p className="mb-5 text-base font-semibold text-ink">Proposition pour Les Graminades, Francheville</p>
        <h1 className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-[-0.045em] md:text-7xl">
          Le même moulin, une boutique plus simple.
        </h1>
        <Squiggle className="mt-5 h-3 w-56 text-accent" />
        <p className="mt-6 max-w-2xl text-xl leading-relaxed">
          J&apos;ai préparé une première idée de refonte. Votre logo, vos trois familles de sacs et l&apos;histoire du moulin
          restent. C&apos;est la façon de choisir sa farine qui change.
        </p>
      </section>

      <section aria-labelledby="maquette" className="space-y-8">
        <h2 id="maquette" className="text-3xl font-semibold tracking-tight md:text-4xl">
          La maquette, à essayer
        </h2>
        <MockupPreview src="/maquettes/les-graminades.html" name="Les Graminades" />
        <p className="max-w-2xl text-sm">
          L&apos;accueil, le rayon des farines et la fiche du Pain de Campagne se visitent. C&apos;est une maquette, pas votre
          boutique : les textes et les prix viennent de votre site et restent à valider avec vous.
        </p>
      </section>

      <section
        aria-labelledby="idees"
        className="grid gap-10 rounded-[40px_40px_40px_10px] border border-border bg-surface/80 p-8 md:grid-cols-2 md:p-12"
      >
        <div>
          <h2 id="idees" className="text-3xl font-semibold tracking-tight md:text-4xl">
            Une farine, une fiche
          </h2>
          <p className="mt-4">
            On choisit d&apos;abord son pain, puis le poids du sac. La couleur des sacs sert de repère partout : rouge pour
            Alcime, vert pour Léonie, brun pour Grami&apos;Bio.
          </p>
        </div>
        <Bullets
          items={[
            "Le prix du sac, et ce que coûte la préparation pour un pain",
            "La recette calculée pour 1 à 4 pains",
            "Des filtres par envie : tous les jours, graines, brioche et pizza, bio",
            "Le retrait au moulin et la livraison annoncés avant de commander",
            "Les horaires sur chaque page, sans gêner la lecture"
          ]}
        />
      </section>

      <section aria-labelledby="constats" className="grid gap-12 md:grid-cols-[1.3fr_0.7fr] md:items-start">
        <div className="min-w-0">
          <h2 id="constats" className="text-3xl font-semibold tracking-tight md:text-4xl">
            Ce que j&apos;ai remarqué sur le site actuel
          </h2>
          <dl className="mt-8">
            {constats.map((c) => (
              <div key={c.title} className="border-t border-border py-6">
                <dt className="text-xl font-semibold text-structure">{c.title}</dt>
                <dd className="mt-2 max-w-xl leading-relaxed text-muted">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Figure
          className="mx-auto w-full max-w-[340px]"
          shot={{
            src: "/maquettes/les-graminades/site-actuel.webp",
            alt: "L'accueil actuel des Graminades sur téléphone : le logo recouvre le bas du cadre des horaires.",
            width: 390,
            height: 664,
            caption: "les-graminades.com sur téléphone, janvier 2027"
          }}
        />
      </section>

      <section aria-labelledby="technique" className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 id="technique" className="text-3xl font-semibold tracking-tight md:text-4xl">
            Vous gardez votre boutique PrestaShop
          </h2>
          <p className="mt-4">
            Seuls l&apos;habillage et le classement des produits changent. Tout se prépare sur une copie, et la boutique
            continue de vendre pendant ce temps.
          </p>
        </div>
        <Bullets
          items={[
            "Vos produits, vos commandes et les comptes clients restent en place",
            "Les points de fidélité aussi",
            "Les anciennes adresses renvoient vers les nouvelles, pour Google et vos habitués",
            "Les images sont allégées, pour un affichage plus rapide"
          ]}
        />
      </section>

      <section aria-labelledby="suite" className="space-y-8">
        <SectionTitle eyebrow="et ensuite ?" title="Si l'idée vous plaît" id="suite" />
        <Steps
          items={[
            ["On en parle", "Ce que vous gardez, ce que vous changez, et ce qui vous prend du temps aujourd'hui."],
            ["Vous validez", "Le contenu, le prix et le délai, par écrit avant de commencer."],
            ["Je m'en occupe", "Je monte la nouvelle version à part, on la teste ensemble, puis on bascule."]
          ]}
        />
      </section>

      <section className="flex flex-wrap items-center justify-between gap-8 rounded-[40px_40px_40px_10px] bg-structure p-8 md:p-14">
        <div className="min-w-0 max-w-2xl">
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.035em] text-bg md:text-5xl">Qu&apos;en pensez-vous ?</h2>
          <p className="mt-4 text-lg text-bg/85">
            Dites-moi ce qui vous plaît, ce qui manque et ce que vous ne voulez surtout pas changer. Vous pouvez m&apos;écrire à{" "}
            {siteContent.site.email}.
          </p>
        </div>
        <TrackedLink
          href={mailto}
          event="cta_click"
          eventParams={{ cta: "ecrire", location: "les_graminades" }}
          className="rounded-full bg-bg px-8 py-4 text-lg font-semibold text-structure transition hover:opacity-90"
        >
          M&apos;écrire
        </TrackedLink>
      </section>
    </div>
  );
}
