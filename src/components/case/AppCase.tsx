import { Squiggle } from "@/components/Squiggle";
import { BackLink, CaseCta, Fiche, Quotes, SectionTitle, StatBand, type Stat } from "@/components/case/CaseKit";
import { cn } from "@/lib/utils";

type Tone = "surface" | "accent" | "structure";

export function AppCase({
  num,
  name,
  hook,
  lede,
  tone,
  heroVisual,
  fiche,
  stack,
  problemTitle,
  problem,
  howTitle,
  how,
  features,
  resultsTitle,
  resultsNote,
  results,
  quotes,
  next
}: {
  num: string;
  name: string;
  hook: string;
  lede: string;
  tone: Tone;
  heroVisual: React.ReactNode;
  fiche: [string, string][];
  stack: string[];
  problemTitle: string;
  problem: string;
  howTitle: string;
  how: React.ReactNode;
  features: [string, string][];
  resultsTitle: string;
  resultsNote: string;
  results: Stat[];
  quotes: string[];
  next: { href: string; label: string; num: string; title: string };
}) {
  const dark = tone === "structure";
  return (
    <div className="space-y-24">
      <section
        className={cn(
          "reveal grid items-center gap-12 rounded-[40px_40px_40px_10px] p-8 md:grid-cols-[1.3fr_0.9fr] md:p-14",
          tone === "surface" && "border border-border bg-surface/80 shadow-glow",
          tone === "accent" && "border border-accent/40 bg-accent/15",
          dark && "bg-structure"
        )}
      >
        <div className="min-w-0">
          <span className={dark ? "[&_a]:text-bg/75" : undefined}>
            <BackLink />
          </span>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <span
              aria-hidden
              className={cn(
                "text-[120px] font-bold leading-[0.75] tracking-[-0.05em] text-transparent md:text-[150px]",
                dark ? "[-webkit-text-stroke:2px_var(--accent)]" : "[-webkit-text-stroke:2px_var(--structure)]"
              )}
            >
              {num}
            </span>
            <div className="flex flex-col items-start gap-2">
              {["Née en alternance chez AVS", "Version publique · bientôt"].map((b) => (
                <span
                  key={b}
                  className={cn(
                    "rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em]",
                    dark ? "border-bg/40 text-bg/80" : "border-accent/60 text-accent"
                  )}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
          <p className={cn("mt-8 font-mono text-sm font-bold", dark ? "text-bg/80" : "text-accent")}>{name}</p>
          <h1 className={cn("mt-2 text-4xl font-semibold leading-[1] tracking-[-0.04em] md:text-6xl", dark && "text-bg")}>{hook}</h1>
          <Squiggle className="mt-4 h-3 w-48 text-accent" />
          <p className={cn("mt-6 max-w-2xl text-lg", dark ? "text-bg/85" : "text-text")}>{lede}</p>
        </div>
        <div className="min-w-0">{heroVisual}</div>
      </section>

      <section aria-labelledby="probleme" className="grid gap-10 md:grid-cols-[1.4fr_0.9fr] md:items-start">
        <div className="min-w-0 space-y-5">
          <SectionTitle eyebrow="le problème" title={problemTitle} id="probleme" />
          <p className="text-lg">{problem}</p>
        </div>
        <Fiche rows={fiche} stack={stack} />
      </section>

      <section aria-labelledby="comment" className="space-y-8">
        <SectionTitle eyebrow="comment ça marche" title={howTitle} id="comment" />
        {how}
      </section>

      <section aria-labelledby="fonctions" className="space-y-8">
        <SectionTitle eyebrow="ce que fait l'app" title="Une app, une seule mission." id="fonctions" />
        <div className="grid gap-5 md:grid-cols-3">
          {features.map(([t, d]) => (
            <div key={t} className="rounded-[28px_28px_28px_8px] border border-border bg-surface/80 p-6 shadow-glow">
              <h3 className="text-xl font-semibold leading-tight">{t}</h3>
              <p className="mt-2 text-sm">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <StatBand eyebrow="résultats" title={resultsTitle} stats={results} source={resultsNote} />

      <Quotes items={quotes} />

      <CaseCta
        eyebrow="Besoin d'un outil sur mesure ?"
        title="Ta boutique a une galère que les apps du store ne règlent pas ?"
        line="App Shopify sur mesure · sur devis, selon le projet"
        button="Voir le sur mesure"
        href="/services/app-sur-mesure"
        next={next}
      />
    </div>
  );
}
