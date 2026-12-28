import { AppCase } from "@/components/case/AppCase";
import { cn } from "@/lib/utils";
import { EtudeJsonLd, FilJsonLd, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Bridge : synchroniser Shopify et Recharge",
  description:
    "Étude de cas d'une app qui reporte les remises Shopify sur les prix d'abonnement Recharge, sans jamais modifier le catalogue.",
  path: "/etudes-de-cas/grdn-bridge",
  article: { publie: "2026-12-10", modifie: "2026-12-10" }
});

function Node({ title, sub, variant }: { title: string; sub: string; variant: "plain" | "accent" | "strong" }) {
  return (
    <div
      className={cn(
        "min-w-0 flex-1 rounded-[28px_28px_28px_8px] p-6",
        variant === "plain" && "border border-border bg-surface",
        variant === "accent" && "border border-accent/40 bg-accent/15",
        variant === "strong" && "bg-structure"
      )}
    >
      <p className={cn("text-xl font-bold", variant === "strong" ? "text-bg" : "text-structure")}>{title}</p>
      <p className={cn("mt-2 font-mono text-xs leading-relaxed", variant === "strong" ? "text-bg/80" : "text-muted")}>{sub}</p>
    </div>
  );
}

const heroFlow = (
  <div role="img" aria-label="Shopify vers Bridge vers Recharge" className="flex flex-col gap-3">
    <Node title="Shopify" sub="remises automatiques par palier de quantité" variant="plain" />
    <span aria-hidden className="self-center text-2xl text-accent">↓</span>
    <Node title="Bridge" sub="lit · compare · envoie" variant="accent" />
    <span aria-hidden className="self-center text-2xl text-accent">↓</span>
    <Node title="Recharge" sub="prix récurrent de chaque abonnement à jour" variant="plain" />
  </div>
);

const cols = ["Produit", "Qté", "Prix Shopify", "Prix envoyé", "Date"];

const how = (
  <div className="space-y-8">
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <Node title="1 · Lecture" sub="Bridge lit les prix et remises Shopify. Il n'écrit jamais dans le catalogue." variant="plain" />
      <span aria-hidden className="self-center text-2xl text-accent"><span className="md:hidden">↓</span><span className="hidden md:inline">→</span></span>
      <Node title="2 · Contrôle" sub="À chaque changement côté Shopify ou Recharge, puis toutes les heures pour rattraper ce qui aurait échappé." variant="accent" />
      <span aria-hidden className="self-center text-2xl text-accent"><span className="md:hidden">↓</span><span className="hidden md:inline">→</span></span>
      <Node title="3 · Synchro" sub="Prix catalogue, moins la remise abonnement, moins un palier de quantité au plus. Remise supprimée : retour au plein tarif." variant="strong" />
    </div>
    <div className="overflow-x-auto rounded-[28px_28px_28px_8px] border border-border bg-surface/80 shadow-glow">
      <table className="w-full min-w-[560px] border-collapse font-mono text-[13px]">
        <caption className="px-4 pb-1 pt-5 text-left text-xs uppercase tracking-[0.06em] text-ink">
          Historique des synchros · chaque ligne tracée
        </caption>
        <thead>
          <tr className="border-b border-border">
            {cols.map((c) => (
              <th key={c} scope="col" className="px-4 py-3 text-left font-normal text-muted">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[0, 1, 2].map((r) => (
            <tr key={r} className="border-b border-dashed border-border last:border-0">
              {cols.map((c) => (
                <td key={c} className="px-4 py-3.5">
                  <span className="block h-2.5 rounded-full bg-structure/15" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default function BridgeCaseStudy() {
  return (
    <>
    <AppCase
      num="05"
      name="Bridge"
      hook="Les remises Shopify, enfin répercutées sur les abonnements."
      lede="Une app qui synchronise automatiquement les remises du catalogue Shopify vers les prix d'abonnement Recharge, sans jamais modifier le catalogue."
      tone="structure"
      heroVisual={heroFlow}
      fiche={[
        ["Contexte", "Besoin réel sur la boutique Animaux Vie & Santé"],
        ["Cadre", "Alternance chez Animaux Vie & Santé"],
        ["Rôle", "Conception, dev et mise en production"]
      ]}
      stack={["Shopify", "Recharge API", "Backend Railway", "FR / EN"]}
      problemTitle="Les abonnés ne profitaient pas des remises."
      problem="Chez AVS, les paliers de quantité (-5 %, -10 %, -15 %) s'appliquaient à l'achat, mais pas aux renouvellements d'abonnement, qui gardaient leur propre prix. Exemple réel en août 2026 : le -10 % pour 3 sacs n'était pas appliqué à l'abonné. Résultat : des écarts de prix et des corrections à la main."
      howTitle="Lire, contrôler, synchroniser. En boucle."
      how={how}
      features={[
        ["Lecture seule côté Shopify", "Aucune écriture sur le catalogue. Zéro risque sur les données produits."],
        ["Synchro automatique", "Remises par palier de quantité vers le prix récurrent, déclenchée à chaque changement et contrôlée toutes les heures."],
        ["Historique et alertes", "Chaque synchro est tracée pour vérifier ou auditer, avec une alerte en cas d'échec."]
      ]}
      resultsTitle="En service sur la boutique AVS."
      resultsNote="App migrée sur le compte AVS le 4 déc. 2026."
      results={[
        { value: "100 %", label: "des prix d'abonnement alignés sur les remises Shopify" },
        { value: "1 h", label: "maximum entre deux contrôles complets" },
        { value: "0", label: "écriture dans le catalogue Shopify" }
      ]}
      quotes={[
        "Quand un outil touche aux prix, la lecture seule rassure tout le monde.",
        "Un contrôle toutes les heures, c'est le filet de sécurité."
      ]}
      next={{ href: "/etudes-de-cas", label: "Retour", num: "↩", title: "Toutes les études de cas" }}
    />
      <EtudeJsonLd
        titre="Bridge : synchroniser Shopify et Recharge"
        description="Étude de cas d'une app qui reporte les remises Shopify sur les prix d'abonnement Recharge, sans jamais modifier le catalogue."
        path="/etudes-de-cas/grdn-bridge"
        publie="2026-12-10"
        modifie="2026-12-10"
      />
      <FilJsonLd pages={[["Études de cas", "/etudes-de-cas"], ["Bridge : synchroniser Shopify et Recharge", "/etudes-de-cas/grdn-bridge"]]} />
    </>
  );
}
