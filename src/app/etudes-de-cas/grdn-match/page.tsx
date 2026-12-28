import { AppCase } from "@/components/case/AppCase";
import { Figure, Steps } from "@/components/case/CaseKit";
import { cn } from "@/lib/utils";
import { EtudeJsonLd, FilJsonLd, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Match : app de cross-sell Shopify sur mesure",
  description:
    "Étude de cas d'une app de cross-sell Shopify qui recommande les bons produits au panier et au checkout, à partir des métafields. +8 % de CA.",
  path: "/etudes-de-cas/grdn-match",
  article: { publie: "2026-12-10", modifie: "2026-12-10" }
});

const candidates = [
  { name: "Propolis en Spray", width: 92, top: true },
  { name: "Produit B", width: 64, top: false },
  { name: "Produit C", width: 38, top: false }
];

const score = (
  <div
    role="img"
    aria-label="Principe du scoring : chaque produit candidat reçoit un score, le meilleur est affiché"
    className="space-y-4 rounded-[32px_32px_32px_8px] border border-border bg-surface p-7 shadow-[16px_16px_0_var(--structure)]"
  >
    <p className="font-mono text-xs">
      dans le panier : <strong className="text-structure">Extrait Pépins Pamplemousse</strong>
    </p>
    <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
      {["catégorie × poids", "tags × poids", "métafields × poids"].map((c) => (
        <span key={c} className="rounded-full border border-accent/60 px-2.5 py-0.5 text-ink">
          {c}
        </span>
      ))}
    </div>
    {candidates.map((c) => (
      <div key={c.name} className="space-y-1.5">
        <div className={cn("flex justify-between text-sm", c.top ? "font-bold text-structure" : "text-muted")}>
          <span>{c.name}</span>
          {c.top ? <span className="rounded-full bg-structure px-2 py-0.5 font-mono text-[10px] text-bg">affiché</span> : null}
        </div>
        <div className="h-3.5 rounded-full bg-structure/10">
          <div className={cn("h-3.5 rounded-full", c.top ? "bg-structure" : "bg-accent")} style={{ width: `${c.width}%` }} />
        </div>
      </div>
    ))}
    <p className="font-mono text-[11px]">schéma de principe, scores illustratifs</p>
  </div>
);

export default function MatchCaseStudy() {
  return (
    <>
    <AppCase
      num="04"
      name="Match"
      hook="Le bon produit complémentaire, pas le premier venu."
      lede="Un moteur de cross-sell par scoring sur les métafields produits, affiché dans le panier et jusqu'au checkout."
      tone="accent"
      heroVisual={score}
      fiche={[
        ["Contexte", "Besoin réel sur la boutique Animaux Vie & Santé"],
        ["Cadre", "Alternance chez Animaux Vie & Santé"],
        ["Rôle", "Conception, dev et mise en production"]
      ]}
      stack={["Shopify", "Extensions panier & checkout", "Métafields", "Backend Railway"]}
      problemTitle="Le cross-sell générique convertit mal."
      problem="Les suggestions « produits similaires » par défaut tombent souvent à côté, et un vrai moteur de recommandation coûte cher en sur mesure. Chez AVS, les suggestions du panier étaient peu fiables. Il fallait des recommandations qui comprennent le produit, sans se ruiner."
      howTitle="Du produit décrit au produit suggéré."
      how={
        <div className="grid items-start gap-8 md:grid-cols-[0.6fr_1.4fr]">
          <div className="mx-auto w-full max-w-[300px]">
            <Figure
              shot={{
                src: "/etudes/panier-drawer.jpg",
                width: 459,
                height: 840,
                alt: "Panier AVS avec le bloc Recommandé pour toi",
                caption: "Dans le panier : « Recommandé pour toi »."
              }}
            />
          </div>
          <div className="min-w-0 space-y-8">
            <Steps
              items={[
                ["On décrit les produits", "Des métafields (catégorie, besoin, usage) plutôt que des catégories imposées."],
                ["On règle les poids", "Ce qui compte le plus pour la marque, depuis l'admin."],
                ["Le moteur score", "Chaque produit candidat reçoit une note, les meilleurs s'affichent."],
                ["On mesure", "Affichages, clics, ajouts au panier, CA attribué."]
              ]}
            />
            <Figure
              shot={{
                src: "/etudes/checkout-match-bonus.jpg",
                width: 932,
                height: 817,
                alt: "Checkout AVS avec une recommandation de produit et le cadeau offert",
                caption: "Et jusqu'au checkout."
              }}
              shadow="structure"
            />
          </div>
        </div>
      }
      features={[
        ["Scoring configurable", "Poids par catégorie, tags et métafields. Le moteur se règle depuis l'admin."],
        ["Panier + checkout", "Extensions Shopify natives, intégrées à l'expérience d'achat jusqu'au paiement."],
        ["Stats sans données perso", "Affichages, clics, ajouts, CA attribué. Aucune donnée client identifiable conservée."]
      ]}
      resultsTitle="En service sur la boutique AVS depuis l'été 2026."
      resultsNote="Source : statistiques de l'app. App migrée sur le compte AVS début déc. 2026."
      results={[
        { value: "+8 %", label: "de CA grâce aux recommandations" },
        { value: "280+", label: "fiches produit indexées" },
        { value: "~38 800", label: "recommandations affichées" }
      ]}
      quotes={[
        "Une bonne reco, c'est d'abord des produits bien décrits.",
        "Mesurer le CA attribué, c'est ce qui rend la reco défendable."
      ]}
      next={{ href: "/etudes-de-cas/grdn-bridge", label: "Étude suivante", num: "05", title: "Bridge : des prix d'abonnement toujours justes" }}
    />
      <EtudeJsonLd
        titre="Match : app de cross-sell Shopify sur mesure"
        description="Étude de cas d'une app de cross-sell Shopify qui recommande les bons produits au panier et au checkout, à partir des métafields. +8 % de CA."
        path="/etudes-de-cas/grdn-match"
        publie="2026-12-10"
        modifie="2026-12-10"
        image="/etudes/checkout-match-bonus.jpg"
      />
      <FilJsonLd pages={[["Études de cas", "/etudes-de-cas"], ["Match : app de cross-sell Shopify sur mesure", "/etudes-de-cas/grdn-match"]]} />
    </>
  );
}
