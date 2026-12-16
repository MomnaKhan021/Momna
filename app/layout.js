import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";
import OutsideHome from "@/components/OutsideHome";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const title = site.seo.title;

export const metadata = {
  metadataBase: new URL(site.url + "/"),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.seo.description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Momna Waryam Khan",
    "Technical Lead",
    "senior Shopify developer",
    "Shopify developer Pakistan",
    "Shopify Plus Technical Lead",
    "Shopify developer",
    "hire Shopify developer",
    "Shopify expert freelancer",
    "Next.js developer for hire",
    "free website audit",
    "Shopify Plus developer",
    "Shopify Liquid",
    "WordPress developer",
    "Next.js developer",
    "eCommerce development",
    "custom software development",
    "technical SEO",
    "conversion rate optimization",
    "A/B testing",
    "Technical Lead",
    "freelance developer",
  ],
  alternates: { canonical: site.url + "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: `${site.name} Portfolio`,
    title,
    description: site.seo.description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.seo.description,
    images: [`${site.url}/og.png`],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport = {
  themeColor: "#f1f1ef",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <noscript>
          <style>{`[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <OutsideHome>
          <Header />
        </OutsideHome>
        <main id="main">{children}</main>
        <OutsideHome>
          <div className="pb-20 md:pb-0">
            <Footer />
          </div>
          <MobileCta />
        </OutsideHome>
        <JsonLd />
      </body>
    </html>
  );
}
