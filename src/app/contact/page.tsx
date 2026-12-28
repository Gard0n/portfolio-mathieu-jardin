import { ContactForm } from "@/components/ContactForm";
import { Squiggle } from "@/components/Squiggle";
import { TrackedLink } from "@/components/TrackedLink";
import { SectionTitle, Steps } from "@/components/case/CaseKit";
import { siteContent } from "@/content/siteContent";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "Contacter un freelance Shopify à Lille",
  description:
    "Une boutique à créer, à migrer ou à améliorer ? Écris-moi en quelques lignes, je réponds sous 24h. Basé à Lille, à distance partout en France.",
  path: "/contact"
});

const links = [
  { label: "email", value: siteContent.site.email, href: `mailto:${siteContent.site.email}`, external: false },
  ...siteContent.contact.links.map((l) => ({
    label: l.label,
    value: l.label === "LinkedIn" ? "/in/mathieujardin ↗" : "Gard0n ↗",
    href: l.href,
    external: true
  }))
];

export default function ContactPage() {
  return (
    <div className="space-y-20">
      <section className="reveal">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-ink">/ contact</p>
        <h1 className="text-6xl font-bold leading-[0.9] tracking-[-0.045em] md:text-9xl">
          On en parle<span className="text-accent-hover"> ?</span>
        </h1>
        <Squiggle className="mt-5 h-3 w-56 text-accent" />
        <p className="mt-6 max-w-2xl text-xl leading-relaxed">
          Une boutique à lancer, à migrer, à faire grandir, ou une app qui manque. Quelques lignes suffisent, je te réponds sous
          24h.
        </p>
      </section>

      <section className="grid items-start gap-8 md:grid-cols-[1.5fr_0.9fr]">
        <div className="rounded-[40px_40px_40px_10px] border border-border bg-surface/80 p-7 shadow-glow md:p-10">
          <ContactForm />
        </div>
        <aside className="space-y-5">
          <div className="space-y-3 rounded-[32px_32px_32px_8px] bg-structure p-8">
            <p className="font-mono text-xs text-bg/75">
              <span className="text-accent">●</span> disponible
            </p>
            <p className="text-2xl font-bold leading-tight text-bg">Missions freelance ouvertes.</p>
            <p className="text-[15px] text-bg/85">
              Réponse sous 24h en semaine. Basé à Lille, en remote partout en France, déplacements possibles.
            </p>
          </div>
          <dl className="space-y-4 rounded-[24px_24px_24px_6px] border border-border bg-surface/80 p-6 font-mono text-[13px]">
            {links.map((l) => (
              <div key={l.label}>
                <dt className="text-[11px] uppercase text-muted">{l.label}</dt>
                <dd className="mt-1">
                  <TrackedLink
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noreferrer" : undefined}
                    event="outbound_link_click"
                    eventParams={{ label: l.label, location: "contact_page" }}
                    className="text-structure underline decoration-accent underline-offset-4"
                  >
                    {l.value}
                  </TrackedLink>
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section aria-labelledby="ensuite" className="space-y-8">
        <SectionTitle eyebrow="et ensuite ?" title="Trois étapes avant de commencer." id="ensuite" />
        <Steps
          items={[
            ["Tu m'écris", "Quelques lignes sur ta boutique et ce que tu cherches."],
            ["Je te réponds", "Sous 24h, avec mes premières questions."],
            ["On cadre", "30 minutes d'échange, puis un devis détaillé."]
          ]}
        />
      </section>
    </div>
  );
}
