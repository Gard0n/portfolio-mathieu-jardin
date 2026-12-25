"use client";

import { useId, useState } from "react";
import { Bullets } from "@/components/case/CaseKit";
import { cn } from "@/lib/utils";

export type Cas = { label: string; title: string; body: string; plan: string[]; first: string; price: string };

/** Le visiteur choisit sa situation, la solution s'adapte. */
export function Choix({ cas, legend, planLabel = "Ce que je te propose", firstLabel = "Par où on commence" }: { cas: Cas[]; legend: string; planLabel?: string; firstLabel?: string }) {
  const [i, setI] = useState(0);
  const id = useId();
  const c = cas[i];
  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <div role="group" aria-label={legend} className="flex flex-col gap-3">
        {cas.map((x, k) => (
          <button
            key={x.label}
            type="button"
            aria-pressed={k === i}
            aria-controls={id}
            onClick={() => setI(k)}
            className={cn(
              "min-h-[56px] rounded-[20px_20px_20px_6px] border-[1.5px] px-5 py-4 text-left text-lg font-semibold leading-snug transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-structure",
              k === i ? "border-structure bg-structure text-bg" : "border-border bg-surface/80 text-structure hover:border-structure"
            )}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div id={id} aria-live="polite" className="flex flex-col gap-5 rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-7 shadow-glow md:p-9">
        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.025em] md:text-3xl">{c.title}</h3>
        <p className="text-text">{c.body}</p>
        <div>
          <p className="mb-3 text-sm font-semibold text-ink">{planLabel}</p>
          <Bullets items={c.plan} />
        </div>
        <div className="rounded-[20px_20px_20px_6px] bg-accent/15 p-5">
          <p className="text-sm font-semibold text-ink">{firstLabel}</p>
          <p className="mt-1 text-text">{c.first}</p>
        </div>
        <p className="mt-auto border-t border-dashed border-border pt-4 text-lg font-bold text-structure">{c.price}</p>
      </div>
    </div>
  );
}
