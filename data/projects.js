/**
 * All portfolio projects live here. To add one, append an object to `projects`.
 *
 *  - url:        live site link, or "" until you have it (card shows "Link coming soon")
 *  - platforms:  any of "Shopify" | "WordPress" | "Custom"   (drives the Shopify / WordPress / Custom filters)
 *  - tags:       add "eCommerce" for the eCommerce filter
 *  - image:      path in /public (e.g. "/images/projects/fitfuel.webp") once you have a real screenshot.
 *                Until then a clean typographic placeholder is shown, never a random stock image.
 *  - caseStudy:  true if a matching entry exists in data/caseStudies.js (same slug)
 *
 * Only verified facts go in `description`. No results or metrics are invented.
 */

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const shopify = (name, url = "", extra = {}) => ({
  name,
  slug: slugify(name),
  url,
  platforms: ["Shopify"],
  tags: ["eCommerce"],
  description: "Shopify eCommerce store.",
  image: "",
  caseStudy: false,
  ...extra,
});

export const projects = [
  // Projects with specific contributions (these also have case study pages)
  shopify("Nebuluxury", "", {
    description: "Custom popup, multiple product selection and subscription functionality.",
    caseStudy: true,
    featured: true,
  }),
  shopify("BYEDIT", "", {
    description: "Product page redesign with Tabby installment integration.",
    caseStudy: true,
    featured: true,
  }),
  shopify("ETHNC", "", {
    description: "Figma-to-Shopify collection page implementation.",
    caseStudy: true,
    featured: true,
  }),
  shopify("Image1993", "", {
    description: "Custom implementation using the Dawn 12.0.0 theme.",
    caseStudy: true,
    featured: true,
  }),
  shopify("BuyLarine", "", {
    description: "Custom newsletter module development.",
    caseStudy: true,
    featured: true,
  }),

  // Custom development
  {
    name: "JoodLife",
    slug: "joodlife",
    url: "",
    platforms: ["Shopify", "Custom"],
    tags: ["eCommerce"],
    description: "Worked on both custom development and Shopify, across different development approaches.",
    image: "",
    caseStudy: false,
  },
  {
    name: "Edgebaston",
    slug: "edgebaston",
    url: "",
    platforms: ["Custom"],
    tags: [],
    description: "Custom website development project.",
    image: "",
    caseStudy: false,
  },

  // Live links provided
  shopify("FitFuel", "https://fitfuel.ae/"),
  shopify("Maju Superfoods", "https://majusuperfoods.com/"),
  shopify("Playr Youth", "https://playryouth.com/"),
  shopify("Eye of Love", "https://www.eyeoflove.com/"),
  shopify("My Olivea", "https://www.myolivea.com/"),
  shopify("Get Pure Filth", "https://www.getpurefilth.com/"),

  // Names ready, links to be added later
  shopify("BioLight Product"),
  shopify("SmileWhite"),
  shopify("Eman Labs"),
  shopify("Rhokea"),
  shopify("Alunia Jewellery"),
  shopify("Jade Supplements"),
  shopify("Yemat"),
  shopify("RemoBrush"),
  shopify("Greenhouse Girsthc"),
  shopify("Trueliene"),
  shopify("Metaboale"),
  shopify("TryPeptiques"),
  shopify("Iris Health"),
  shopify("Resilia"),
  shopify("TryVello"),
  shopify("Bata"),
  shopify("Thead & Motifs"),
  shopify("US Clothing"),
  shopify("Mumu Bath"),
  shopify("True Hair Growth"),
];

export const filters = [
  { id: "all", label: "All Projects", match: () => true },
  { id: "shopify", label: "Shopify", match: (p) => p.platforms.includes("Shopify") },
  { id: "wordpress", label: "WordPress", match: (p) => p.platforms.includes("WordPress") },
  { id: "custom", label: "Custom Development", match: (p) => p.platforms.includes("Custom") },
  { id: "ecommerce", label: "eCommerce", match: (p) => p.tags.includes("eCommerce") },
];
