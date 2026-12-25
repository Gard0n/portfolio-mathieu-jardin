import type { Metadata } from "next";
import { GererCookies } from "@/components/Consentement";
import { legal } from "@/content/legal";
import { siteContent } from "@/content/siteContent";

export const metadata: Metadata = {
  title: "Confidentialité et cookies",
  description: "Ce que grdn.fr fait de tes données : formulaire de contact, diagnostic et mesure d'audience.",
  alternates: { canonical: "/confidentialite/" }
};

const parties: [string, string[]][] = [
  [
    "Quand tu m'écris",
    [
      "Le formulaire de contact m'envoie ton nom, ton email et ton message. Je m'en sers pour te répondre et, si on travaille ensemble, pour suivre ton projet. Je ne t'inscris à rien et je ne revends rien.",
      "L'envoi passe par Formspree, un service américain : tes données peuvent donc être traitées aux États-Unis.",
      "Sans suite, je supprime ton message au plus tard trois ans après notre dernier échange."
    ]
  ],
  [
    "Quand tu fais le diagnostic",
    [
      "Tes réponses sont gardées dans ton navigateur, pour que tu puisses reprendre plus tard. Je ne les vois pas.",
      "Si tu choisis de m'envoyer ton résultat, je reçois l'adresse de ta boutique, ton email et tes priorités, dans les mêmes conditions que le formulaire de contact."
    ]
  ],
  [
    "La mesure d'audience",
    [
      "Si tu acceptes, Google Tag Manager se charge et peut déposer des cookies pour compter les visites et les clics. Si tu refuses, ou si tu ne réponds pas, il ne se charge pas du tout.",
      "Ton choix est gardé six mois dans ton navigateur, puis je te repose la question."
    ]
  ],
  [
    "L'hébergement",
    ["Le site est hébergé par GitHub, aux États-Unis. Comme tout hébergeur, il peut enregistrer des informations techniques, dont ton adresse IP, pour faire fonctionner et protéger le service."]
  ]
];

export default function ConfidentialitePage() {
  const mail = (
    <a href={`mailto:${siteContent.site.email}`} className="font-semibold text-structure underline decoration-accent decoration-2 underline-offset-4">
      {siteContent.site.email}
    </a>
  );
  return (
    <div className="max-w-3xl space-y-12">
      <div>
        <h1 className="text-5xl font-bold leading-[0.95] tracking-[-0.045em] md:text-6xl">Confidentialité et cookies</h1>
        <p className="mt-6 text-lg text-text">Je collecte le moins possible. Voilà quoi, pourquoi, et comment dire non.</p>
      </div>
      {parties.map(([t, ps]) => (
        <section key={t}>
          <h2 className="text-2xl font-semibold">{t}</h2>
          {ps.map((p) => (
            <p key={p} className="mt-3 text-text">
              {p}
            </p>
          ))}
          {t === "La mesure d'audience" ? (
            <GererCookies className="mt-5 min-h-[48px] rounded-full border-[1.5px] border-structure px-6 py-3 font-semibold text-structure" />
          ) : null}
        </section>
      ))}
      <section>
        <h2 className="text-2xl font-semibold">Tes droits</h2>
        <p className="mt-3 text-text">
          Je suis responsable de ces données. Je les traite pour répondre à ta demande, et avec ton accord pour la mesure d&apos;audience. Tu peux me demander de voir,
          corriger ou supprimer ce que j&apos;ai sur toi, t&apos;opposer à son utilisation ou en récupérer une copie : {mail}. Si ma réponse ne te va pas, tu peux saisir la{" "}
          <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer" className="font-semibold text-structure underline decoration-accent decoration-2 underline-offset-4">
            CNIL
          </a>
          .
        </p>
      </section>
      <p className="text-sm">Dernière mise à jour : {legal.maj}.</p>
    </div>
  );
}
