"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* Google Tag Manager ne se charge qu'après un « oui ». Refus, silence ou choix expiré : rien ne se charge. */

const GTM_ID = "GTM-WXPZP388";
const CLE = "grdn-cookies";
const SIX_MOIS = 1000 * 60 * 60 * 24 * 182;
const OUVRIR = "grdn:cookies";

type Choix = "oui" | "non";

function lire(): Choix | null {
  try {
    const c = JSON.parse(localStorage.getItem(CLE) || "null");
    if (c && (c.choix === "oui" || c.choix === "non") && Date.now() - c.date < SIX_MOIS) return c.choix;
  } catch {}
  return null;
}

function chargerGtm() {
  if (document.getElementById("gtm-script")) return;
  // Ce qui s'est passé avant l'accord n'est pas transmis.
  window.dataLayer = [{ "gtm.start": Date.now(), event: "gtm.js" }];
  const s = document.createElement("script");
  s.id = "gtm-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

function effacerCookiesGoogle() {
  const hote = location.hostname;
  for (const c of document.cookie.split(";")) {
    const nom = c.split("=")[0].trim();
    if (!/^_g(a|id|at|cl)/.test(nom)) continue;
    for (const d of ["", `; domain=${hote}`, `; domain=.${hote}`]) document.cookie = `${nom}=; Max-Age=0; path=/${d}`;
  }
}

export function Consentement() {
  const [ouvert, setOuvert] = useState(false);

  useEffect(() => {
    const choix = lire();
    if (choix === "oui") chargerGtm();
    if (!choix) setOuvert(true);
    const f = () => setOuvert(true);
    window.addEventListener(OUVRIR, f);
    return () => window.removeEventListener(OUVRIR, f);
  }, []);

  function choisir(choix: Choix) {
    try {
      localStorage.setItem(CLE, JSON.stringify({ choix, date: Date.now() }));
    } catch {}
    setOuvert(false);
    if (choix === "oui") return chargerGtm();
    effacerCookiesGoogle();
    // Un script déjà chargé ne se décharge pas : on repart d'une page propre.
    if (document.getElementById("gtm-script")) location.reload();
  }

  if (!ouvert) return null;
  const bouton = "min-h-[48px] flex-1 rounded-full bg-bg px-6 py-3 font-semibold text-structure transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent";
  return (
    <section
      aria-label="Cookies"
      className="fixed inset-x-3 bottom-3 z-[60] rounded-[28px_28px_28px_8px] bg-structure p-5 shadow-soft sm:left-auto sm:right-5 sm:w-[26rem] sm:p-6"
    >
      <p className="text-bg">
        Je peux compter les visites avec Google, pour voir ce qui sert et ce qui ne sert à rien ? Si c&apos;est non, le site marche pareil.{" "}
        <Link href="/confidentialite" className="font-semibold text-bg underline underline-offset-4">
          En savoir plus
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choisir("non")} className={bouton}>
          Refuser
        </button>
        <button type="button" onClick={() => choisir("oui")} className={bouton}>
          Accepter
        </button>
      </div>
    </section>
  );
}

export function GererCookies({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OUVRIR))} className={className}>
      Gérer mes cookies
    </button>
  );
}
