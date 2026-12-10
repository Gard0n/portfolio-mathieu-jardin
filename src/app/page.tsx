import Link from "next/link";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Section } from "@/components/Section";
import { Squiggle } from "@/components/Squiggle";
import { siteContent } from "@/content/siteContent";

const metrics = [
  { value: "+49 %", label: "de commandes en 2026" },
  { value: "82,5 %", label: "de clients récurrents" },
  { value: "×2,7", label: "abonnés actifs en un an" },
  { value: "3", label: "apps Shopify maison" }
];

const availability = [
  "Missions freelance ouvertes",
  "Réponse sous 24h",
  "Remote & Lille"
];

export default function HomePage() {
  const { home } = siteContent;

  return (
    <div className="space-y-16">
      <section className="reveal rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-8 shadow-glow md:p-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr] md:items-center">
          <div>
            <h1 className="text-6xl font-semibold tracking-tight md:text-7xl">
              {home.heroTitle}
            </h1>
            <Squiggle className="mt-1 h-3 w-40 text-accent md:w-52" />
            <p className="mt-5 whitespace-pre-line text-lg text-text">{home.heroSubtitle}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {home.specialties.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-bg/60 px-3 py-1 text-xs font-medium text-muted"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                href="/contact"
                size="lg"
                trackEvent="cta_click"
                trackParams={{ cta: "travailler_ensemble", location: "home_hero" }}
              >
                Travailler ensemble
              </Button>
              {home.ctas.map((cta) => (
                <Button
                  key={cta.href}
                  href={cta.href}
                  variant="secondary"
                  trackEvent="cta_click"
                  trackParams={{ cta: cta.label, location: "home_hero" }}
                >
                  {cta.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="rounded-[24px_24px_24px_6px] border border-accent/30 bg-accent/5 p-6">
            <p className="text-sm font-semibold text-text">Disponibilité</p>
            <ul className="mt-4 space-y-3 text-sm">
              {availability.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="flex flex-wrap items-stretch justify-center divide-x divide-border border-y border-border">
        {metrics.map((m) => (
          <div key={m.label} className="min-w-[140px] flex-1 px-6 py-8 text-center">
            <p className="text-3xl font-semibold text-accent md:text-4xl">{m.value}</p>
            <p className="mt-1 text-xs text-muted">{m.label}</p>
          </div>
        ))}
        <p className="w-full border-t border-border px-6 py-3 text-center font-mono text-[11px] text-muted">
          Réalisé en alternance chez Animaux Vie &amp; Santé · janv.–nov. 2026 face à 2025 ·{" "}
          <Link href="/etudes-de-cas/un-an-sur-shopify-avs" className="underline decoration-accent underline-offset-4 hover:text-text">
            voir l&apos;étude de cas
          </Link>
        </p>
      </section>

      <Section title="Ils en parlent" description="Retours de personnes avec qui j'ai travaillé.">
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="md:p-8">
            <p className="text-sm leading-relaxed">
              &ldquo;Proactif et fiable. J&apos;ai pu travailler avec lui pendant plusieurs mois et je suis très satisfait de son implication, son autonomie et sa communication claire. Ça m&apos;a permis d&apos;avancer sur des sujets commerciaux importants.&rdquo;
            </p>
            <p className="mt-4 text-xs text-muted">Co-fondateur, entreprise e-commerce</p>
          </Card>
          <Card className="md:p-8">
            <p className="text-sm leading-relaxed">
              &ldquo;Professionnel dans son travail. Il va au bout de ses idées et a totalement compris les enjeux du marketing et de la communication. La bonne personne pour un projet sérieux.&rdquo;
            </p>
            <p className="mt-4 text-xs text-muted">Entrepreneur, secteur tech &amp; influence</p>
          </Card>
        </div>
      </Section>
    </div>
  );
}
