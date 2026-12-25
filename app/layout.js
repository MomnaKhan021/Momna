import { Outfit, Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Reveal from "@/components/site/Reveal";
import StickyCta from "@/components/site/StickyCta";
import Motion3D from "@/components/site/Motion3D";

const sans = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const serif = Outfit({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-head", display: "swap" });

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
  themeColor: "#0E3B2E",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyCta />
        <Motion3D />
        <Reveal />
        <JsonLd />
      </body>
    </html>
  );
}
