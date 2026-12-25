/* Informations légales de l'entreprise, affichées sur /mentions-legales.
   Le build s'arrête tant qu'un champ obligatoire est vide, pour ne jamais mettre en ligne une page incomplète.
   (Pour tester en local : LEGAL_INCOMPLET=1 npm run build) */
export const legal = {
  nom: "Mathieu Jardin",
  /** Adresse déclarée de l'entreprise (ou adresse de domiciliation). */
  adresse: "",
  telephone: "",
  /** Numéro SIREN, celui de l'inscription au Registre national des entreprises. */
  siren: "",
  /** Laisser vide si tu n'as pas de numéro de TVA. */
  tva: "",
  hebergeur: {
    nom: "GitHub, Inc. (GitHub Pages)",
    adresse: "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",
    telephone: "+1 877 448 4820"
  },
  maj: "décembre 2026"
};

export function champsManquants() {
  const requis: [string, string][] = [
    ["adresse", legal.adresse],
    ["telephone", legal.telephone],
    ["siren", legal.siren],
    ["hebergeur.telephone", legal.hebergeur.telephone]
  ];
  return requis.filter(([, v]) => !v.trim()).map(([k]) => k);
}
