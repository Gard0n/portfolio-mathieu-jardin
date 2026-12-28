import Image from "next/image";
import { BackLink, CaseCta, Figure, Quotes, SectionTitle } from "@/components/case/CaseKit";
import { Squiggle } from "@/components/Squiggle";
import { cn } from "@/lib/utils";
import { EtudeJsonLd, FilJsonLd, seo } from "@/lib/seo";

export const metadata = seo({
  title: "Étude de cas : une newsletter de 40 000 contacts",
  description:
    "Reprendre une newsletter de 40 000 contacts sans la casser : bascule par paliers, nettoyage, 3 emails par semaine et 42,6 % d'ouverture moyenne.",
  path: "/etudes-de-cas/newsletter-chat-avs",
  article: { publie: "2026-12-10", modifie: "2026-12-10" }
});

const ramp = [
  { label: "2 août", value: 2995, kind: "ramp" },
  { label: "", value: 5966, kind: "ramp" },
  { label: "", value: 11916, kind: "ramp" },
  { label: "9 août", value: 22670, kind: "ramp" },
  { label: "11 août", value: 42562, kind: "peak" },
  { label: "30 août", value: 29383, kind: "clean" },
  { label: "déc. 2026", value: 33614, kind: "now" }
] as const;
const MAX = 42562;

const kpis = [
  { value: "42,6 %", label: "d'ouverture en moyenne, sur 161 envois en 12 mois", dark: true },
  { value: "0,14 %", label: "de désabonnement par envoi" },
  { value: "+14 %", label: "de profils depuis le nettoyage, 29 400 → 33 600" },
  { value: "3 / sem.", label: "lundi, mercredi, samedi, toute l'année" }
];

const flows = [
  { title: "Welcome Pack Chat", sub: "depuis juil. 2025", shared: false },
  { title: "Pop-up de bienvenue", sub: "depuis nov. 2025", shared: false },
  { title: "Welcome Pack pour une nouvelle source de contacts", sub: "depuis mars 2026", shared: false },
  { title: "Post-achat", sub: "commun chien et chat", shared: true },
  { title: "Panier abandonné", sub: "commun chien et chat", shared: true }
];

export default function NewsletterCaseStudy() {
  return (
    <div className="space-y-24">
      <section className="reveal grid items-center gap-12 rounded-[40px_40px_40px_10px] bg-structure p-8 md:grid-cols-[1.4fr_0.8fr] md:p-14">
        <div className="min-w-0">
          <span className="[&_a]:text-bg/75 [&_a:hover]:text-bg">
            <BackLink />
          </span>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <span aria-hidden className="text-[120px] font-bold leading-[0.75] tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_var(--accent)] md:text-[160px]">
              02
            </span>
            <span className="rounded-full border border-bg/40 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-bg/80">Réalisé en alternance</span>
          </div>
          <h1 className="mt-8 text-4xl font-semibold leading-[1] tracking-[-0.04em] text-bg md:text-6xl">
            Reprendre une newsletter de 40 000 contacts, sans la casser.
          </h1>
          <Squiggle className="mt-4 h-3 w-48 text-accent" />
          <p className="mt-6 max-w-2xl text-lg text-bg/85">
            En août 2025, la newsletter Chat d&apos;Animaux Vie &amp; Santé passe sur un nouvel outil. Je l&apos;ai reprise :
            bascule progressive, grand ménage dans la liste, puis trois emails par semaine, écrits de A à Z.
          </p>
        </div>
        <div className="pb-5 pr-5">
          <Image
            src="/etudes/newsletter-avs.jpg"
            alt="Extrait d'une newsletter Chat Vie et Santé"
            width={1000}
            height={995}
            className="aspect-[4/5] h-auto w-full rotate-2 rounded-[32px_32px_32px_8px] object-cover object-top shadow-[20px_20px_0_var(--accent)]"
          />
        </div>
      </section>

      <section aria-label="Chiffres clés" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div
            key={k.label}
            className={cn(
              "rounded-[24px_24px_24px_6px] p-6",
              k.dark ? "bg-structure" : "border border-border bg-surface/80 shadow-glow"
            )}
          >
            <p className={cn("text-5xl font-bold leading-none tracking-[-0.04em]", k.dark ? "text-bg" : "text-structure")}>{k.value}</p>
            <p className={cn("mt-3 font-mono text-xs leading-relaxed", k.dark ? "text-bg/75" : "text-muted")}>{k.label}</p>
          </div>
        ))}
      </section>

      <Figure
        shot={{
          src: "/etudes/accueil-chat-newsletter.jpg",
          width: 1411,
          height: 650,
          alt: "Accueil de l'univers chat : inscription à la newsletter en tête de page",
          caption: "Sur le site, l'inscription à la newsletter Chat est le premier bloc de l'accueil chat."
        }}
      />

      <section aria-labelledby="bascule" className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <div className="min-w-0 space-y-4">
          <SectionTitle eyebrow="la bascule" title="Monter en charge, puis faire le ménage." id="bascule" />
          <p>
            Envoyer d&apos;un coup à 40 000 personnes depuis un nouvel outil, c&apos;est le meilleur moyen de finir en spam. Les
            premiers envois sont donc partis par paliers, en doublant à chaque fois, avant d&apos;ouvrir la liste complète le
            11 août.
          </p>
          <p>
            Fin août, les contacts inactifs sont sortis de la liste. Moins de monde, mais des gens qui lisent : c&apos;est cette
            base-là qui a grandi ensuite.
          </p>
        </div>
        <div className="rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-6 shadow-glow md:p-8">
          <div
            role="img"
            aria-label="Destinataires : montée de 3 000 à 22 700 du 2 au 9 août 2025, liste complète de 42 600 le 11 août, 29 400 après nettoyage le 30 août, 33 600 en décembre 2026"
            className="flex h-[320px] items-end gap-2 md:gap-3"
          >
            {ramp.map((r, i) => (
              <div key={i} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2">
                <span className={cn("font-mono text-[10px] text-structure md:text-xs", r.kind !== "ramp" && "font-bold")}>
                  {(r.value / 1000).toFixed(1).replace(".", ",")}k
                </span>
                <span
                  className={cn(
                    "w-full rounded-[10px_10px_3px_3px]",
                    r.kind === "ramp" && "bg-accent/40",
                    r.kind === "peak" && "bg-accent",
                    (r.kind === "clean" || r.kind === "now") && "bg-structure",
                    r.kind === "now" && "outline-dashed outline-2 outline-offset-2 outline-accent"
                  )}
                  style={{ height: `${Math.round((r.value / MAX) * 240)}px` }}
                />
                <span className="h-4 font-mono text-[10px] text-muted">{r.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-5 font-mono text-[11px] text-muted">
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-accent/40" />envois progressifs</span>
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-accent" />liste complète</span>
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-structure" />après nettoyage, puis aujourd&apos;hui</span>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-8 shadow-glow">
          <SectionTitle eyebrow="le rythme" title="12 à 15 emails par mois, sans trou." />
          <div role="img" aria-label="Un mois type : 4 semaines, envois le lundi, le mercredi et le samedi" className="mt-7 space-y-2.5">
            {[1, 2, 3, 4].map((w) => (
              <div key={w} className="flex items-center gap-2.5">
                <span className="w-16 font-mono text-xs text-muted">sem. {w}</span>
                {["lun.", "mer.", "sam."].map((d) => (
                  <span key={d} className="flex h-11 w-14 items-center justify-center rounded-[12px_12px_12px_3px] bg-structure font-mono text-[11px] text-bg">
                    {d}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-5 font-mono text-xs">Rédaction complète de chaque envoi : sujet, texte, appel à l&apos;action.</p>
        </div>
        <div className="rounded-[32px_32px_32px_8px] border border-accent/30 bg-accent/10 p-8">
          <SectionTitle eyebrow="les automatisations" title="Les flows en place." />
          <ul className="mt-5">
            {flows.map((f) => (
              <li key={f.title} className="flex items-start gap-3.5 border-t border-border py-3">
                <span aria-hidden className={cn("mt-1.5 h-3 w-3 shrink-0 rounded-full", f.shared ? "bg-accent" : "bg-structure")} />
                <div>
                  <p className="font-semibold text-structure">{f.title}</p>
                  <p className="font-mono text-xs">{f.sub}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="honnete" className="grid items-center gap-10 rounded-[40px_40px_40px_10px] border border-accent/30 bg-accent/10 p-8 md:grid-cols-[1.2fr_0.8fr] md:p-12">
        <div className="min-w-0 space-y-4">
          <SectionTitle eyebrow="pour être honnête" title="L'ouverture baisse, et ça se travaille." id="honnete" />
          <p>
            Le taux d&apos;ouverture est passé de 46,5 % en décembre 2025 à 37,6 % en novembre 2026. Ça reste un bon niveau, mais
            la tendance est claire. Je ne me présente pas comme expert de l&apos;emailing : ce projet m&apos;a appris la rigueur
            d&apos;un rythme et l&apos;importance d&apos;une base propre, pas tous les leviers de l&apos;outil.
          </p>
        </div>
        <div role="img" aria-label="Taux d'ouverture : 46,5 % en décembre 2025, 37,6 % en novembre 2026" className="space-y-4">
          <div>
            <div className="mb-1.5 flex justify-between font-mono text-xs text-muted"><span>déc. 2025</span><span>46,5 %</span></div>
            <div className="h-7 w-full rounded-[14px_14px_14px_4px] bg-accent" />
          </div>
          <div>
            <div className="mb-1.5 flex justify-between font-mono text-xs font-bold text-structure"><span>nov. 2026</span><span>37,6 %</span></div>
            <div className="h-7 w-[81%] rounded-[14px_14px_14px_4px] bg-structure" />
          </div>
        </div>
      </section>

      <Quotes
        items={[
          "Une liste propre vaut mieux qu'une grosse liste.",
          "On ne bascule pas 40 000 contacts d'un coup.",
          "Tenir 3 envois par semaine, c'est d'abord une question d'organisation.",
          "Le chiffre à surveiller, c'est la tendance, pas le record."
        ]}
      />

      <CaseCta
        eyebrow="Envie d'en parler ?"
        title="Ta newsletter mérite mieux qu'un envoi de temps en temps ?"
        line="Rédaction, rythme et nettoyage de base : on regarde ensemble ce qui a du sens."
        button="En parler"
        href="/contact"
        next={{ href: "/etudes-de-cas/grdn-bonus", label: "Étude suivante", num: "03", title: "Bonus : le cadeau automatique" }}
      />
      <EtudeJsonLd
        titre="Étude de cas : une newsletter de 40 000 contacts"
        description="Reprendre une newsletter de 40 000 contacts sans la casser : bascule par paliers, nettoyage, 3 emails par semaine et 42,6 % d'ouverture moyenne."
        path="/etudes-de-cas/newsletter-chat-avs"
        publie="2026-12-10"
        modifie="2026-12-10"
        image="/etudes/newsletter-avs.jpg"
      />
      <FilJsonLd pages={[["Études de cas", "/etudes-de-cas"], ["Étude de cas : une newsletter de 40 000 contacts", "/etudes-de-cas/newsletter-chat-avs"]]} />
    </div>
  );
}
