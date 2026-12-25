"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { bilan, questions, reponses, resume, type Reponse, type Reponses } from "@/content/diagnostic";
import { pushDataLayerEvent } from "@/lib/analytics";
import { siteContent } from "@/content/siteContent";
import { cn } from "@/lib/utils";

const CLE = "grdn-diagnostic";
const FORMSPREE = `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID || "xojpqzyj"}`;
/** Sur la maquette, le formulaire n'envoie rien. */
const MAQUETTE = process.env.NEXT_PUBLIC_MAQUETTE === "1";

const champ =
  "mt-2 w-full rounded-[16px_16px_16px_4px] border-[1.5px] border-border bg-bg px-4 py-3 text-base text-text placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-structure";

export function Diagnostic() {
  const [r, setR] = useState<Reponses>({});
  const [i, setI] = useState(0);
  const titre = useRef<HTMLHeadingElement>(null);
  const bouge = useRef(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(CLE) || "null");
      if (s && typeof s.i === "number" && s.r && typeof s.r === "object") {
        const connues: Reponses = {};
        for (const q of questions) if (reponses.some((x) => x.key === s.r[q.id])) connues[q.id] = s.r[q.id];
        const premier = questions.findIndex((q) => !connues[q.id]);
        setR(connues);
        setI(Math.max(0, Math.min(Math.floor(s.i), premier < 0 ? questions.length : premier)));
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!bouge.current) return;
    titre.current?.focus({ preventScroll: true });
    titre.current?.scrollIntoView({ block: "center" });
  }, [i]);

  function va(n: number, next: Reponses = r) {
    bouge.current = true;
    setR(next);
    setI(n);
    try {
      localStorage.setItem(CLE, JSON.stringify({ r: next, i: n }));
    } catch {}
  }

  function repond(k: Reponse) {
    if (i === 0) pushDataLayerEvent("diagnostic_start");
    if (i === questions.length - 1) pushDataLayerEvent("diagnostic_complete");
    va(i + 1, { ...r, [questions[i].id]: k });
  }

  if (i >= questions.length) return <Resultat r={r} titre={titre} retour={() => va(questions.length - 1)} recommence={() => va(0, {})} />;

  const q = questions[i];
  return (
    <div className="rounded-[32px_32px_32px_8px] border border-border bg-surface/90 p-6 shadow-[14px_14px_0_var(--accent)] md:p-10">
      <div className="flex items-center justify-between gap-4 text-base text-ink">
        <span>
          Question {i + 1} sur {questions.length}
        </span>
        {i > 0 ? (
          <button type="button" onClick={() => va(i - 1)} className="min-h-[44px] font-semibold text-structure underline decoration-accent decoration-2 underline-offset-4">
            ← Revenir
          </button>
        ) : (
          <span className="flex min-h-[44px] items-center">3 minutes</span>
        )}
      </div>
      <div className="mt-2 flex gap-1.5" aria-hidden>
        {questions.map((x, k) => (
          <span key={x.id} className={cn("h-2 flex-1 rounded-full", k < i ? "bg-structure" : k === i ? "bg-accent" : "bg-structure/10")} />
        ))}
      </div>
      <h2 ref={titre} tabIndex={-1} className="mt-8 text-2xl font-semibold leading-tight tracking-[-0.025em] outline-none md:min-h-[5rem] md:text-3xl">
        {q.question}
      </h2>
      <p className="mt-3 text-text">{q.aide}</p>
      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {reponses.map((x) => (
          <button
            key={x.key}
            type="button"
            aria-pressed={r[q.id] === x.key}
            onClick={() => repond(x.key)}
            className={cn(
              "min-h-[56px] rounded-[20px_20px_20px_6px] border-[1.5px] px-5 py-3 text-left text-lg font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-structure",
              r[q.id] === x.key ? "border-structure bg-structure text-bg" : "border-structure/40 text-structure hover:border-structure hover:bg-structure/5"
            )}
          >
            {x.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Resultat({ r, titre, retour, recommence }: { r: Reponses; titre: React.RefObject<HTMLHeadingElement | null>; retour: () => void; recommence: () => void }) {
  const { enPlace, priorites, ensuite } = bilan(r);
  const [copie, setCopie] = useState<"" | "ok" | "non">("");

  async function copier() {
    try {
      await navigator.clipboard.writeText(resume(r));
      setCopie("ok");
      pushDataLayerEvent("diagnostic_copy");
    } catch {
      setCopie("non");
    }
  }

  return (
    <div data-resultat className="space-y-10">
      <div className="rounded-[40px_40px_40px_10px] bg-structure p-7 md:p-12">
        <h2 ref={titre} tabIndex={-1} className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-bg outline-none md:text-5xl">
          {priorites.length === 0
            ? "Rien à signaler. Franchement, bravo."
            : `${enPlace.length} point${enPlace.length > 1 ? "s" : ""} en place sur ${questions.length}. ${priorites.length > 1 ? `Voilà tes ${priorites.length} priorités.` : "Voilà ta priorité."}`}
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-bg/85">
          {priorites.length === 0
            ? "Ta base est solide. La suite se joue sur le trafic et la fidélité, et tu n'as pas besoin d'un audit pour ça."
            : "Classées par ce qui risque de te coûter le plus de ventes. Commence par la première, laisse les autres attendre."}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={copier} className="min-h-[48px] rounded-full bg-bg px-6 py-3 font-semibold text-structure transition hover:opacity-90">
            {copie === "ok" ? "Copié ✓" : "Copier mon résultat"}
          </button>
          <button type="button" onClick={retour} className="min-h-[48px] rounded-full border-[1.5px] border-bg/50 px-6 py-3 font-semibold text-bg">
            Revenir aux questions
          </button>
          <button type="button" onClick={recommence} className="min-h-[48px] px-3 py-3 font-semibold text-bg underline underline-offset-4">
            Recommencer
          </button>
        </div>
        <p role="status" className="mt-3 text-bg/85 empty:hidden">
          {copie === "non" ? "La copie n'a pas marché. Tu peux sélectionner le texte à la main." : ""}
        </p>
      </div>

      {priorites.length ? (
        <ol className="space-y-6">
          {priorites.map((q, k) => (
            <li key={q.id} className="grid gap-6 rounded-[32px_32px_32px_8px] border border-border bg-surface/80 p-7 shadow-glow md:grid-cols-[1fr_1fr] md:p-10">
              <div>
                <span aria-hidden className="text-7xl font-bold leading-[0.8] text-transparent [-webkit-text-stroke:2px_var(--structure)]">{k + 1}</span>
                <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.025em] md:text-3xl">{q.titre}</h3>
                <p className="mt-3 text-lg text-text">{q.consequence}</p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="rounded-[20px_20px_20px_6px] bg-accent/20 p-5">
                  <p className="font-semibold text-structure">Ce que tu peux faire seul</p>
                  <p className="mt-1 text-text">{q.toi}</p>
                </div>
                <div className="rounded-[20px_20px_20px_6px] border border-border p-5">
                  <p className="font-semibold text-structure">Si tu veux que je m&apos;en occupe</p>
                  <p className="mt-1 text-text">{q.moi}</p>
                  <p className="mt-2 font-semibold text-ink">{q.offre}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      ) : null}

      {ensuite.length || enPlace.length ? (
        <div className="grid gap-8 md:grid-cols-2">
          {ensuite.length ? (
            <div>
              <h3 className="text-xl font-semibold">Ensuite, quand ce sera fait</h3>
              <ul className="mt-3 text-base">
                {ensuite.map((q) => (
                  <li key={q.id} className="border-t border-border py-3">{q.titre}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {enPlace.length ? (
            <div>
              <h3 className="text-xl font-semibold">Déjà en place, n&apos;y touche pas</h3>
              <ul className="mt-3 text-base">
                {enPlace.map((q) => (
                  <li key={q.id} className="border-t border-border py-3">
                    <span aria-hidden className="mr-2 font-bold text-ink">✓</span>
                    {q.sujet}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}

      <Envoi r={r} />
    </div>
  );
}

function Envoi({ r }: { r: Reponses }) {
  const [site, setSite] = useState("");
  const [email, setEmail] = useState("");
  const [etat, setEtat] = useState<"" | "invalide" | "envoi" | "ok" | "erreur" | "maquette">("");

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    if (site.trim().length < 4 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setEtat("invalide");
    if (MAQUETTE) return setEtat("maquette");
    setEtat("envoi");
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, boutique: site, message: resume(r) })
      });
      setEtat(res.ok ? "ok" : "erreur");
      pushDataLayerEvent("diagnostic_submit", { status: res.ok ? "success" : "error" });
    } catch {
      setEtat("erreur");
    }
  }

  return (
    <section aria-labelledby="envoi" className="grid gap-8 rounded-[40px_40px_40px_10px] border border-accent/40 bg-accent/20 p-7 md:grid-cols-2 md:p-12">
      <div>
        <h2 id="envoi" className="text-3xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">Tu veux un deuxième avis ?</h2>
        <p className="mt-4 text-lg text-text">
          Envoie-moi ton résultat avec l&apos;adresse de ta boutique. Je vais voir, et je te dis sous 24h si je suis d&apos;accord avec ces priorités. C&apos;est gratuit, et
          ça ne t&apos;engage à rien.
        </p>
        <p className="mt-3 text-text">Tes réponses restent dans ton navigateur tant que tu n&apos;envoies rien. Ton email me sert à te répondre, pas à t&apos;inscrire quelque part.</p>
      </div>
      {etat === "ok" ? (
        <p role="status" className="self-center text-xl font-semibold text-structure">C&apos;est envoyé. Je te réponds sous 24h.</p>
      ) : (
        <form onSubmit={envoyer} noValidate className="space-y-4">
          <div>
            <label htmlFor="diag-site" className="font-semibold text-structure">L&apos;adresse de ta boutique</label>
            <input id="diag-site" name="boutique" inputMode="url" autoComplete="url" value={site} onChange={(e) => setSite(e.target.value)} placeholder="maboutique.fr" className={champ} />
          </div>
          <div>
            <label htmlFor="diag-email" className="font-semibold text-structure">Ton email</label>
            <input id="diag-email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="toi@maboutique.fr" className={champ} />
          </div>
          <button type="submit" disabled={etat === "envoi"} className="min-h-[52px] rounded-full bg-structure px-7 py-3.5 font-semibold text-bg transition hover:opacity-90 disabled:opacity-60">
            {etat === "envoi" ? "Envoi…" : "Envoyer à Mathieu"} <span aria-hidden>→</span>
          </button>
          <p role="status" className="font-semibold text-structure empty:hidden">
            {etat === "invalide" ? "Il me faut l'adresse de ta boutique et un email valide." : ""}
            {etat === "maquette" ? "Ceci est une maquette : rien n'a été envoyé." : ""}
            {etat === "erreur" ? `L'envoi n'a pas marché. Écris-moi à ${siteContent.site.email}.` : ""}
          </p>
        </form>
      )}
      <p className="text-text md:col-span-2">
        Tu préfères avancer seul ? C&apos;est très bien aussi.{" "}
        <Link href="/services/ameliorer-boutique-shopify" className="font-semibold text-structure underline decoration-structure/40 underline-offset-4">
          Cette page t&apos;explique par où commencer
        </Link>
        .
      </p>
    </section>
  );
}
