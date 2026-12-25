import Link from "next/link";
import { TrackedLink } from "@/components/TrackedLink";
import { GererCookies } from "@/components/Consentement";
import { siteContent } from "@/content/siteContent";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-border">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-3">
          <p className="text-lg font-bold tracking-[-0.02em] text-structure">{siteContent.site.name}</p>
          <p className="text-sm">Développeur Shopify &amp; stratège e-commerce, Lille &amp; remote.</p>
          <a
            href={`mailto:${siteContent.site.email}`}
            className="inline-block font-mono text-xs text-structure underline decoration-accent underline-offset-4"
          >
            {siteContent.site.email}
          </a>
        </div>
        <nav aria-label="Pied de page" className="space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink">/ le site</p>
          <ul className="space-y-1.5 text-sm">
            {siteContent.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-text/80 hover:text-structure">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/diagnostic" className="text-text/80 hover:text-structure">
                Diagnostic gratuit
              </Link>
            </li>
          </ul>
        </nav>
        <div className="space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink">/ ailleurs</p>
          <ul className="space-y-1.5 text-sm">
            {siteContent.contact.links.map((link) => (
              <li key={link.label}>
                <TrackedLink
                  href={link.href}
                  className="text-text/80 hover:text-structure"
                  target="_blank"
                  rel="noreferrer"
                  event="outbound_link_click"
                  eventParams={{ label: link.label, location: "footer" }}
                >
                  {link.label} ↗
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl border-t border-border px-6 py-5 font-mono text-[11px] text-muted">
        <p className="mb-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
          <Link href="/mentions-legales" className="py-1 hover:text-structure">Mentions légales</Link>
          <Link href="/confidentialite" className="py-1 hover:text-structure">Confidentialité</Link>
          <GererCookies className="py-1 hover:text-structure" />
        </p>
        © {new Date().getFullYear()} {siteContent.site.name} · Mathieu Jardin, micro-entrepreneur
      </div>
    </footer>
  );
}
