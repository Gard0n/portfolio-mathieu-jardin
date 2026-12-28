import { AppCase } from "@/components/case/AppCase";
import { Figure, Steps } from "@/components/case/CaseKit";
import { EtudeJsonLd, FilJsonLd, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Bonus : app Shopify de cadeau automatique",
  description:
    "Étude de cas d'une app Shopify qui ajoute un cadeau au panier selon des règles. Environ 200 cadeaux distribués, sans oubli ni ajout à la main.",
  path: "/etudes-de-cas/grdn-bonus",
  article: { publie: "2026-12-10", modifie: "2026-12-10" }
});

function Chip({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md bg-bg/15 px-2 py-0.5">{children}</span>;
}

const rule = (
  <div
    role="img"
    aria-label="Exemple de règle : si le panier atteint un montant et contient une collection, alors un cadeau gratuit est ajouté"
    className="rounded-[32px_32px_32px_8px] bg-structure p-8 font-mono text-[15px] leading-[2] text-bg shadow-[16px_16px_0_var(--accent)]"
  >
    <div><span className="font-bold text-bg underline decoration-accent decoration-2 underline-offset-4">SI</span>&nbsp;&nbsp;&nbsp; panier ≥ <Chip>[montant]</Chip></div>
    <div><span className="font-bold text-bg underline decoration-accent decoration-2 underline-offset-4">ET</span>&nbsp;&nbsp;&nbsp; contient <Chip>[collection]</Chip></div>
    <div><span className="font-bold text-bg underline decoration-accent decoration-2 underline-offset-4">OU</span>&nbsp;&nbsp;&nbsp; a déjà acheté <Chip>[catégorie]</Chip></div>
    <div className="mt-3 border-t border-dashed border-bg/30 pt-3">
      <span className="font-bold text-bg underline decoration-accent decoration-2 underline-offset-4">ALORS</span> → ajoute{" "}
      <span className="rounded-md bg-bg px-2 py-0.5 font-bold text-structure">cadeau · 0,00 €</span>
    </div>
  </div>
);

export default function BonusCaseStudy() {
  return (
    <>
    <AppCase
      num="03"
      name="Bonus"
      hook="Le bon cadeau, au bon moment, sans y penser."
      lede="Une app Shopify qui ajoute automatiquement un produit offert au panier, selon des règles que le marchand règle lui-même."
      tone="surface"
      heroVisual={rule}
      fiche={[
        ["Contexte", "Besoin réel sur la boutique Animaux Vie & Santé"],
        ["Cadre", "Alternance chez Animaux Vie & Santé"],
        ["Rôle", "Conception, dev et mise en production"]
      ]}
      stack={["Shopify", "App Shopify", "Backend Railway"]}
      problemTitle="Chaque promo cadeau demandait du dev."
      problem="Chez AVS, les goodies (gobelet doseur, sacs à crottes) étaient ajoutés à la main ou par tag : oublis, doublons, et même un goodie payé par une cliente. Chaque nouvelle règle repassait par le dev, et personne ne savait vraiment ce qui avait été offert."
      howTitle="Trois temps, zéro ligne de code pour le marchand."
      how={
        <div className="grid items-center gap-10 md:grid-cols-[1.3fr_0.7fr]">
          <Steps
            items={[
              ["Tu poses la règle", "Montant, produits, collections ou historique d'achat. Depuis l'admin, sans code."],
              ["Le client remplit son panier", "L'app vérifie la règle à chaque changement."],
              ["Le cadeau s'ajoute tout seul", "Gratuit, visible jusqu'au paiement, et tracé jusqu'à la commande."]
            ]}
          />
          <div className="mx-auto w-full max-w-[300px]">
            <Figure
              shot={{
                src: "/etudes/panier-drawer.jpg",
                width: 459,
                height: 840,
                alt: "Panier AVS : le cadeau offert apparaît dans Vos cadeaux, avec la possibilité de le retirer",
                caption: "Dans le panier : « Vos cadeaux », offert et retirable."
              }}
              shadow="structure"
            />
          </div>
        </div>
      }
      features={[
        ["Règles combinables", "Montant du panier, produits ou collections achetés, historique d'achat. Avec priorité entre règles et plafond par règle."],
        ["Ajout automatique", "Le cadeau arrive dans le panier sans action du client ni configuration technique."],
        ["Statistiques par règle", "Cadeaux distribués, valeur, remplacements et retraits, sur 7, 30 ou 90 jours. Le nom de la règle suit jusqu'à la commande."]
      ]}
      resultsTitle="En service sur la boutique AVS depuis l'été 2026."
      resultsNote="Source : statistiques de l'app. App migrée sur le compte AVS début déc. 2026."
      results={[
        { value: "~200", label: "cadeaux distribués automatiquement" },
        { value: "2", label: "règles actives, 2 produits offerts" },
        { value: "1 fois", label: "par client, selon son historique d'achat" },
        { value: "~316 000", label: "lignes d'historique d'achat prises en compte" }
      ]}
      quotes={[
        "Un marchand doit pouvoir changer une promo sans appeler un dev.",
        "Si on ne trace pas ce qu'on offre, on ne sait pas ce que ça rapporte."
      ]}
      next={{ href: "/etudes-de-cas/grdn-match", label: "Étude suivante", num: "04", title: "Match : un cross-sell qui a du sens" }}
    />
      <EtudeJsonLd
        titre="Bonus : app Shopify de cadeau automatique"
        description="Étude de cas d'une app Shopify qui ajoute un cadeau au panier selon des règles. Environ 200 cadeaux distribués, sans oubli ni ajout à la main."
        path="/etudes-de-cas/grdn-bonus"
        publie="2026-12-10"
        modifie="2026-12-10"
        image="/etudes/checkout-match-bonus.jpg"
      />
      <FilJsonLd pages={[["Études de cas", "/etudes-de-cas"], ["Bonus : app Shopify de cadeau automatique", "/etudes-de-cas/grdn-bonus"]]} />
    </>
  );
}
