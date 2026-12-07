const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const site = {
  name: "Momna Waryam Khan",
  shortName: "Momna",
  role: "Technical Lead",
  company: "Convertt",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://momnakhan021.github.io/momna").replace(/\/$/, ""),
  basePath,
  tagline: "Building Digital Experiences That Drive Business Growth.",
  description:
    "I help businesses build, improve, and scale their digital presence through custom website development, eCommerce solutions, software development, SEO, and conversion optimization.",
  heroHeadline: "Turning Ideas Into Powerful Digital Experiences.",
  heroText:
    "From eCommerce stores to custom software solutions, I help businesses build scalable, high-performing digital products.",
  emails: ["momnakhan021@gmail.com", "connectwithmomna@gmail.com"],
  socials: {
    linkedin: "https://www.linkedin.com/in/momnawaryamkhan/",
    upwork: "https://www.upwork.com/freelancers/momnawaryamkhan?viewMode=1",
    github: "https://github.com/MomnaKhan021",
  },
  // Paste your Calendly / Cal.com / Google appointment-schedule link into NEXT_PUBLIC_BOOKING_URL
  booking: {
    url: process.env.NEXT_PUBLIC_BOOKING_URL || "",
    label: "Book a website audit consultation",
  },
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  stats: [
    { value: "200+", label: "Shopify stores" },
    { value: "50+", label: "WordPress websites" },
    { value: "10+", label: "Custom builds" },
  ],
  nav: [
    { href: "/#about", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/#work", label: "Work" },
    { href: "/#case-studies", label: "Case Studies" },
    { href: "/#skills", label: "Skills" },
    { href: "/#contact", label: "Contact" },
  ],
};

/** Prefix a /public asset path with the base path (needed on GitHub Pages sub-path hosting). */
export const asset = (path) => `${basePath}${path}`;
