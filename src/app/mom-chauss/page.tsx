import type { Metadata } from "next";
import { MockupPreview } from "@/components/MockupPreview";
import { Squiggle } from "@/components/Squiggle";
import { TrackedLink } from "@/components/TrackedLink";
import { Bullets, Figure, SectionTitle, Steps } from "@/components/case/CaseKit";
import { siteContent } from "@/content/siteContent";

/* Page envoyée par e-mail à un prospect : hors menu, hors plan du site, non indexée. */

const title = "Une idée de site pour Mom'Chauss'";
const description = "Une maquette à regarder sur ordinateur et téléphone, préparée par Mathieu Jardin.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, url: `${siteContent.site.url}/mom-chauss/`, locale: "fr_FR", type: "website" },
  twitter: { card: "summary", title, description }
};

const mailto = `mailto:${siteContent.site.email}?subject=${encodeURIComponent("Le site de Mom'Chauss'")}`;

const constats = [
  {
    title: "L'adresse n'est pas sécurisée",
    body: "Le site s'ouvre en http. Chrome peut afficher un avertissement avant la première page, et un parent peut faire demi-tour."
  },
  {
    title: "L'accueil est coupé sur téléphone",
    body: "L'offre dépasse à droite de l'écran. On ne voit ni l'adresse, ni le numéro pour vous appeler."
  },
  {
    title: "Les horaires ne concordent pas",
    body: "Ceux du site et ceux de Pages Jaunes sont différents. Quelqu'un peut se déplacer et trouver porte close."
  }
];

export default function MomChaussPage() {
  return (
    <div className="space-y-24">
      <section className="reveal">
        <p className="mb-5 text-base font-semibold text-ink">Proposition pour Mom&apos;Chauss&apos;, Amiens</p>
        <h1 className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-[-0.045em] md:text-7xl">
          Votre magasin mérite un site qui lui ressemble.
        </h1>
        <Squiggle className="mt-5 h-3 w-56 text-accent" />
        <p className="mt-6 max-w-2xl text-xl leading-relaxed">
          Je suis Mathieu, développeur e-commerce à Lille. J&apos;ai préparé une première idée, avec votre logo, vos couleurs
          et vos conseils sur le pied de l&apos;enfant. Rien n&apos;est figé, tout se discute.
        </p>
      </section>

      <section aria-labelledby="maquette" className="space-y-8">
        <h2 id="maquette" className="text-3xl font-semibold tracking-tight md:text-4xl">
          La maquette, à faire défiler
        </h2>
        <MockupPreview src="/maquettes/mom-chauss.html" name="Mom'Chauss'" />
        <p className="max-w-2xl text-sm">
          C&apos;est une maquette, pas votre site officiel. Les horaires et les marques sont à vérifier avec vous, et une photo
          du magasin prendra la place du cadre vide.
        </p>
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
          <p className="border-t border-border pt-6 text-text">
            Si vous préférez garder votre site et corriger seulement ces trois points, je vous explique comment faire.
          </p>
        </div>
        <Figure
          className="mx-auto w-full max-w-[340px]"
          shot={{
            src: "/maquettes/mom-chauss-site-actuel.jpg",
            alt: "L'accueil actuel de momchauss.fr sur téléphone : l'offre de bienvenue est coupée à droite.",
            width: 780,
            height: 900,
            caption: "momchauss.fr sur téléphone, décembre 2026"
          }}
        />
      </section>

      <section
        aria-labelledby="contenu-site"
        className="grid gap-10 rounded-[40px_40px_40px_10px] border border-border bg-surface/80 p-8 md:grid-cols-2 md:p-12"
      >
        <div>
          <h2 id="contenu-site" className="text-3xl font-semibold tracking-tight md:text-4xl">
            Une seule page, l&apos;essentiel dessus
          </h2>
          <p className="mt-4">
            Pas de boutique en ligne : des chaussures d&apos;enfant s&apos;essaient. Le site sert à vous trouver, à vous appeler
            et à venir au bon moment.
          </p>
          <p className="mt-4 font-semibold text-text">
            Le budget reste petit, adapté à un magasin comme le vôtre. Les tarifs affichés ailleurs sur ce site concernent des
            boutiques en ligne, pas ce projet.
          </p>
        </div>
        <Bullets
          items={[
            "Vos horaires et l'accès au magasin",
            "Un bouton pour appeler, toujours visible sur téléphone",
            "Les marques que vous avez en rayon",
            "Vos conseils sur le pied de l'enfant",
            "Une adresse sécurisée, et toujours momchauss.fr"
          ]}
        />
      </section>

      <section aria-labelledby="suite" className="space-y-8">
        <SectionTitle eyebrow="et ensuite ?" title="Si l'idée vous plaît" id="suite" />
        <Steps
          items={[
            ["On en parle", "Par téléphone, ou au magasin si vous préférez."],
            ["Vous validez", "Le contenu, le prix et le délai, par écrit avant de commencer."],
            ["Je m'en occupe", "Je mets le site en ligne et je vous montre comment il marche."]
          ]}
        />
      </section>

      <section className="flex flex-wrap items-center justify-between gap-8 rounded-[40px_40px_40px_10px] bg-structure p-8 md:p-14">
        <div className="min-w-0 max-w-2xl">
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.035em] text-bg md:text-5xl">Qu&apos;en pensez-vous ?</h2>
          <p className="mt-4 text-lg text-bg/85">
            Un mot suffit, même pour me dire que ce n&apos;est pas le moment. Vous pouvez aussi répondre directement à mon
            e-mail, ou écrire à {siteContent.site.email}.
          </p>
        </div>
        <TrackedLink
          href={mailto}
          event="cta_click"
          eventParams={{ cta: "ecrire", location: "mom_chauss" }}
          className="rounded-full bg-bg px-8 py-4 text-lg font-semibold text-structure transition hover:opacity-90"
        >
          M&apos;écrire
        </TrackedLink>
      </section>
    </div>
  );
}
