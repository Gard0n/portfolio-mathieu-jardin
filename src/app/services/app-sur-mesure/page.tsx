import Link from "next/link";
import { Squiggle } from "@/components/Squiggle";
import { TrackedLink } from "@/components/TrackedLink";
import { SectionTitle, Steps } from "@/components/case/CaseKit";
import { FilJsonLd, seo, ServiceJsonLd } from "@/lib/seo";

export const metadata = seo({
  title: "Développeur d'app Shopify sur mesure",
  description:
    "Quand faire développer une app Shopify sur mesure, ce que ça demande et comment ça se passe. Comparé à une app du store, avec trois exemples réels.",
  path: "/services/app-sur-mesure"
});

const compare: [string, string, string][] = [
  ["Coût", "Abonnement mensuel, souvent indexé sur ton volume de commandes", "Un développement, puis un hébergement léger et la maintenance"],
  ["Fonctionnalités", "Pensées pour des milliers de boutiques, beaucoup d'options inutiles", "Uniquement ce dont ta boutique a besoin"],
  ["Données", "Stockées chez l'éditeur", "Sur ton compte, tu sais exactement ce qui est gardé"],
  ["Évolutions", "Au rythme de la roadmap de l'éditeur", "Quand tu en as besoin"],
  ["Dépendance", "Si l'app change de prix ou ferme, tu subis", "Le code et l'hébergement sont à ton nom"]
];

const builds: { tag: string; title: string; body: string; proof?: { label: string; href: string }[] }[] = [
  {
    tag: "Panier & checkout",
    title: "Automatiser le panier",
    body: "Cadeaux offerts sous conditions, recommandations, règles de prix propres à ta boutique.",
    proof: [
      { label: "Bonus", href: "/etudes-de-cas/grdn-bonus" },
      { label: "Match", href: "/etudes-de-cas/grdn-match" }
    ]
  },
  {
    tag: "Connecteurs",
    title: "Faire parler tes apps entre elles",
    body: "Quand deux outils ne se synchronisent pas tout seuls : abonnements, fidélité, codes promo.",
    proof: [
      { label: "Bridge", href: "/etudes-de-cas/grdn-bridge" },
      { label: "fidélité × abonnement", href: "/etudes-de-cas/un-an-sur-shopify-avs" }
    ]
  },
  {
    tag: "Outils internes",
    title: "Gagner du temps côté équipe",
    body: "Des écrans d'admin ou des mini-apps pour une tâche précise que ton équipe fait encore à la main.",
    proof: [{ label: "appli de concours photo", href: "/etudes-de-cas/un-an-sur-shopify-avs" }]
  },
  {
    tag: "Pilotage",
    title: "Suivre ce qui compte",
    body: "Historiques, statistiques et tableaux de bord branchés sur tes données Shopify."
  }
];

const requirements: [string, string][] = [
  ["Un besoin clair", "Ce que l'app doit faire, pour qui, et comment on saura qu'elle marche. C'est le cadrage, et c'est là que se joue la moitié du projet."],
  ["Des accès et une boutique de test", "Un accès collaborateur à ta boutique et une boutique de test. On ne développe jamais directement sur la boutique en ligne."],
  ["Un compte à ton nom", "L'app et son hébergement sont créés sur ton compte : tu restes propriétaire, même si on arrête de travailler ensemble."],
  ["Un hébergement", "Une partie de l'app tourne sur un serveur. C'est un petit coût mensuel, à prévoir dans le budget."],
  ["Du temps pour tester", "Personne ne connaît tes cas mieux que toi. Il faut quelques heures de ton côté pour la recette."],
  ["De la maintenance", "Shopify fait évoluer sa plateforme régulièrement. Une app se suit et se met à jour, sinon elle finit par casser."],
  ["Les limites de ton plan Shopify", "Certaines fonctions, notamment au checkout, dépendent de ton abonnement Shopify. On le vérifie dès le cadrage."]
];

export default function CustomAppPage() {
  return (
    <div className="space-y-24">
      <section className="reveal grid gap-10 md:grid-cols-[1.5fr_0.8fr] md:items-end">
        <div className="min-w-0">
          <Link href="/services" className="font-mono text-xs text-muted hover:text-text">
            ← tous les services
          </Link>
          <p className="mb-5 mt-6 font-mono text-xs uppercase tracking-[0.08em] text-ink">/ services · développement d&apos;app sur mesure</p>
          <h1 className="text-5xl font-bold leading-[0.92] tracking-[-0.045em] md:text-8xl">
            Une app faite
            <br />
            pour ta boutique.
            <br />
            <span className="text-accent-hover">
              Pas pour 10 000
              <br />
              autres.
            </span>
          </h1>
          <Squiggle className="mt-5 h-3 w-56 text-accent" />
        </div>
        <div className="space-y-5">
          <p className="text-lg text-text">
            Quand aucune app du store ne colle vraiment, ou qu&apos;elle coûte de plus en plus cher à mesure que tu vends, on
            construit la tienne.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {[
              ["03 · Bonus", "/etudes-de-cas/grdn-bonus"],
              ["04 · Match", "/etudes-de-cas/grdn-match"],
              ["05 · Bridge", "/etudes-de-cas/grdn-bridge"]
            ].map(([l, h]) => (
              <Link key={h} href={h} className="rounded-full border border-accent/60 px-3 py-1.5 font-mono text-xs text-ink hover:bg-accent/10">
                {l}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pourquoi" className="space-y-8">
        <SectionTitle eyebrow="pourquoi du sur mesure" title="Deux raisons, surtout." id="pourquoi" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-[40px_40px_40px_10px] bg-structure p-8 md:p-12">
            <span aria-hidden className="text-8xl font-bold leading-[0.8] text-transparent [-webkit-text-stroke:2px_var(--bg)]">€</span>
            <h3 className="text-4xl font-semibold leading-tight tracking-[-0.03em] text-bg">Des frais maîtrisés.</h3>
            <p className="text-bg/85">
              Pas d&apos;abonnement qui grimpe avec ton chiffre d&apos;affaires. Tu paies le développement une fois, puis un
              hébergement léger et la maintenance. Le coût reste prévisible, même quand la boutique grandit.
            </p>
          </div>
          <div className="flex flex-col gap-4 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/15 p-8 md:p-12">
            <span aria-hidden className="text-8xl font-bold leading-[0.8] text-transparent [-webkit-text-stroke:2px_var(--structure)]">⌘</span>
            <h3 className="text-4xl font-semibold leading-tight tracking-[-0.03em]">Un contrôle complet.</h3>
            <p className="text-text">
              Tes règles, tes données, ton code. L&apos;app est installée sur ton compte, elle fait exactement ce que tu veux, et
              elle évolue quand toi tu en as besoin.
            </p>
          </div>
        </div>
        <div className="overflow-x-auto rounded-[28px_28px_28px_8px] border border-border bg-surface/80 shadow-glow">
          <table className="w-full min-w-[640px] border-collapse">
            <caption className="sr-only">App du store comparée à une app sur mesure</caption>
            <thead>
              <tr>
                <th scope="col" className="p-5" />
                <th scope="col" className="p-5 text-left font-mono text-xs font-normal text-muted">App du store</th>
                <th scope="col" className="bg-accent/15 p-5 text-left text-base font-semibold text-structure">App sur mesure</th>
              </tr>
            </thead>
            <tbody>
              {compare.map(([k, a, b]) => (
                <tr key={k} className="border-t border-border">
                  <th scope="row" className="p-5 text-left font-mono text-[11px] font-normal uppercase tracking-[0.05em] text-ink">{k}</th>
                  <td className="p-5 text-sm text-muted">{a}</td>
                  <td className="bg-accent/15 p-5 text-sm font-semibold text-structure">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Et quand une app du store fait très bien le job pour pas cher, je te le dis. Le sur mesure n&apos;est pas toujours la bonne réponse.</p>
      </section>

      <section aria-labelledby="quoi" className="space-y-8">
        <SectionTitle eyebrow="ce qu'on peut construire" title="Des outils qui collent à ta façon de vendre." id="quoi" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {builds.map((b) => (
            <div key={b.title} className="flex flex-col gap-2.5 rounded-[28px_28px_28px_8px] border border-border bg-surface/80 p-6 shadow-glow">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink">{b.tag}</span>
              <h3 className="text-xl font-semibold leading-tight">{b.title}</h3>
              <p className="text-sm">{b.body}</p>
              {b.proof ? (
                <p className="mt-auto pt-2 font-mono text-xs">
                  déjà fait :{" "}
                  {b.proof.map((p, i) => (
                    <span key={p.label}>
                      {i > 0 ? ", " : ""}
                      <Link href={p.href} className="text-structure underline decoration-accent underline-offset-2">
                        {p.label}
                      </Link>
                    </span>
                  ))}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="exigences" className="rounded-[40px_40px_40px_10px] bg-structure p-8 md:p-14">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-bg/70">/ ce que ça demande</p>
        <h2 id="exigences" className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-bg md:text-5xl">
          Une app sur mesure, c&apos;est un vrai projet.
        </h2>
        <p className="mb-6 mt-4 max-w-3xl text-lg text-bg/85">
          Mieux vaut le savoir avant de se lancer. Voilà ce qu&apos;il faut prévoir, de ton côté comme du mien.
        </p>
        <ol>
          {requirements.map(([t, d], i) => (
            <li key={t} className="flex gap-5 border-t border-bg/20 py-6">
              <span className="w-10 shrink-0 font-mono text-sm text-bg/70">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-xl font-semibold text-bg">{t}</h3>
                <p className="mt-1 text-bg/80">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="process" className="space-y-8">
        <SectionTitle eyebrow="comment ça se passe" title="Six étapes, pas de surprise." id="process" />
        <Steps
          items={[
            ["Cadrage", "On écrit noir sur blanc ce que l'app doit faire, et ce qu'elle ne fera pas."],
            ["Prototype", "Une première version sur une boutique de test, pour valider le principe."],
            ["Développement", "On construit, avec des points réguliers."],
            ["Recette", "Tu testes avec tes vrais cas. On corrige."],
            ["Mise en ligne", "Installation sur ta boutique, sur ton compte."],
            ["Suivi", "Mises à jour, évolutions, et un œil sur les chiffres."]
          ]}
        />
      </section>

      <section aria-labelledby="prix" className="grid gap-8 rounded-[40px_40px_40px_10px] border border-border bg-surface/80 p-8 shadow-glow md:grid-cols-2 md:p-12">
        <SectionTitle eyebrow="budget" title="Sur devis, après le cadrage." id="prix" />
        <p className="text-lg">
          Chaque app est différente, donc chaque prix aussi. Le cadrage permet de chiffrer précisément le développement, l&apos;hébergement
          et la maintenance : tu sais ce que tu paies avant qu&apos;on commence.
        </p>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-8 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/15 p-8 md:p-14">
        <div className="min-w-0 max-w-2xl">
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.035em] md:text-5xl">Une galère que les apps du store ne règlent pas ?</h2>
          <p className="mt-4 text-lg text-text">Décris-la moi en quelques lignes, je te dis si une app sur mesure a du sens.</p>
        </div>
        <TrackedLink
          href="/contact"
          event="cta_click"
          eventParams={{ cta: "app_sur_mesure", location: "custom_app_bottom" }}
          className="rounded-full bg-structure px-8 py-4 text-lg font-semibold text-bg transition hover:opacity-90"
        >
          En parler <span aria-hidden>→</span>
        </TrackedLink>
      </section>
      <ServiceJsonLd name="Développement d'app Shopify sur mesure" description="Conception et développement d'une app Shopify sur mesure, sur devis après cadrage." path="/services/app-sur-mesure" />
      <FilJsonLd pages={[["Services", "/services"], ["App sur mesure", "/services/app-sur-mesure"]]} />
    </div>
  );
}
