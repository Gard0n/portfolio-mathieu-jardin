import contentJson from "./content.json";

export const siteContent = {
  // Données depuis content.json (éditables via l'admin)
  site: contentJson.site,
  nav: [
    { label: "Accueil", href: "/" },
    { label: "À propos", href: "/about" },
    { label: "Études de cas", href: "/etudes-de-cas" },
    { label: "Labo", href: "/labo" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" }
  ],
  contact: {
    links: [
      { label: "GitHub", href: "https://github.com/Gard0n" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mathieujardin/" }
    ]
  }
} as const;
