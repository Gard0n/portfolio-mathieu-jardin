import Link from "next/link";
import { EtudeJsonLd, FilJsonLd, seo } from "@/lib/seo";
import {
  Bullets,
  CaseCta,
  CaseHero,
  Chantier,
  Fiche,
  Figure,
  Gantt,
  Honest,
  Loop,
  Quotes,
  SectionTitle,
  StatBand,
  StatTiles
} from "@/components/case/CaseKit";

export const metadata = seo({
  title: "Étude de cas : un an sur une boutique Shopify",
  description:
    "Deux sites réunis sur Shopify, puis un an d'améliorations : +49 % de commandes et 82,5 % de clients récurrents. Ce qui a marché, et ce qui a baissé.",
  path: "/etudes-de-cas/un-an-sur-shopify-avs",
  article: { publie: "2026-12-10", modifie: "2026-12-10" }
});

const SHOTS = {
  splash: { src: "/etudes/splash-chien-chat.jpg", width: 1411, height: 840, alt: "Page d'entrée : le visiteur choisit l'univers chien ou chat", caption: "L'entrée du site : on choisit son univers." },
  chien: { src: "/etudes/accueil-chien.jpg", width: 1411, height: 640, alt: "Accueil de l'univers chien, avec le sélecteur Chien / Chat dans l'en-tête", caption: "Puis on passe d'un univers à l'autre depuis l'en-tête, sans changer de site." },
  panier: { src: "/etudes/panier-drawer.jpg", width: 459, height: 840, alt: "Panier latéral : abonnement, cadeau offert, recommandation et points gagnés" },
  fiche: { src: "/etudes/fiche-produit.jpg", width: 1411, height: 840, alt: "Fiche produit V3 avec packs de quantité, choix achat unique ou abonnement et points de fidélité", caption: "Une fiche V3 : packs de quantité dégressifs, achat unique ou abonnement, points de fidélité à gagner." },
  blogHub: { src: "/etudes/blog-hub.jpg", width: 1411, height: 720, alt: "Hub d'un thème du blog avec les articles de référence", caption: "Le hub d'un thème : par où commencer, puis les articles de référence." },
  blogArticle: { src: "/etudes/blog-article.jpg", width: 1411, height: 840, alt: "Article de blog avec résumé, sommaire et produit cité", caption: "Un article : résumé, sommaire et produit cité dans la colonne de droite." },
  club: { src: "/etudes/club-hero.jpg", width: 1411, height: 530, alt: "Page du programme de fidélité Club des boules de poils", caption: "La page du Club des boules de poils." },
  widget: { src: "/etudes/club-widget.jpg", width: 511, height: 840, alt: "Widget flottant du programme de fidélité", caption: "Le widget flottant ajouté après le bilan de juin." }
};

const AppLinks = () => (
  <>
    Remises par quantité enfin appliquées aux renouvellements d&apos;abonnement.{" "}
    <Link href="/etudes-de-cas/grdn-bonus" className="font-semibold text-structure underline decoration-accent">03</Link>
    {" · "}
    <Link href="/etudes-de-cas/grdn-match" className="font-semibold text-structure underline decoration-accent">04</Link>
    {" · "}
    <Link href="/etudes-de-cas/grdn-bridge" className="font-semibold text-structure underline decoration-accent">05</Link>
  </>
);

export default function AvsShopifyCaseStudy() {
  return (
    <div className="space-y-24">
      <CaseHero
        num="01"
        badges={["Réalisé en alternance"]}
        title="Un an sur Shopify : faire grandir une boutique, une brique à la fois."
        lede="Animaux Vie & Santé avait deux sites séparés, un pour les chiens, un pour les chats. En octobre 2025, tout passe sur une seule boutique Shopify. Ensuite, un an d'améliorations continues : panier, fiches produit, blog, fidélité, et des apps sur mesure quand rien n'existait."
        aside={
          <Fiche
            rows={[
              ["Client", "Animaux Vie & Santé · e-commerce santé animale"],
              ["Cadre", "Alternance, master CDC · IAE Lille"],
              ["Rôle", "Gestion de la boutique & dev Shopify"],
              ["Période", "juin 2025 → aujourd'hui"],
              ["Équipe", "En binôme avec l'équipe AVS"]
            ]}
            stack={["Shopify", "Liquid", "Recharge", "Loyoly", "Klaviyo", "Apps sur mesure"]}
          />
        }
      />

      <StatBand
        stats={[
          { value: "+49 %", label: "de commandes, janv.–nov. 2026 face à 2025" },
          { value: "82,5 %", label: "de clients récurrents en 2026 (+9,5 points)" },
          { value: "×2,7", label: "abonnés actifs, nov. 2025 → nov. 2026" },
          { value: "4,7/5", label: "note des avis clients (4,6 au départ)" }
        ]}
        source="Sources : Shopify Analytics, Recharge Analytics, bilan interne. 2025 = historique de l'ancien site importé dans Shopify."
      />

      <div className="grid gap-8 md:grid-cols-2">
        <Figure shot={SHOTS.splash} />
        <Figure shot={SHOTS.chien} shadow="structure" />
      </div>

      <section aria-labelledby="depart" className="grid gap-10 md:grid-cols-2">
        <div className="min-w-0 space-y-5">
          <SectionTitle eyebrow="le point de départ" title="Deux sites, des clients qui jonglent entre les deux." id="depart" />
          <p>
            Un site chien, un site chat, sur une ancienne plateforme. Beaucoup de clients passaient d&apos;une boutique à
            l&apos;autre. La migration a tout réuni en un seul site, avec un univers chien ou chat qui s&apos;adapte : menus,
            accueil, footer.
          </p>
          <Bullets
            items={[
              "Environ 4 mois de construction, mise en ligne le 20 octobre 2025, stable fin novembre. L'historique de commandes de l'ancien site a été importé.",
              "Catalogue et articles de blog transférés, abonnement à la revue recâblé sur Shopify + Recharge.",
              "Point dur : les abonnements à la revue ne pouvaient pas être migrés. Il a fallu faire réinscrire les abonnés."
            ]}
          />
        </div>
        <StatTiles
          className="content-start"
          stats={[
            { value: "1", label: "site au lieu de 2" },
            { value: "163 → 283", label: "produits, de juillet 2025 à aujourd'hui" },
            { value: "295 → 389", label: "articles de blog, chien et chat" },
            { value: "2,8 %", label: "de conversion le premier mois complet (nov. 2025)" }
          ]}
        />
      </section>

      <section aria-labelledby="frise" className="space-y-8">
        <SectionTitle eyebrow="un an en une frise" title="Neuf chantiers qui se chevauchent." id="frise" />
        <Gantt
          total={19}
          ticks={[[0, "juin 25"], [4, "oct. 25"], [7, "janv. 26"], [10, "avr. 26"], [13, "juil. 26"], [16, "oct. 26"]]}
          marker={{ at: 4 + 20 / 31, label: "mise en ligne Shopify · 20 oct. 2025" }}
          rows={[
            { name: "Migration", start: 0, end: 5, tone: "structure", note: "construction, mise en ligne le 20 oct. 2025" },
            { name: "Panier & abonnement", start: 1, end: 15, tone: "structure", note: "juil. 2025 → août 2026" },
            { name: "Fiches produit", start: 1, end: 12, tone: "structure", note: "4 versions, juil. 2025 → mai 2026" },
            { name: "Blog", start: 5, end: 14, tone: "accent", note: "nov. 2025 → juil. 2026" },
            { name: "Fidélité", start: 9, end: 19, tone: "accent", note: "construite en mars, lancée le 4 avril 2026" },
            { name: "Cadeau & cross-sell", start: 12, end: 19, tone: "accent", note: "apps maison, en service depuis l'été 2026" },
            { name: "Remises × abonnement", start: 13, end: 19, tone: "structure", note: "app maison, v1 juil. 2026, v2 déc. 2026" },
            { name: "Appli casting", start: 11, end: 19, tone: "accent", note: "cadrage mai 2026, installée déc. 2026" },
            { name: "Fidélité × abonnement", start: 17, end: 19, tone: "structure", note: "en service fin nov. 2026" }
          ]}
        />
      </section>

      <section aria-labelledby="boucle" className="space-y-8 rounded-[40px_40px_40px_10px] border border-border bg-surface/80 p-8 shadow-glow md:p-12">
        <SectionTitle eyebrow="la méthode" title="Une boucle, pas un projet qui se termine." id="boucle" />
        <Loop
          items={[
            ["Observer", "Analytics, avis clients, audits."],
            ["Prioriser", "Une feuille de route classée par impact."],
            ["Construire", "Sections, réglages, apps sur mesure."],
            ["Mesurer", "A/B tests quand c'est possible, puis on recommence."]
          ]}
        />
      </section>

      <section aria-labelledby="chantiers" className="space-y-6">
        <SectionTitle eyebrow="chantier par chantier" title="Ce qui a été fait, et ce que ça a donné." id="chantiers" />

        <Chantier
          num="01"
          tag="Panier"
          title="Le panier et l'abonnement"
          period="juil. 2025 → août 2026"
          did={[
            "Abonnement produit branché avec Recharge, onglet achat unique / abonnement dans le panier.",
            "Remises lisibles selon la quantité, livraison tous les 15 jours possible, achat unique coché par défaut.",
            "Audit UX du panier puis A/B test des packs de quantité sur mobile (août 2026)."
          ]}
          stats={[
            { value: "×5,9", label: "renouvellements d'abonnement produits par mois, nov. 2025 → nov. 2026" },
            { value: "×2,7", label: "abonnés actifs en un an" },
            { value: "~1 900", label: "renouvellements produits en 2026" }
          ]}
          note="Il n'y avait pas d'abonnement produit sur l'ancien site."
          tall={SHOTS.panier}
        />

        <Chantier
          num="02"
          tag="Fiches produit"
          title="Des fiches produit en 4 versions"
          period="juil. 2025 → mai 2026"
          did={[
            "V1 : description longue et infos livraison.",
            "V2 : bénéfices en icônes, ingrédients illustrés, photos clients, avis vérifiés.",
            "Sélecteur de quantité dégressif (-5 % / -10 % / -15 %) et prix au kilo, testé en A/B en avril 2026.",
            "V3 : sections réordonnées, points de fidélité et ligne téléphonique sur la fiche."
          ]}
          stats={[
            { value: "3,0 → 4,1 %", label: "conversion des visites arrivées sur une fiche, avant V2 → pendant V2" },
            { value: "3,3 %", label: "depuis la V3, juin–nov. 2026" },
            { value: "4,6 → 4,7", label: "note des avis clients" }
          ]}
          note="Honnêtement : le site entier suit la même courbe sur ces périodes, donc l'effet propre des fiches n'est pas isolable. Le test du prix par quantité a été validé, sans écart consigné."
          gallery={[{ ...SHOTS.fiche, grow: 1 }]}
        />

        <Chantier
          num="03"
          tag="Contenu"
          title="Un blog qui amène du trafic, et commence à vendre"
          period="nov. 2025 → juil. 2026"
          did={[
            "Articles transférés sur Shopify, puis 2 nouveaux articles par mois et par univers.",
            "Audit SEO externe en mai 2026 : 4/10 en SEO technique au départ.",
            "Bouton vers la boutique en fin d'article et inscription newsletter sous chaque article.",
            "Nouvelle mise en page : un résumé, un sommaire et le produit cité à côté du texte, plus des articles de référence par thème."
          ]}
          stats={[
            { value: "~107 000", label: "sessions arrivées par un article, janv.–nov. 2026" },
            { value: "+50 %", label: "d'ajouts au panier depuis un article après l'été, 0,42 % → 0,63 %" }
          ]}
          note="La conversion du blog reste faible (0,15 % en 2026), et l'effet du bouton boutique n'est pas isolable : il n'y a pas encore de suivi des clics."
          gallery={[
            { ...SHOTS.blogHub, grow: 1 },
            { ...SHOTS.blogArticle, grow: 1 }
          ]}
        />

        <Chantier
          num="04"
          tag="Fidélité"
          title="Un programme de fidélité sur des produits qu'on rachète"
          period="lancé le 4 avril 2026"
          did={[
            "Le Club des boules de poils, sur Loyoly : 1 € = 1 « poil » en achat unique, 3 en abonnement, des points pour la newsletter, les réseaux, les infos sur l'animal, et du parrainage.",
            "Bilan de juin : les récompenses étaient peu utilisées, faute de visibilité.",
            "D'où un widget flottant, des encarts dans chaque onglet du compte client et les points affichés sur les fiches produit."
          ]}
          stats={[
            { value: "37 %", label: "des clients suivis sont fidèles" },
            { value: "69 %", label: "du revenu des clients suivis vient d'eux" },
            { value: "45 j", label: "délai moyen de réachat" },
            { value: "2,1", label: "commandes en moyenne" }
          ]}
          note="Chiffres d'octobre 2026. Les clients récurrents passent de 76 % en mars (avant le lancement) à 85 % en novembre : une tendance qui va dans le même sens, pas un effet prouvé du programme."
          gallery={[
            { ...SHOTS.club, grow: 2 },
            { ...SHOTS.widget, grow: 1 }
          ]}
        />

        <Chantier
          num="05"
          tag="App sur mesure"
          title="Une passerelle entre la fidélité et l'abonnement"
          period="fin nov. 2026"
          did={[
            "Problème : les récompenses de fidélité étaient des codes Shopify, inutilisables sur les commandes d'abonnement. Un abonné ne pouvait pas dépenser ses points.",
            "Une app recopie chaque code dans l'outil d'abonnement, puis le désactive dès qu'il a servi.",
            "Tous les codes existants ont été rattrapés le jour de la mise en service."
          ]}
          stats={[
            { value: "400+", label: "codes synchronisés en 4 jours" },
            { value: "11", label: "codes déjà utilisés, dont 4 sur une première commande d'abonnement" }
          ]}
          note={
            <>
              Le vrai test viendra avec les renouvellements de décembre.{" "}
              <Link href="/services/app-sur-mesure" className="font-semibold text-structure underline decoration-accent">
                Pourquoi du sur mesure ?
              </Link>
            </>
          }
        />

        <Chantier
          num="06"
          tag="App sur mesure"
          title="Une appli de concours photo"
          period="cadrage mai 2026, installée déc. 2026"
          did={[
            "Objectif : recruter des abonnés à la newsletter grâce à un casting photo d'animaux.",
            "L'outil tiers envisagé bloquait sur la mise en page, les votes, la page après le vote et le lien avec la fidélité.",
            "Cahier des charges, puis appli maison : galerie, votes, partage, entrée automatique dans la newsletter, points de fidélité."
          ]}
          stats={[{ value: "Prête", label: "installée sur la boutique, date de lancement à fixer" }]}
          note="Le casting était prévu en juillet 2026, puis reporté. Pas encore de résultats."
        />

        <Chantier
          num="07"
          tag="Apps maison"
          title="Cadeau automatique, cross-sell et remises"
          period="en service depuis l'été 2026"
          did={[
            "Fini les goodies ajoutés à la main : oublis, doublons, et même un goodie payé par une cliente.",
            "Recommandations calculées pour chaque fiche produit, au panier et au checkout, avec suivi des clics et du CA généré.",
            <AppLinks key="apps" />
          ]}
          stats={[
            { value: "~200", label: "cadeaux distribués automatiquement" },
            { value: "+8 %", label: "de CA grâce aux recommandations" },
            { value: "100 %", label: "des prix d'abonnement alignés sur les remises" }
          ]}
          note="Les apps viennent d'être migrées sur le compte AVS (début déc. 2026)."
        />
      </section>

      <Honest
        intro="Une étude de cas qui ne montre que ce qui monte, on n'y croit pas. Voilà les trois indicateurs qui restent à travailler."
        items={[
          { value: "-20 %", title: "Panier moyen", body: "Entre nov. 2025 et nov. 2026. Les petits renouvellements d'abonnement, surtout la revue, tirent la moyenne vers le bas." },
          { value: "≈", title: "Conversion", body: "Entre 2 % et 3,7 % selon les mois de 2026, sans tendance nette." },
          { value: "-8 %", title: "Nouveaux clients", body: "Janv.–nov. 2026 face à 2025. La croissance vient surtout des clients qui reviennent." }
        ]}
      />

      <Quotes
        items={[
          "Une boutique, ça ne se livre pas : ça s'entretient.",
          "Quand aucune app ne fait le job, on la construit.",
          "Un A/B test sans chiffre consigné, c'est un test à moitié fait.",
          "La fidélité rapporte, mais il faut aussi aller chercher de nouveaux clients."
        ]}
      />

      <CaseCta
        eyebrow="L'offre qui correspond"
        title="Ta boutique tourne, mais plus personne ne l'améliore ?"
        line="Maintenance & Retainer · à partir de 500 €/mois · point mensuel"
        button="Voir l'offre"
        href="/services/ameliorer-boutique-shopify"
        next={{ href: "/etudes-de-cas/newsletter-chat-avs", label: "Étude suivante", num: "02", title: "Newsletter Chat : reprendre une base sans la casser" }}
      />
      <EtudeJsonLd
        titre="Étude de cas : un an sur une boutique Shopify"
        description="Deux sites réunis sur Shopify, puis un an d'améliorations : +49 % de commandes et 82,5 % de clients récurrents. Ce qui a marché, et ce qui a baissé."
        path="/etudes-de-cas/un-an-sur-shopify-avs"
        publie="2026-12-10"
        modifie="2026-12-10"
        image="/etudes/accueil-chien.jpg"
      />
      <FilJsonLd pages={[["Études de cas", "/etudes-de-cas"], ["Étude de cas : un an sur une boutique Shopify", "/etudes-de-cas/un-an-sur-shopify-avs"]]} />
    </div>
  );
}
