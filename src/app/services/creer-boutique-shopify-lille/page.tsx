import { SectionTitle, Steps } from "@/components/case/CaseKit";
import { AutresBesoins, BesoinHero, EnBref, Faq, FinalCta, PartiPris, PasPourToi, Signature } from "@/components/besoin/BesoinKit";
import { Choix, type Cas } from "@/components/besoin/Choix";
import { CoutBoutique } from "@/components/besoin/Calculs";
import { FilJsonLd, seo, ServiceJsonLd } from "@/lib/seo";


export const metadata = seo({
  title: "Créer une boutique Shopify à Lille : prix et étapes",
  description:
    "Créer ta boutique Shopify avec un freelance à Lille : dès 800 €, en 2 à 3 semaines. Prix, étapes et calcul de ce que Shopify te coûte par mois.",
  path: "/services/creer-boutique-shopify-lille"
});

const cas: Cas[] = [
  {
    label: "J'ai un magasin ou un atelier",
    title: "Ton magasin continue de tourner, le site prend le relais.",
    body: "Tes clients te connaissent déjà. Le site doit leur permettre de commander quand tu es fermé, sans te créer un deuxième métier.",
    plan: [
      "On met en ligne tes 20 à 30 meilleures ventes d'abord, pas tout le magasin",
      "Retrait en boutique et livraison, avec des règles simples",
      "Un seul stock à suivre, si ta caisse le permet : on le vérifie avant de signer"
    ],
    first: "Sors la liste de ce que tu vends le plus. C'est elle qui décide de la taille du projet.",
    price: "Création dès 800 €"
  },
  {
    label: "Je vends sur Instagram, Etsy ou les marchés",
    title: "Tu as déjà des clients. Il te manque un endroit à toi.",
    body: "Aujourd'hui, tes ventes dépendent d'une plateforme qui peut changer ses règles ou ses frais demain. Avec ta boutique, tu gardes tes clients et leurs adresses.",
    plan: [
      "Une boutique courte : accueil, produits, ton histoire, contact",
      "Le lien dans ta bio et sur tes emballages, pour ramener tes clients actuels",
      "Une newsletter prête, avec un mail de bienvenue et un mail de panier abandonné"
    ],
    first: "Garde Etsy ou Insta ouverts. On ajoute la boutique, on ne coupe rien.",
    price: "Pack boutique + newsletter + formation dès 1 400 €"
  },
  {
    label: "Je lance ma marque de zéro",
    title: "On fait petit, on fait propre, et on voit si ça prend.",
    body: "Le piège, c'est de passer six mois et tout ton budget sur un site avant la première vente. Mieux vaut une boutique simple en ligne, puis l'améliorer avec de vrais retours.",
    plan: [
      "Un thème Shopify existant, adapté à ta marque",
      "Quelques produits, mais des fiches qui répondent aux vraies questions",
      "Une session pour que tu saches tout modifier sans moi"
    ],
    first: "Fais valider ton produit par dix personnes qui ne sont pas de ta famille. Ensuite, on parle site.",
    price: "Création dès 800 €, formation à 200 € la session"
  }
];

const prep: [string, string][] = [
  ["Tes produits", "Nom, prix, poids, variantes. Un simple tableau suffit."],
  ["Tes photos", "Celles du téléphone peuvent suffire, avec une bonne lumière et le même fond."],
  ["Ton SIRET", "Il faut une structure pour encaisser. Si c'est en cours, on avance sur le reste."],
  ["Tes règles", "Livraison, retours, délais. Si tu hésites, on les pose ensemble."]
];

export default function CreerBoutiquePage() {
  return (
    <div className="space-y-24">
      <BesoinHero
        eyebrow="création de boutique · Lille & Hauts-de-France"
        title="Créer ta boutique Shopify à Lille,"
        accent="sans usine à gaz."
        lede="Tu as des produits, pas forcément l'envie de devenir informaticien. Je monte une boutique simple, à ton nom, et je te montre comment t'en servir."
        cta="Me parler de ton projet"
        location="creer_hero"
        facts={["dès 800 €", "2 à 3 semaines", "réponse sous 24h"]}
      >
        <CoutBoutique />
      </BesoinHero>

      <EnBref
        title="Créer une boutique Shopify, en bref"
        items={[
          ["Combien ça coûte ?", "À partir de 800 € pour la création, ou 1 400 € avec la newsletter et la formation. Shopify s'ajoute : 36 € par mois sur la formule Basic, 27 € si tu paies à l'année, plus 1,5 % et 0,25 € par paiement en carte européenne."],
          ["Combien de temps ?", "2 à 3 semaines pour une boutique simple, si tes produits et tes photos sont prêts."],
          ["À qui appartient la boutique ?", "À toi. Le compte Shopify, le nom de domaine et les accès sont à ton nom."],
          ["C'est pour qui ?", "Les commerçants, artisans et créateurs de Lille et des Hauts-de-France qui vendent déjà un peu. À distance ailleurs en France."]
        ]}
      />

      <section aria-labelledby="cas" className="space-y-8">
        <SectionTitle eyebrow="ton point de départ" title="Une boutique, ça dépend d'où tu pars." id="cas" />
        <Choix cas={cas} legend="Choisis ta situation" />
      </section>

      <PartiPris
        title="Ta boutique est à toi. Pas à moi, pas à une agence."
        items={[
          ["Tout est à ton nom", "Compte Shopify, nom de domaine, accès. Si on arrête de bosser ensemble, tu gardes tout et rien ne s'éteint."],
          ["Le moins d'abonnements possible", "Chaque app ajoutée, c'est une facture de plus tous les mois. Si Shopify sait le faire tout seul, on n'installe rien."],
          ["Tu sais t'en servir", "Changer un prix, ajouter un produit, lancer une promo : tu ne dois pas avoir besoin de moi pour ça."]
        ]}
      />

      <section aria-labelledby="etapes" className="space-y-8">
        <SectionTitle eyebrow="comment ça se passe" title="De l'idée à la première commande." id="etapes" />
        <Steps
          items={[
            ["On en parle", "30 minutes, en visio ou autour d'un café à Lille. Tu repars avec un avis, même si on ne travaille pas ensemble."],
            ["Tu reçois un devis", "Ce qui est compris, ce qui ne l'est pas, et le prix. Noir sur blanc."],
            ["Je construis", "Tu suis l'avancée sur une boutique de test, et tu dis ce qui ne va pas au fur et à mesure."],
            ["On ouvre", "Une vraie commande test de bout en bout, puis on met en ligne."]
          ]}
        />
      </section>

      <section aria-labelledby="prep" className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionTitle eyebrow="de ton côté" title="Quatre choses à préparer." id="prep" />
          <p className="mt-4">C&apos;est souvent là que se gagnent ou se perdent des semaines, plus que dans le code.</p>
        </div>
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {prep.map(([t, d]) => (
            <div key={t} className="border-t-[3px] border-accent pt-4">
              <dt className="text-xl font-semibold text-structure">{t}</dt>
              <dd className="mt-1.5 text-muted">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <PasPourToi
        title="Quand il vaut mieux attendre."
        line="Si tu te reconnais ici, garde ton argent. On en reparle quand ça aura changé."
        items={[
          "Tu n'as encore rien vendu à personne : teste d'abord sur un marché ou sur Insta.",
          "Tu veux juste une page avec tes horaires et ton adresse : une fiche Google bien remplie suffit.",
          "Tu comptes sur le site pour amener des clients tout seul : il faudra aussi en parler autour de toi."
        ]}
      />

      <Faq
        items={[
          ["Pourquoi Shopify et pas un site gratuit ?", "Parce que le paiement, la sécurité et les mises à jour sont gérés pour toi. Tu paies un abonnement, mais tu ne passes pas tes dimanches à réparer un plugin. Si un site plus simple te suffit, je te le dis."],
          ["800 €, ça comprend quoi ?", "Une boutique prête à vendre : accueil, collections, fiches produit, pages légales mises en place, paiement et livraison réglés. Le prix monte avec le nombre de produits et ce que tu veux de spécial. Tu le sais avant de commencer."],
          ["Tu écris les CGV et les mentions légales ?", "Je te donne la liste de ce qu'il faut et je les mets en place sur le site. Mais je ne suis pas juriste : le texte, tu le fais valider."],
          ["Tu fais aussi la pub Google ou Meta ?", "Ce n'est pas mon point fort, et je préfère le dire. On peut tester ensemble avec un petit budget, ou je te conseille de voir quelqu'un dont c'est le métier."],
          ["On peut se voir en vrai ?", "Oui, je suis à Lille. Pour une boutique ou un atelier, voir le lieu aide même beaucoup."]
        ]}
      />
      <Signature maj="28 décembre 2026" sources={[["tarifs Shopify", "https://www.shopify.com/fr/pricing"], ["relevé des tarifs France par La Fabrique du Net", "https://www.lafabriquedunet.fr/logiciels/tendances/shopify-prix-quels-tarifs-pour-creer-un-site-shopify"]]} />
      <AutresBesoins current="creer" />
      <FinalCta title="Tu vends quoi ?" line="Raconte-moi en trois lignes. Je te réponds sous 24h, avec un avis franc." cta="Écrire à Mathieu" location="creer_bottom" />
      <ServiceJsonLd name="Création de boutique Shopify à Lille" description="Créer ta boutique Shopify avec un freelance à Lille : dès 800 €, en 2 à 3 semaines. Prix, étapes et calcul de ce que Shopify te coûte par mois." path="/services/creer-boutique-shopify-lille" price={800} />
      <FilJsonLd pages={[["Services", "/services"], ["Créer une boutique", "/services/creer-boutique-shopify-lille"]]} />
    </div>
  );
}
