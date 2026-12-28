import Link from "next/link";
import { Loop, SectionTitle } from "@/components/case/CaseKit";
import { AutresBesoins, BesoinHero, EnBref, Faq, FinalCta, PartiPris, PasPourToi, Signature } from "@/components/besoin/BesoinKit";
import { Choix, type Cas } from "@/components/besoin/Choix";
import { UneDePlus } from "@/components/besoin/Calculs";
import { FilJsonLd, seo, ServiceJsonLd } from "@/lib/seo";


export const metadata = seo({
  title: "Boutique Shopify qui ne vend pas : quoi faire",
  description:
    "Ta boutique Shopify ne vend pas assez ? Les 4 blocages les plus courants, quoi faire pour chacun, et l'aide d'un freelance à Lille dès 300 €.",
  path: "/services/ameliorer-boutique-shopify"
});

const cas: Cas[] = [
  {
    label: "Personne ne vient",
    title: "La boutique n'est pas cassée. Elle est invisible.",
    body: "Refaire le design ne changera rien si dix personnes passent par semaine. Il faut d'abord que les bonnes personnes te trouvent.",
    plan: [
      "Des titres et des textes avec les mots que tes clients tapent vraiment",
      "Des collections pensées comme des réponses, pas comme des rayons",
      "Tes clients actuels d'abord : newsletter, réseaux, emballages, magasin"
    ],
    first: "Tape ton produit et ta ville dans Google, en navigation privée. Note qui sort à ta place.",
    price: "Audit dès 300 €"
  },
  {
    label: "Ils regardent, puis ils partent",
    title: "Il leur manque une réponse, et ils ne vont pas te la demander.",
    body: "La taille, la matière, l'entretien, le délai. En magasin, tu le dis en deux secondes. En ligne, si ce n'est pas écrit, le client ferme l'onglet.",
    plan: [
      "Tes 5 fiches les plus vues, reprises à fond",
      "Les réponses aux questions que tu reçois tous les jours, au bon endroit",
      "Des photos en situation, pas seulement sur fond blanc"
    ],
    first: "Relis tes dix derniers messages clients. Chaque question devrait déjà avoir sa réponse sur la fiche.",
    price: "Audit dès 300 €, puis on répare"
  },
  {
    label: "Ils remplissent le panier, sans payer",
    title: "Ils voulaient acheter. Quelque chose les a refroidis.",
    body: "Souvent, c'est une surprise : des frais de port découverts à la fin, un délai flou, un moyen de paiement qui manque, un bug sur téléphone.",
    plan: [
      "Le prix et le délai de livraison annoncés dès la fiche produit",
      "Un parcours de paiement testé en vrai, sur plusieurs téléphones",
      "Un mail automatique pour ceux qui laissent leur panier"
    ],
    first: "Commande chez toi, sur ton téléphone, jusqu'au bout. Tu vas trouver au moins un truc.",
    price: "Audit dès 300 €, puis on répare"
  },
  {
    label: "Ils achètent une fois, et c'est tout",
    title: "Le plus dur est fait. Il manque juste une raison de revenir.",
    body: "Un client content qui n'entend plus parler de toi finit par oublier ton nom. Pas besoin de le harceler, juste d'exister.",
    plan: [
      "Un mail après l'achat, utile avant d'être commercial",
      "Une newsletter à un rythme que tu peux tenir",
      "Une raison de revenir adaptée à ce que tu vends : recharge, nouveauté, saison"
    ],
    first: "Regarde combien de tes clients ont commandé deux fois. C'est ton point de départ.",
    price: "Newsletter & emailing dès 600 €"
  }
];

const formules = [
  {
    name: "Je regarde",
    offer: "Audit",
    price: "dès 300 €",
    body: "Je passe ta boutique au peigne fin et tu reçois une liste classée : quoi faire, dans quel ordre, et pourquoi. Avec une heure pour en parler.",
    good: "Pour toi si tu veux y voir clair, ou le faire toi-même."
  },
  {
    name: "Je m'en occupe",
    offer: "Suivi mensuel",
    price: "dès 500 €/mois",
    body: "Un chantier à la fois, chaque mois, avec un point sur les chiffres. Le nombre d'heures se décide ensemble.",
    good: "Pour toi si la boutique tourne et que personne n'a le temps."
  },
  {
    name: "Je te montre",
    offer: "Formation",
    price: "200 €/session",
    body: "On travaille sur ta boutique, pas sur un exemple. Tu repars avec des choses faites et de quoi continuer seul.",
    good: "Pour toi si tu as du temps et envie de comprendre."
  }
];

export default function AmeliorerPage() {
  return (
    <div className="space-y-24">
      <BesoinHero
        eyebrow="amélioration · boutique existante"
        title="Ta boutique Shopify ne vend pas assez ?"
        accent="On cherche pourquoi."
        lede="Pas besoin de tout refaire. Souvent, deux ou trois choses bloquent. On les trouve, on les répare dans le bon ordre, et on regarde si ça bouge."
        cta="Montrer ma boutique"
        location="ameliorer_hero"
        facts={["audit dès 300 €", "sans refonte", "réponse sous 24h"]}
      >
        <UneDePlus />
      </BesoinHero>

      <EnBref
        title="Une boutique qui ne vend pas, en bref"
        items={[
          ["Par où commencer ?", "Regarde où tu perds les gens : ils ne viennent pas, ils partent de la fiche produit, ils abandonnent au paiement ou ils ne reviennent jamais. Chaque cas a sa réponse."],
          ["Faut-il refaire le site ?", "Rarement en premier. Corrige d'abord ce qui bloque l'achat : livraison annoncée trop tard, fiches incomplètes, paiement jamais testé sur téléphone."],
          ["Combien coûte un audit ?", "À partir de 300 €, avec une liste classée par priorité et une heure pour en parler. Le suivi démarre à 500 € par mois."],
          ["Et sans payer ?", "Le diagnostic en ligne est gratuit : 10 questions, 3 priorités et une action à faire seul pour chacune."]
        ]}
      />

      <section aria-labelledby="cas" className="space-y-8">
        <SectionTitle eyebrow="où ça coince" title="Laquelle de ces phrases te ressemble ?" id="cas" />
        <Choix cas={cas} legend="Choisis ce qui te ressemble" planLabel="Ce qu'on ferait" firstLabel="À faire ce soir, sans moi" />
        <p className="text-lg">
          Tu ne sais pas laquelle choisir ?{" "}
          <Link href="/diagnostic" className="font-semibold text-structure underline decoration-accent decoration-2 underline-offset-4">
            Le diagnostic te donne tes 3 priorités en 3 minutes
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="formules" className="space-y-8">
        <SectionTitle eyebrow="trois façons de faire" title="Tu choisis combien tu me laisses faire." id="formules" />
        <div className="grid gap-6 lg:grid-cols-3">
          {formules.map((f) => (
            <article key={f.name} className="flex flex-col gap-4 rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-7 shadow-glow">
              <h3 className="text-3xl font-bold tracking-[-0.03em]">{f.name}</h3>
              <p className="text-lg font-bold text-ink">
                {f.offer} · {f.price}
              </p>
              <p>{f.body}</p>
              <p className="mt-auto border-t border-dashed border-border pt-4 font-semibold text-structure">{f.good}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="methode" className="space-y-8 rounded-[40px_40px_40px_10px] border border-border bg-surface/80 p-8 shadow-glow md:p-12">
        <SectionTitle eyebrow="la méthode" title="Une brique à la fois." id="methode" />
        <Loop
          items={[
            ["Regarder", "Tes chiffres, tes avis, tes messages clients."],
            ["Choisir", "Un seul chantier, celui qui pèse le plus."],
            ["Réparer", "Sur une copie du thème, jamais en direct."],
            ["Mesurer", "Si ça ne bouge pas, on le dit et on change."]
          ]}
        />
        <p className="max-w-3xl">
          C&apos;est comme ça que j&apos;ai travaillé pendant un an sur la boutique d&apos;Animaux Vie &amp; Santé, en alternance : +49 % de commandes sur
          janvier-novembre 2026 face à 2025, avec l&apos;équipe. Et un panier moyen qui a baissé, parce que tout ne monte pas toujours.{" "}
          <Link href="/etudes-de-cas/un-an-sur-shopify-avs" className="font-semibold text-structure underline decoration-accent decoration-2 underline-offset-4">
            Tout est dans l&apos;étude de cas
          </Link>
          .
        </p>
      </section>

      <PartiPris
        title="Une boutique, ça ne se livre pas. Ça s'entretient."
        items={[
          ["Les chiffres avant les goûts", "Que je trouve ton bouton moche n'a aucun intérêt. Ce qui compte, c'est si tes clients cliquent dessus."],
          ["On enlève avant d'ajouter", "Une pop-up de moins, une app de moins, une étape de moins. C'est souvent gratuit et ça se sent tout de suite."],
          ["Tu sais ce que j'ai fait", "Chaque changement est noté : quoi, quand, pourquoi. Si tu veux continuer sans moi, tu as tout."]
        ]}
      />

      <PasPourToi
        title="Quand je ne peux pas t'aider."
        line="Une meilleure boutique ne règle pas tout. Mieux vaut le savoir avant de payer."
        items={[
          "Tu veux doubler tes ventes le mois prochain : je ne sais pas faire, et je me méfierais de qui te le promet.",
          "Tu perds de l'argent sur chaque commande : vendre plus empirerait les choses. On regarde d'abord tes prix.",
          "Tu cherches un expert Google Ads ou Meta Ads : ce n'est pas mon métier."
        ]}
      />

      <Faq
        items={[
          ["Tu garantis un résultat ?", "Non. Je garantis un travail expliqué, dans un ordre logique, et des chiffres regardés honnêtement. Personne ne peut promettre des ventes à ta place."],
          ["Il faut beaucoup de trafic pour que ça vaille le coup ?", "Pour mesurer finement, oui. Avec peu de visites, on ne fait pas de tests compliqués : on corrige ce qui bloque clairement et on va chercher du monde."],
          ["Tu travailles sur autre chose que Shopify ?", "L'audit, oui : les clients hésitent pour les mêmes raisons partout. Pour les modifications, Shopify est mon terrain."],
          ["De quels accès tu as besoin ?", "Un accès collaborateur, que tu peux couper quand tu veux. Pas de mot de passe envoyé par message."],
          ["Je m'engage pour combien de temps ?", "L'audit, c'est une fois. Le suivi se décide au mois."]
        ]}
      />
      <Signature maj="28 décembre 2026" sources={[["mon étude de cas sur un an de boutique", "https://grdn.fr/etudes-de-cas/un-an-sur-shopify-avs/"], ["aide Shopify sur les paiements abandonnés", "https://help.shopify.com/fr/manual/orders/abandoned-checkouts"]]} />
      <AutresBesoins current="ameliorer" />
      <FinalCta title="Montre-moi ta boutique." line="Envoie l'adresse et ce qui t'embête. Je te réponds sous 24h, franchement." cta="Écrire à Mathieu" location="ameliorer_bottom" />
      <ServiceJsonLd name="Audit et amélioration de boutique Shopify" description="Ta boutique Shopify ne vend pas assez ? Les 4 blocages les plus courants, quoi faire pour chacun, et l'aide d'un freelance à Lille dès 300 €." path="/services/ameliorer-boutique-shopify" price={300} />
      <FilJsonLd pages={[["Services", "/services"], ["Améliorer une boutique", "/services/ameliorer-boutique-shopify"]]} />
    </div>
  );
}
