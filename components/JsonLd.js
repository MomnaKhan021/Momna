import { site } from "@/data/site";
import { services } from "@/data/services";
import { faqs } from "@/data/faq";

export default function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: `${site.name} Portfolio`,
        description: site.seo.description,
        inLanguage: "en",
        publisher: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        url: `${site.url}/`,
        jobTitle: site.role,
        worksFor: { "@type": "Organization", name: site.company },
        image: `${site.url}/images/momna-cutout.webp`,
        award: "Convertt award, 2026",
        description: site.seo.description,
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "AI Fundamentals",
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization", name: "Google" },
            url: "https://coursera.org/verify/L1M4UB0F0W0G",
          },
        ],
        email: `mailto:${site.emails[0]}`,
        ...(site.phone ? { telephone: site.phone } : {}),
        sameAs: Object.values(site.socials),
        knowsAbout: [
          "Shopify",
          "Shopify Plus",
          "Liquid",
          "WordPress",
          "Next.js",
          "React",
          "Technical SEO",
          "Conversion rate optimization",
          "A/B testing",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#service`,
        name: `${site.name}, Web & eCommerce Development`,
        url: `${site.url}/`,
        provider: { "@id": `${site.url}/#person` },
        description: site.description,
        email: site.emails[0],
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.short, url: `${site.url}/services/${s.slug}/` },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
