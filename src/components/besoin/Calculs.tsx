"use client";

import { useId, useState } from "react";

const euro = (n: number) => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
const nombre = (n: number, d = 0) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: d }).format(n);

function Curseur({ label, value, onChange, min, max, step, show }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number; step: number; show: string }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-base text-text">{label}</label>
        <output htmlFor={id} className="whitespace-nowrap text-xl font-bold text-structure">{show}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 h-8 w-full cursor-pointer accent-[var(--structure)]"
      />
    </div>
  );
}

const card = "space-y-5 rounded-[32px_32px_32px_8px] border border-border bg-surface/90 p-6 shadow-[14px_14px_0_var(--accent)] md:p-8";

/* Tarifs France relevés en décembre 2026, à revérifier de temps en temps : https://www.shopify.com/fr/pricing */
export const SHOPIFY = { mensuel: 36, annuel: 27, taux: 0.015, fixe: 0.25, releve: "déc. 2026" };

export function CoutBoutique() {
  const [ventes, setVentes] = useState(30);
  const [panier, setPanier] = useState(45);
  const [annuel, setAnnuel] = useState(false);
  const abo = annuel ? SHOPIFY.annuel : SHOPIFY.mensuel;
  const frais = ventes * (SHOPIFY.fixe + panier * SHOPIFY.taux);
  return (
    <div className={card}>
      <h3 className="text-2xl font-semibold tracking-[-0.02em]">Ce que Shopify te coûte par mois</h3>
      <Curseur label="Commandes par mois" value={ventes} onChange={setVentes} min={0} max={200} step={5} show={nombre(ventes)} />
      <Curseur label="Panier moyen" value={panier} onChange={setPanier} min={10} max={150} step={5} show={euro(panier)} />
      <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-base text-text">
        <input type="checkbox" checked={annuel} onChange={(e) => setAnnuel(e.target.checked)} className="h-5 w-5 accent-[var(--structure)]" />
        Je paie Shopify à l&apos;année
      </label>
      <div className="rounded-[20px_20px_20px_6px] bg-structure p-5" aria-live="polite">
        <p className="text-5xl font-bold leading-none tracking-[-0.04em] text-bg">{euro(abo + frais)}</p>
        <p className="mt-3 text-bg/85">
          {euro(abo)} d&apos;abonnement + {euro(frais)} de frais de carte, pour {euro(ventes * panier)} de ventes.
        </p>
      </div>
      <p className="text-sm">
        Formule Basic, paiement par carte européenne avec Shopify Payments, tarifs relevés en {SHOPIFY.releve}. S&apos;ajoute ton nom de domaine, une fois par an.
      </p>
    </div>
  );
}

export function UneDePlus() {
  const [visites, setVisites] = useState(2000);
  const [ventes, setVentes] = useState(20);
  const [panier, setPanier] = useState(45);
  const taux = (ventes / visites) * 100;
  const plus = visites / 200;
  return (
    <div className={card}>
      <h2 className="text-2xl font-semibold tracking-[-0.02em]">Et si une visite de plus sur 200 achetait ?</h2>
      <Curseur label="Visites par mois" value={visites} onChange={(n) => { setVisites(n); setVentes((v) => Math.min(v, n)); }} min={200} max={10000} step={200} show={nombre(visites)} />
      <Curseur label="Commandes par mois" value={ventes} onChange={setVentes} min={0} max={200} step={1} show={nombre(ventes)} />
      <Curseur label="Panier moyen" value={panier} onChange={setPanier} min={10} max={150} step={5} show={euro(panier)} />
      <div className="rounded-[20px_20px_20px_6px] bg-structure p-5" aria-live="polite">
        <p className="text-5xl font-bold leading-none tracking-[-0.04em] text-bg">+{euro(plus * panier)}</p>
        <p className="mt-3 text-bg/85">
          par mois, soit {nombre(plus)} commandes de plus. Aujourd&apos;hui, {nombre(taux, 1)} visite{taux >= 2 ? "s" : ""} sur 100 {taux >= 2 ? "finissent" : "finit"} en commande.
        </p>
      </div>
      <p className="text-sm">C&apos;est un calcul, pas une promesse. Il sert à voir si le chantier vaut le coup chez toi.</p>
    </div>
  );
}
