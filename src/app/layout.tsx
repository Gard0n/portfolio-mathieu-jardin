import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Consentement } from "@/components/Consentement";
import { ThemeScript } from "@/components/ThemeScript";
import { siteContent } from "@/content/siteContent";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans"
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-mono"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.site.url),
  title: {
    default: siteContent.site.name,
    template: `%s - ${siteContent.site.name}`
  },
  description: siteContent.site.description,
  openGraph: {
    title: siteContent.site.name,
    description: siteContent.site.description,
    url: siteContent.site.url,
    siteName: siteContent.site.name,
    images: [
      {
        url: `${siteContent.site.url}${siteContent.site.ogImage}`,
        width: 1200,
        height: 630,
        alt: siteContent.site.name
      }
    ],
    locale: "fr_FR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.site.name,
    description: siteContent.site.description,
    images: [`${siteContent.site.url}${siteContent.site.ogImage}`]
  },
  icons: {
    icon: `${siteContent.site.url}/favicon.png`
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${spaceGrotesk.variable} ${spaceMono.variable}`} suppressHydrationWarning>
      <body>
        <ThemeScript />
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <Consentement />
      </body>
    </html>
  );
}
