/**
 * Case studies. Each field is optional: empty fields are simply not rendered, so nothing
 * is invented. Fill in `requirements`, `challenges`, `implementation`, `url` etc. whenever you
 * have verified details, and the page layout picks them up automatically.
 *
 * `slug` must match the project's slug in data/projects.js.
 */
export const caseStudies = [
  {
    slug: "eye-of-love",
    name: "Eye of Love",
    platform: "Shopify",
    summary: "Shopify store for pheromone-infused fragrances and wellness products.",
    overview:
      "A Shopify store selling pheromone-infused fragrances and wellness products for men and women, with bundles, gift sets and a fragrance quiz.",
    requirements: [],
    challenges: [],
    contribution: [],
    technologies: ["Shopify"],
    implementation: "",
    url: "https://www.eyeoflove.com/",
    // Images from inside the live store (product and bundle pages). square = product-style frame.
    gallery: [
      { src: "https://www.eyeoflove.com/cdn/shop/files/EOL_N52_listing_image3.jpg?width=900", alt: "N52 Magnetic Pheromone Cologne product image" },
      { src: "https://www.eyeoflove.com/cdn/shop/files/3F6A6686.jpg?width=900", alt: "Matchmaker Red Diamond Layering Bundle" },
      { src: "https://www.eyeoflove.com/cdn/shop/files/3F6A6693.jpg?width=900", alt: "Matchmaker Black Diamond Layering Bundle" },
      { src: "https://www.eyeoflove.com/cdn/shop/files/3F6A6681.jpg?width=900", alt: "Matchmaker Red Diamond On The Go Bundle" },
    ],
  },
  {
    slug: "nebuluxury",
    name: "Nebuluxury",
    platform: "Shopify",
    summary: "Custom popup experience, multi-product selection and subscription functionality on Shopify.",
    overview: "A Shopify store where I built custom functionality on top of the storefront.",
    requirements: [],
    challenges: [],
    contribution: [
      "Custom popup functionality",
      "Multiple product selection",
      "Subscription functionality",
    ],
    technologies: ["Shopify"],
    implementation: "",
    url: "",
  },
  {
    slug: "byedit",
    name: "BYEDIT",
    platform: "Shopify",
    summary: "Product page redesign with Tabby installment payments integrated.",
    overview: "A Shopify store where I redesigned the product page and integrated installment payments.",
    requirements: [],
    challenges: [],
    contribution: ["Product page redesign", "Tabby installment integration"],
    technologies: ["Shopify", "Tabby"],
    implementation: "",
    url: "https://www.byedit.com/",
  },
  {
    slug: "ethnc",
    name: "ETHNC",
    platform: "Shopify",
    summary: "Collection page implemented in Shopify from a Figma design.",
    overview: "A Shopify store where I translated a Figma design into a collection page.",
    requirements: [],
    challenges: [],
    contribution: ["Figma-to-Shopify collection page implementation"],
    technologies: ["Shopify", "Figma"],
    implementation: "",
    url: "https://pk.ethnc.com/",
  },
  {
    slug: "image1993",
    name: "Image1993",
    platform: "Shopify",
    summary: "Custom implementation built on the Dawn 12.0.0 theme.",
    overview: "A Shopify store with a custom implementation using the Dawn 12.0.0 theme.",
    requirements: [],
    challenges: [],
    contribution: ["Custom implementation using the Dawn 12.0.0 theme"],
    technologies: ["Shopify", "Dawn 12.0.0"],
    implementation: "",
    url: "https://pk.image1993.com/",
  },
  {
    slug: "buylarine",
    name: "BuyLarine",
    platform: "Shopify",
    summary: "Custom newsletter module developed for the storefront.",
    overview: "A Shopify store where I developed a custom newsletter module.",
    requirements: [],
    challenges: [],
    contribution: ["Custom newsletter module development"],
    technologies: ["Shopify"],
    implementation: "",
    url: "",
  },
];
