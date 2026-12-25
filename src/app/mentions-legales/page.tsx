import type { Metadata } from "next";
import Link from "next/link";
import { champsManquants, legal } from "@/content/legal";
import { siteContent } from "@/content/siteContent";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Qui édite et qui héberge le site grdn.fr.",
  alternates: { canonical: "/mentions-legales/" }
};

export default function MentionsLegalesPage() {
  const manque = champsManquants();
  if (manque.length && process.env.NODE_ENV === "production" && process.env.LEGAL_INCOMPLET !== "1") {
    throw new Error(`Mentions légales incomplètes. À remplir dans src/content/legal.ts : ${manque.join(", ")}`);
  }
  const editeur: [string, string][] = [
    ["Éditeur et directeur de la publication", `${legal.nom}, entrepreneur individuel (EI)`],
    ["Adresse", legal.adresse || "à compléter"],
    ["Téléphone", legal.telephone || "à compléter"],
    ["Email", siteContent.site.email],
    ["Registre national des entreprises", legal.siren ? `SIREN ${legal.siren}` : "à compléter"],
    ...(legal.tva ? ([["TVA intracommunautaire", legal.tva]] as [string, string][]) : [])
  ];
  const hebergeur: [string, string][] = [
    ["Hébergeur", legal.hebergeur.nom],
    ["Adresse", legal.hebergeur.adresse],
    ["Téléphone", legal.hebergeur.telephone || "à compléter"]
  ];
  return (
    <div className="max-w-3xl space-y-12">
      <h1 className="text-5xl font-bold leading-[0.95] tracking-[-0.045em] md:text-6xl">Mentions légales</h1>
      {[
        ["Qui édite ce site", editeur] as const,
        ["Qui l'héberge", hebergeur] as const
      ].map(([t, rows]) => (
        <section key={t}>
          <h2 className="text-2xl font-semibold">{t}</h2>
          <dl className="mt-4">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-t border-border py-3 sm:grid-cols-[16rem_1fr]">
                <dt className="text-muted">{k}</dt>
                <dd className="font-medium text-text">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <section>
        <h2 className="text-2xl font-semibold">Textes, images et chiffres</h2>
        <p className="mt-3 text-text">
          Les textes et le code de ce site sont les miens, sauf mention contraire. Les marques et visuels des entreprises citées dans les études de cas leur
          appartiennent. Pour reprendre quelque chose, écris-moi, c&apos;est plus simple.
        </p>
      </section>
      <p>
        Pour savoir ce que deviennent tes données :{" "}
        <Link href="/confidentialite" className="font-semibold text-structure underline decoration-accent decoration-2 underline-offset-4">
          confidentialité et cookies
        </Link>
        .
      </p>
      <p className="text-sm">Dernière mise à jour : {legal.maj}.</p>
    </div>
  );
}
