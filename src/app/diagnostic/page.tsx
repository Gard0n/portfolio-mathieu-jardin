import type { Metadata } from "next";
import { Squiggle } from "@/components/Squiggle";
import { SectionTitle } from "@/components/case/CaseKit";
import { AutresBesoins } from "@/components/besoin/BesoinKit";
import { Diagnostic } from "@/components/besoin/Diagnostic";

export const metadata: Metadata = {
  title: "Diagnostic gratuit de ta boutique en ligne",
  description:
    "10 questions, 3 minutes : découvre les 3 priorités de ta boutique en ligne, ce qu'elles risquent de te coûter et quoi faire. Gratuit, sans compte ni email.",
  alternates: { canonical: "/diagnostic/" }
};

const regles: [string, string][] = [
  ["Pas d'email à donner", "Tu vois ton résultat tout de suite, en entier. Tu m'écris seulement si tu en as envie."],
  ["Pas de fausse note sur 100", "Je ne peux pas noter une boutique que je n'ai pas vue. Je peux t'aider à voir par où commencer."],
  ["Des choses à faire seul", "Chaque priorité vient avec une action que tu peux lancer ce soir, sans payer personne."]
];

export default function DiagnosticPage() {
  return (
    <div className="space-y-20">
      <section className="reveal grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:has-[[data-resultat]]:grid-cols-1">
        <div className="min-w-0 lg:pt-4">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-ink">/ diagnostic gratuit</p>
          <h1 className="text-[2.6rem] font-bold leading-[0.96] tracking-[-0.045em] sm:text-6xl">
            Qu&apos;est-ce qui coince dans <span className="text-accent-hover">ta boutique en ligne ?</span>
          </h1>
          <Squiggle className="mt-5 h-3 w-56 text-accent" />
          <p className="mt-6 text-lg text-text">
            10 questions simples, sans jargon. À la fin, tu sais quoi réparer en premier, pourquoi, et comment t&apos;y prendre sans moi.
          </p>
        </div>
        <div className="min-w-0"><Diagnostic /></div>
      </section>
      <section aria-labelledby="regles" className="space-y-8">
        <SectionTitle eyebrow="les règles du jeu" title="Un vrai coup de main, pas un piège à emails." id="regles" />
        <div className="grid gap-8 md:grid-cols-3">
          {regles.map(([t, d]) => (
            <div key={t} className="border-t-[3px] border-structure pt-5">
              <h3 className="text-xl font-semibold">{t}</h3>
              <p className="mt-2">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <AutresBesoins current="diagnostic" title="Tu sais déjà ce que tu veux ?" />
    </div>
  );
}
