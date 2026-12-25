import { MetadataRoute } from "next";
import { siteContent } from "@/content/siteContent";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteContent.site.url;
  const staticRoutes = [
    "",
    "/about",
    "/etudes-de-cas",
    "/etudes-de-cas/un-an-sur-shopify-avs",
    "/etudes-de-cas/newsletter-chat-avs",
    "/etudes-de-cas/grdn-bonus",
    "/etudes-de-cas/grdn-match",
    "/etudes-de-cas/grdn-bridge",
    "/labo",
    "/services",
    "/services/app-sur-mesure",
    "/services/creer-boutique-shopify-lille",
    "/services/migration-prestashop-woocommerce-shopify",
    "/services/ameliorer-boutique-shopify",
    "/diagnostic",
    "/contact",
    "/mentions-legales",
    "/confidentialite"
  ];
  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7
  }));
}
