import Link from "next/link";
import { SectionTitle } from "@/components/case/CaseKit";
import { AutresBesoins, BesoinHero, EnBref, Faq, FinalCta, PartiPris, PasPourToi, Signature } from "@/components/besoin/BesoinKit";
import { Choix, type Cas } from "@/components/besoin/Choix";
import { FilJsonLd, seo, ServiceJsonLd } from "@/lib/seo";


export const metadata = seo({
  title: "Migrer de PrestaShop ou WooCommerce à Shopify",
  description:
    "Migrer de PrestaShop ou WooCommerce à Shopify : ce qui passe, ce qui ne passe pas, les redirections pour Google, les étapes et le prix, dès 800 €.",
  path: "/services/migration-prestashop-woocommerce-shopify"
});

const redirections: [string, string][] = [
  ["/12-bougies/48-bougie-figuier.html", "/products/bougie-figuier"],
  ["/categorie-produit/bougies/", "/collections/bougies"],
  ["/content/4-a-propos", "/pages/a-propos"]
];

const passage: { title: string; tone: string; items: [string, string][] }[] = [
  {
    title: "Ça passe bien",
    tone: "bg-structure",
    items: [
      ["Produits et variantes", "Avec photos, prix et stocks. On en profite pour faire le tri."],
      ["Clients", "Noms, adresses, et leur accord ou non pour la newsletter."],
      ["Commandes passées", "L'historique suit, utile pour le SAV et la compta."]
    ]
  },
  {
    title: "Ça passe, avec du boulot",
    tone: "bg-accent-hover",
    items: [
      ["Tes pages Google", "Les adresses changent. Chaque ancienne page importante est redirigée vers la nouvelle."],
      ["Articles de blog", "À transférer puis à relire : la mise en page bouge souvent."],
      ["Avis clients", "Ça dépend de l'outil que tu utilises aujourd'hui."]
    ]
  },
  {
    title: "Ça ne passe pas",
    tone: "bg-danger",
    items: [
      ["Mots de passe", "Ils sont chiffrés. Tes clients devront se reconnecter autrement, donc on les prévient avant."],
      ["Tes modules", "On liste ce qu'ils font, puis on cherche plus simple. Certains ne servent peut-être plus."],
      ["Certains abonnements", "Si tu vends par abonnement, il faut parfois faire réinscrire les clients. On le vérifie en premier."]
    ]
  }
];

const cas: Cas[] = [
  {
    label: "PrestaShop : chaque mise à jour me fait peur",
    title: "Tu paies pour que ça ne casse pas. Autant payer pour avancer.",
    body: "Modules qui se contredisent, version trop vieille, prestataire qui ne répond plus. Le site tient, mais plus personne n'ose y toucher.",
    plan: [
      "L'inventaire de tes modules : on garde, on remplace ou on jette",
      "Un catalogue nettoyé avant l'import, pas après",
      "La liste des pages qui t'amènent du monde, pour les rediriger en priorité"
    ],
    first: "Demande tes accès : hébergement, nom de domaine, administration. S'il t'en manque un, c'est le premier chantier.",
    price: "Migration dès 800 €, selon ton catalogue et tes modules"
  },
  {
    label: "WooCommerce : trop de plugins, trop lent",
    title: "WordPress fait très bien un blog. Ta boutique lui en demande beaucoup.",
    body: "Un plugin pour le panier, un pour les mails, un pour le cache qui répare les deux premiers. Et le jour où ça bloque, c'est au moment de payer.",
    plan: [
      "Un import des produits, clients et commandes vers une boutique de test",
      "Un blog repris sur Shopify, ou gardé sur WordPress s'il vit bien",
      "Le moins d'apps possible au départ : on ajoute seulement si le besoin est réel"
    ],
    first: "Regarde combien de plugins tu paies chaque année. C'est la première ligne du calcul.",
    price: "Migration dès 800 €, selon ton catalogue et ton blog"
  },
  {
    label: "Je ne sais pas si ça vaut le coup",
    title: "Alors on ne migre pas. On regarde d'abord.",
    body: "Changer d'outil coûte du temps et de l'énergie. Si ton site a surtout besoin d'un bon coup de propre, ça te reviendra moins cher de rester.",
    plan: [
      "Un audit de ta boutique actuelle",
      "Ce que tu gagnes et ce que tu perds à changer, chiffres compris",
      "Un avis clair : rester, réparer ou partir"
    ],
    first: "Fais le diagnostic en ligne, c'est gratuit et ça dégrossit déjà pas mal.",
    price: "Audit dès 300 €"
  }
];

const frise: [string, string, string[]][] = [
  ["Avant", "Rien ne bouge pour tes clients", ["On liste tes pages, tes modules, tes accès", "Je monte la nouvelle boutique à côté", "Tu testes avec tes vrais produits"]],
  ["Le jour J", "On choisit un jour calme, jamais avant Noël", ["Dernier import des clients et commandes", "Les redirections s'activent, le domaine bascule", "Une vraie commande test, de bout en bout"]],
  ["Après", "Le moment où il faut rester là", ["On surveille les pages introuvables et on corrige", "Tes clients reçoivent un mail pour se reconnecter", "On suit les visites Google : elles peuvent bouger un peu"]]
];

export default function MigrationPage() {
  return (
    <div className="space-y-24">
      <BesoinHero
        eyebrow="migration · PrestaShop & WooCommerce"
        title="Passer de PrestaShop ou WooCommerce à Shopify"
        accent="sans tout perdre."
        lede="Changer de boutique, c'est un déménagement. Ce qui compte, c'est que tes clients et Google retrouvent l'adresse. Je te dis aussi ce qui ne rentrera pas dans le camion."
        cta="Parler de ma migration"
        location="migrer_hero"
        facts={["dès 800 €", "ton site actuel reste ouvert", "redirections comprises"]}
      >
        <figure className="m-0 rounded-[32px_32px_32px_8px] bg-structure p-6 shadow-[14px_14px_0_var(--accent)] md:p-8">
          <figcaption className="text-xl font-semibold leading-snug text-bg">Chaque ancienne adresse mène à la bonne page.</figcaption>
          <ul className="mt-6 space-y-4 font-mono text-[13px]">
            {redirections.map(([a, b]) => (
              <li key={a} className="rounded-[18px_18px_18px_6px] bg-bg p-4">
                <span className="block break-all text-muted line-through decoration-danger/60">{a}</span>
                <span className="mt-2 flex gap-2 break-all font-bold text-structure">
                  <span aria-hidden className="text-accent-hover">↳</span>
                  {b}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-bg/85">Sans ça, un client qui clique sur Google tombe sur une page d&apos;erreur, et il part.</p>
        </figure>
      </BesoinHero>

      <EnBref
        title="Migrer vers Shopify, en bref"
        items={[
          ["Qu'est-ce qui suit ?", "Les produits, les clients et les commandes passées. Le blog et les avis aussi, avec plus de travail."],
          ["Qu'est-ce qui ne suit pas ?", "Les mots de passe des clients, les modules PrestaShop ou plugins WooCommerce, et parfois les abonnements en cours."],
          ["Est-ce que je perds mon référencement ?", "Pas si chaque ancienne page importante est redirigée vers la nouvelle. Des variations restent possibles pendant quelques semaines."],
          ["Prix et délai ?", "À partir de 800 €, en 2 à 3 semaines pour un petit catalogue propre. Plus avec un gros catalogue, un blog fourni ou des abonnements."]
        ]}
      />

      <section aria-labelledby="passe" className="space-y-8">
        <SectionTitle eyebrow="ce qui te suit" title="Ce qui passe, et ce qui reste sur le trottoir." id="passe" />
        <div className="grid gap-6 lg:grid-cols-3">
          {passage.map((c) => (
            <div key={c.title} className="overflow-hidden rounded-[28px_28px_28px_8px] border border-border bg-surface/80 shadow-glow">
              <h3 className={`${c.tone} px-6 py-4 text-xl font-semibold text-surface`}>{c.title}</h3>
              <dl className="space-y-5 p-6">
                {c.items.map(([t, d]) => (
                  <div key={t}>
                    <dt className="text-lg font-semibold text-structure">{t}</dt>
                    <dd className="mt-1 text-muted">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="cas" className="space-y-8">
        <SectionTitle eyebrow="ton cas" title="Qu'est-ce qui te donne envie de partir ?" id="cas" />
        <Choix cas={cas} legend="Choisis ta situation" />
      </section>

      <section aria-labelledby="frise" className="space-y-8">
        <SectionTitle eyebrow="le déménagement" title="Avant, le jour J, après." id="frise" />
        <ol className="grid gap-6 md:grid-cols-3">
          {frise.map(([t, s, items]) => (
            <li key={t} className="border-t-[3px] border-structure pt-5">
              <h3 className="text-3xl font-bold tracking-[-0.03em]">{t}</h3>
              <p className="mt-1 text-ink">{s}</p>
              <ul className="mt-4 space-y-3 text-base">
                {items.map((i) => (
                  <li key={i} className="border-t border-border pt-3">{i}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="vecu" className="grid gap-8 rounded-[40px_40px_40px_10px] border border-border bg-surface/80 p-8 shadow-glow md:grid-cols-[1.3fr_0.7fr] md:p-12">
        <div>
          <SectionTitle eyebrow="du vécu · réalisé en alternance" title="Deux sites réunis en un seul, et un vrai point dur." id="vecu" />
          <p className="mt-4 text-lg text-text">
            En alternance chez Animaux Vie &amp; Santé, j&apos;ai travaillé sur le passage de deux boutiques vers une seule sur Shopify. Environ 4 mois
            de construction, en équipe. Le catalogue et les articles ont suivi. Les abonnements à la revue, non : il a fallu faire réinscrire les abonnés.
          </p>
          <p className="mt-3">Depuis, c&apos;est la première question que je pose.</p>
        </div>
        <div className="flex flex-col justify-end gap-3">
          <p className="text-6xl font-bold leading-none tracking-[-0.04em] text-structure">2 → 1</p>
          <Link href="/etudes-de-cas/un-an-sur-shopify-avs" className="font-semibold text-structure underline decoration-accent decoration-2 underline-offset-4">
            Lire l&apos;étude de cas complète →
          </Link>
        </div>
      </section>

      <PartiPris
        title="On ne déménage pas ses vieux cartons."
        items={[
          ["On trie avant", "Un produit que tu ne vends plus, un module que personne n'utilise : ça reste derrière. C'est le bon moment."],
          ["On ne promet pas l'impossible", "Personne ne peut te garantir que Google ne bougera pas. Je peux te garantir que les redirections seront faites et vérifiées."],
          ["Tu gardes une copie", "L'ancien site est sauvegardé, et les exports sont à toi. Si on a oublié quelque chose, on peut aller le chercher."]
        ]}
      />

      <PasPourToi
        title="Quand il vaut mieux rester."
        line="Changer d'outil n'est pas un but. Si le tien fait le job, garde-le."
        items={[
          "Ton site marche, il est à jour et quelqu'un de confiance s'en occupe.",
          "Tu vends surtout grâce à un module très particulier, sans équivalent ailleurs.",
          "Tu es à moins de deux mois de ta plus grosse période de l'année."
        ]}
      />

      <Faq
        items={[
          ["Je vais perdre mon référencement ?", "Tu peux voir des variations pendant quelques semaines, c'est normal quand les adresses changent. On limite la casse en redirigeant les pages qui comptent et en gardant leurs textes. Ce qui fait vraiment mal, c'est de l'oublier."],
          ["Combien de temps ça prend ?", "2 à 3 semaines pour un petit catalogue propre. Plus si tu as beaucoup de produits, un gros blog ou des abonnements. Je te donne une date après avoir vu le site, pas avant."],
          ["Ma boutique ferme pendant la migration ?", "Non. La nouvelle est construite à côté. Le jour J, on bascule le nom de domaine à un moment calme."],
          ["Mes clients devront recréer un compte ?", "Leur fiche et leurs commandes suivent, mais pas leur mot de passe. On leur envoie un mail simple qui explique quoi faire."],
          ["Shopify, ce n'est pas plus cher ?", "Parfois si, parfois non. On compare avec ce que tu paies vraiment aujourd'hui : hébergement, modules, dépannages. Si le calcul est mauvais, tu le sauras."]
        ]}
      />
      <Signature maj="28 décembre 2026" sources={[["aide Shopify sur la migration", "https://help.shopify.com/fr/manual/migrating-to-shopify"], ["aide Shopify sur l'import des clients", "https://help.shopify.com/fr/manual/customers/import-export-customers"]]} />
      <AutresBesoins current="migrer" />
      <FinalCta title="Envoie-moi l'adresse de ton site." line="Je te dis si ça vaut le coup de bouger. Réponse sous 24h." cta="Écrire à Mathieu" location="migrer_bottom" />
      <ServiceJsonLd name="Migration PrestaShop ou WooCommerce vers Shopify" description="Migrer de PrestaShop ou WooCommerce à Shopify : ce qui passe, ce qui ne passe pas, les redirections pour Google, les étapes et le prix, dès 800 €." path="/services/migration-prestashop-woocommerce-shopify" price={800} />
      <FilJsonLd pages={[["Services", "/services"], ["Migrer à Shopify", "/services/migration-prestashop-woocommerce-shopify"]]} />
    </div>
  );
}
