const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const site = {
  name: "Momna Waryam Khan",
  shortName: "Momna",
  role: "Technical Lead",
  company: "Convertt",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://momnakhan021.github.io/momna").replace(/\/$/, ""),
  basePath,
  // SEO: title <= 60 chars, description <= 160 chars
  seo: {
    title: "Momna Waryam Khan | Shopify, WordPress & Next.js Developer",
    description:
      "Technical Lead and freelance Shopify, WordPress & Next.js developer. 200+ Shopify stores built. Get a free website audit or book a consultation.",
  },
  tagline: "Building Digital Experiences That Drive Business Growth.",
  description:
    "I help businesses build, improve, and scale their digital presence through custom website development, eCommerce solutions, software development, SEO, and conversion optimization.",
  heroHeadline: "Turning Ideas Into Powerful Digital Experiences.",
  heroText:
    "From eCommerce stores to custom software solutions, I help businesses build scalable, high-performing digital products.",
  emails: ["momnakhan021@gmail.com", "connectwithmomna@gmail.com"],
  // Add your number in international format, e.g. "+92 300 1234567". It then shows in Contact + structured data.
  phone: "+92 300 2840087",
  socials: {
    linkedin: "https://www.linkedin.com/in/momnawaryamkhan/",
    upwork: "https://www.upwork.com/freelancers/momnawaryamkhan?viewMode=1",
    github: "https://github.com/MomnaKhan021",
  },
  // Paste your Calendly / Cal.com / Google appointment-schedule link into NEXT_PUBLIC_BOOKING_URL
  booking: {
    url: process.env.NEXT_PUBLIC_BOOKING_URL || "",
    label: "Book a website audit consultation",
    // Built-in booking calendar (used when no booking URL is set). Times are in `timezone`; visitors see
    // them converted to their own. ASSUMED defaults: edit freely. Days: 0=Sun ... 6=Sat.
    availability: {
      timezone: "Asia/Karachi",
      utcOffsetHours: 5,
      days: [1, 2, 3, 4, 5],
      start: "11:00",
      end: "17:00",
      slotMinutes: 30,
      daysAhead: 28,
      minNoticeHours: 24,
    },
  },
  // Forms post here. Default is FormSubmit (no account needed; the first submission sends you a one-time
// activation email). Replace via NEXT_PUBLIC_FORM_ENDPOINT to use Formspree / Web3Forms / your own API.
  // Google Apps Script web-app URL that stores every lead in your Google Sheet (see docs/LEADS-SETUP.md).
  leadsEndpoint: process.env.NEXT_PUBLIC_LEADS_ENDPOINT || "",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://formsubmit.co/ajax/momnakhan021@gmail.com",
  // Intro video: drop a file in /public/videos and set src, e.g. "/videos/intro.mp4".
  // width/height = the video's real size, so it is never cropped.
  video: { src: "", poster: "", title: "Introduction from Momna Waryam Khan", width: 1920, height: 1080 },
  stats: [
    { value: "200+", label: "Shopify stores" },
    { value: "50+", label: "WordPress websites" },
    { value: "10+", label: "Custom builds" },
  ],
  nav: [
    { href: "/#about", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/#work", label: "Work" },
    { href: "/#audit", label: "Free Audit" },
    { href: "/#faq", label: "FAQ" },
    { href: "/#contact", label: "Contact" },
  ],
};

/** Prefix a /public asset path with the base path (needed on GitHub Pages sub-path hosting). */
export const asset = (path) => (/^https?:\/\//.test(path) ? path : `${basePath}${path}`);
