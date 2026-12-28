import { MetadataRoute } from "next";
import { adresse } from "@/lib/seo";

export const dynamic = "force-static";

/* Date de la dernière vraie modification de chaque page : à changer à la main quand le contenu change.
   Google ignore les dates qui bougent à chaque mise en ligne. */
const pages: [string, string][] = [
  ["/", "2026-12-28"],
  ["/services", "2026-12-28"],
  ["/services/creer-boutique-shopify-lille", "2026-12-28"],
  ["/services/migration-prestashop-woocommerce-shopify", "2026-12-28"],
  ["/services/ameliorer-boutique-shopify", "2026-12-28"],
  ["/services/app-sur-mesure", "2026-12-28"],
  ["/diagnostic", "2026-12-28"],
  ["/etudes-de-cas", "2026-12-28"],
  ["/etudes-de-cas/un-an-sur-shopify-avs", "2026-12-28"],
  ["/etudes-de-cas/newsletter-chat-avs", "2026-12-28"],
  ["/etudes-de-cas/grdn-bonus", "2026-12-28"],
  ["/etudes-de-cas/grdn-match", "2026-12-28"],
  ["/etudes-de-cas/grdn-bridge", "2026-12-28"],
  ["/about", "2026-12-28"],
  ["/labo", "2026-12-28"],
  ["/contact", "2026-12-28"],
  ["/mentions-legales", "2026-12-28"],
  ["/confidentialite", "2026-12-28"]
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, date]) => ({ url: adresse(path), lastModified: date }));
}
