/* Questions et logique du mini-diagnostic. Tout se passe dans le navigateur : aucune réponse n'est envoyée sans action du visiteur. */

export type Reponse = "oui" | "moitie" | "non" | "nsp";

export const reponses: { key: Reponse; label: string }[] = [
  { key: "oui", label: "Oui" },
  { key: "moitie", label: "À moitié" },
  { key: "non", label: "Non" },
  { key: "nsp", label: "Je ne sais pas" }
];

export type Question = {
  id: string;
  /** Sujet court, affiché dans la liste de ce qui est en place. */
  sujet: string;
  question: string;
  aide: string;
  /** Poids dans le classement : plus il est haut, plus le problème passe devant. */
  poids: number;
  titre: string;
  consequence: string;
  toi: string;
  moi: string;
  offre: string;
};

export const questions: Question[] = [
  {
    id: "test",
    sujet: "La commande sur téléphone",
    question: "As-tu passé une vraie commande sur ta boutique, avec ton téléphone, ces 3 derniers mois ?",
    aide: "Jusqu'au paiement, pas seulement jusqu'au panier.",
    poids: 10,
    titre: "Personne n'a vérifié qu'on peut acheter",
    consequence: "Si le paiement bloque sur certains téléphones, tu perds des ventes sans le savoir. Les clients ne préviennent pas, ils partent.",
    toi: "Commande ton produit le moins cher ce soir, sur ton téléphone. Note tout ce qui t'agace, puis rembourse-toi.",
    moi: "Je teste le parcours sur plusieurs téléphones et je corrige ce qui casse.",
    offre: "Audit, dès 300 €"
  },
  {
    id: "clair",
    sujet: "Une page d'accueil claire",
    question: "Quelqu'un qui ne te connaît pas comprend ce que tu vends en 5 secondes ?",
    aide: "Montre ta page d'accueil à une personne, puis cache l'écran et demande-lui.",
    poids: 9,
    titre: "On ne comprend pas tout de suite ce que tu vends",
    consequence: "Un visiteur perdu ne cherche pas, il revient en arrière. Tout le reste de la boutique ne sert alors à rien.",
    toi: "Écris une phrase en haut de l'accueil : ce que tu vends, pour qui, et ce qui te rend différent. Sans slogan.",
    moi: "Je réorganise l'accueil autour de cette phrase et de tes meilleures ventes.",
    offre: "Audit, dès 300 €"
  },
  {
    id: "livraison",
    sujet: "La livraison annoncée tôt",
    question: "Le prix et le délai de livraison sont visibles avant le panier ?",
    aide: "Sur la fiche produit, ou en haut de chaque page.",
    poids: 9,
    titre: "La livraison arrive comme une surprise",
    consequence: "Des frais découverts au dernier moment, c'est une bonne raison de fermer l'onglet alors que le client avait déjà dit oui.",
    toi: "Ajoute une ligne sous le bouton d'achat : prix, délai, et à partir de combien c'est offert si tu le proposes.",
    moi: "Je l'affiche sur toutes les fiches et dans le panier, avec le montant qui se met à jour.",
    offre: "Audit, dès 300 €"
  },
  {
    id: "fiches",
    sujet: "Des fiches qui répondent",
    question: "Tes fiches produit répondent aux questions que tes clients te posent en vrai ?",
    aide: "Taille, matière, entretien, usage, provenance.",
    poids: 8,
    titre: "Tes fiches laissent des questions sans réponse",
    consequence: "En magasin, tu réponds. En ligne, le client doute, puis va voir ailleurs. Ou il se trompe et te renvoie le produit.",
    toi: "Prends ta meilleure vente. Ajoute les cinq questions qu'on te pose le plus, avec tes mots à toi.",
    moi: "Je crée un modèle de fiche clair, et on le remplit ensemble en commençant par les plus vues.",
    offre: "Suivi, dès 500 €/mois"
  },
  {
    id: "photos",
    sujet: "Des photos en situation",
    question: "Tes produits ont au moins 3 photos, dont une portée, posée ou utilisée ?",
    aide: "Une photo qui aide à se rendre compte de la taille compte aussi.",
    poids: 7,
    titre: "On n'arrive pas à se projeter",
    consequence: "Le client ne peut ni toucher, ni essayer. Sans échelle ni contexte, il hésite, surtout si le prix est élevé.",
    toi: "Une fenêtre, un téléphone, une main qui tient le produit. Fais-le pour tes cinq meilleures ventes.",
    moi: "Je te donne la liste des photos à faire, puis je les mets en place au bon format.",
    offre: "Audit, dès 300 €"
  },
  {
    id: "confiance",
    sujet: "De quoi te faire confiance",
    question: "On trouve facilement des avis, tes conditions de retour et un vrai contact ?",
    aide: "Un nom, une adresse ou un téléphone rassure plus qu'un formulaire seul.",
    poids: 8,
    titre: "On ne sait pas à qui on a affaire",
    consequence: "Quelqu'un qui ne te connaît pas se demande si le colis va arriver. S'il n'a pas la réponse, il achète chez un plus gros que toi.",
    toi: "Mets ta tête, ton prénom et ta ville sur le site. Puis demande un avis à tes dix derniers clients.",
    moi: "J'installe les avis au bon endroit et je rends les retours lisibles en une phrase.",
    offre: "Audit, dès 300 €"
  },
  {
    id: "vitesse",
    sujet: "Un site rapide sur téléphone",
    question: "Ta page d'accueil s'affiche en moins de 3 secondes sur ton téléphone, sans wifi ?",
    aide: "Coupe le wifi, ouvre une page privée et compte.",
    poids: 7,
    titre: "Ta boutique se fait attendre",
    consequence: "Une partie des gens part avant d'avoir vu quoi que ce soit. Et si tu paies de la pub, tu paies aussi pour eux.",
    toi: "Désinstalle les apps que tu n'utilises plus et allège les photos de l'accueil.",
    moi: "Je cherche ce qui ralentit vraiment, et j'enlève avant d'ajouter.",
    offre: "Audit, dès 300 €"
  },
  {
    id: "google",
    sujet: "Trouvable sur Google",
    question: "En tapant ton type de produit et ta ville sur Google, on te trouve ?",
    aide: "En navigation privée, et sans taper ton nom.",
    poids: 6,
    titre: "Seuls ceux qui te connaissent te trouvent",
    consequence: "Tu dépends du bouche-à-oreille et des réseaux. Les gens qui cherchent exactement ce que tu fais tombent sur d'autres.",
    toi: "Remplis ta fiche Google si tu as un lieu, puis renomme tes collections avec les mots de tes clients.",
    moi: "Je reprends les titres, les textes et la structure des pages qui comptent.",
    offre: "Audit, dès 300 €"
  },
  {
    id: "panier",
    sujet: "La relance de panier",
    question: "Quelqu'un qui commence à payer puis s'arrête reçoit un mail de rappel ?",
    aide: "Sur Shopify, ça se règle dans les automatisations de messagerie.",
    poids: 6,
    titre: "Les paniers abandonnés restent abandonnés",
    consequence: "Ce sont les gens les plus proches de l'achat. Parfois, ils ont juste été interrompus, et personne ne le leur rappelle.",
    toi: "Active le mail automatique de ta plateforme et réécris-le comme si tu parlais à un client du magasin.",
    moi: "Je mets en place la relance, le mail de bienvenue et celui d'après achat.",
    offre: "Newsletter & emailing, dès 600 €"
  },
  {
    id: "chiffres",
    sujet: "Tes chiffres sous la main",
    question: "Tu sais combien de visiteurs achètent, sur 100 qui passent ?",
    aide: "C'est le taux de conversion, dans les rapports de ta boutique.",
    poids: 5,
    titre: "Tu avances sans tableau de bord",
    consequence: "Tu risques de passer du temps et de l'argent sur un problème qui n'est pas le bon, sans pouvoir dire si ça a marché.",
    toi: "Note trois chiffres chaque lundi : visites, commandes, panier moyen. Un carnet suffit.",
    moi: "Une session pour lire tes chiffres ensemble et choisir ceux qui te servent.",
    offre: "Formation, 200 €/session"
  }
];

const gravite: Record<Reponse, number> = { oui: 0, moitie: 0.5, nsp: 0.7, non: 1 };

export type Reponses = Record<string, Reponse>;

export function bilan(r: Reponses) {
  const enPlace = questions.filter((q) => r[q.id] === "oui");
  const aRevoir = questions
    .filter((q) => r[q.id] && r[q.id] !== "oui")
    .sort((a, b) => b.poids * gravite[r[b.id]] - a.poids * gravite[r[a.id]]);
  return { enPlace, priorites: aRevoir.slice(0, 3), ensuite: aRevoir.slice(3) };
}

export function resume(r: Reponses) {
  const b = bilan(r);
  const lignes = [`Diagnostic de boutique : ${b.enPlace.length} points en place sur ${questions.length}`, ""];
  b.priorites.forEach((q, i) => lignes.push(`${i + 1}. ${q.titre}`, `   Conséquence : ${q.consequence}`, `   À faire : ${q.toi}`, ""));
  if (b.ensuite.length) lignes.push(`Ensuite : ${b.ensuite.map((q) => q.sujet.toLowerCase()).join(", ")}`);
  return lignes.join("\n").trim();
}
