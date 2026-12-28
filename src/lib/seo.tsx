import type { Metadata } from "next";
import { siteContent } from "@/content/siteContent";

const { url, name, email } = siteContent.site;
const PERSONNE = `${url}/#mathieu-jardin`;
const SITE = `${url}/#site`;

/** Adresse complète d'une page, avec la barre finale (celle que GitHub Pages sert sans redirection). */
export const adresse = (path: string) => (path === "/" ? `${url}/` : `${url}${path.replace(/\/$/, "")}/`);

/** Titre, description, adresse officielle et aperçu de partage propres à chaque page. */
export function seo({ title, description, path, absolute, article }: { title: string; description: string; path: string; absolute?: boolean; article?: { publie: string; modifie: string } }): Metadata {
  const image = { url: `${url}/og.png`, width: 1200, height: 630, alt: `${name}, freelance Shopify à Lille` };
  const commun = { title, description, url: adresse(path), siteName: name, images: [image], locale: "fr_FR" };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: adresse(path) },
    openGraph: article
      ? { ...commun, type: "article", publishedTime: article.publie, modifiedTime: article.modifie, authors: [adresse("/about")] }
      : { ...commun, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image.url] }
  };
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}

/** Qui est derrière le site : une seule fiche, à laquelle les autres pages renvoient. */
export function IdentiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "Person",
            "@id": PERSONNE,
            name: "Mathieu Jardin",
            alternateName: ["GRDN", "Gard0n"],
            jobTitle: "Développeur Shopify et stratège e-commerce freelance",
            description: "Freelance Shopify basé à Lille : création de boutiques, migration depuis PrestaShop ou WooCommerce, amélioration de boutiques et apps sur mesure.",
            url: adresse("/about"),
            image: `${url}/site/photo-mathieu.jpg`,
            email,
            address: { "@type": "PostalAddress", addressLocality: "Lille", addressRegion: "Hauts-de-France", addressCountry: "FR" },
            knowsAbout: ["Shopify", "Liquid", "Migration e-commerce", "PrestaShop", "WooCommerce", "Applications Shopify sur mesure", "E-commerce"],
            sameAs: siteContent.contact.links.map((l) => l.href)
          },
          { "@type": "WebSite", "@id": SITE, name, url: adresse("/"), inLanguage: "fr-FR", publisher: { "@id": PERSONNE } }
        ]
      }}
    />
  );
}

export function FilJsonLd({ pages }: { pages: [string, string][] }) {
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [["Accueil", "/"] as [string, string], ...pages].map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: adresse(p) }))
      }}
    />
  );
}

export function ServiceJsonLd({ name: nom, description, path, price }: { name: string; description: string; path: string; price?: number }) {
  return (
    <JsonLd
      data={{
        "@type": "Service",
        name: nom,
        description,
        url: adresse(path),
        areaServed: ["Lille", "Hauts-de-France", "France"],
        provider: { "@id": PERSONNE },
        ...(price ? { offers: { "@type": "Offer", priceCurrency: "EUR", priceSpecification: { "@type": "PriceSpecification", minPrice: price, priceCurrency: "EUR" } } } : {})
      }}
    />
  );
}

export function EtudeJsonLd({ titre, description, path, publie, modifie, image }: { titre: string; description: string; path: string; publie: string; modifie: string; image?: string }) {
  return (
    <JsonLd
      data={{
        "@type": "Article",
        headline: titre,
        description,
        url: adresse(path),
        mainEntityOfPage: adresse(path),
        datePublished: publie,
        dateModified: modifie,
        inLanguage: "fr-FR",
        image: `${url}${image ?? "/og.png"}`,
        author: { "@type": "Person", "@id": PERSONNE, name: "Mathieu Jardin", url: adresse("/about") },
        publisher: { "@id": PERSONNE },
        isPartOf: { "@id": SITE }
      }}
    />
  );
}
