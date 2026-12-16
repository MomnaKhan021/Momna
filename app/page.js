import { existsSync } from "node:fs";
import path from "node:path";
import HomePage from "@/components/home/HomePage";
import { projects } from "@/data/projects";
import logos from "@/data/store-logos.json";
import { asset } from "@/data/site";

// Shown first in the showcase, in this order. Every other store with a link follows.
const FIRST = ["byedit", "eye-of-love", "fitfuel", "playr-youth", "bata", "maju-superfoods", "jade-supplements", "us-clothing"];
// Left out of the showcase for now: emanlabs.com shows a "coming soon" page and iris-health.com is not a store.
const HIDDEN = ["eman-labs", "iris-health"];

const rank = (slug) => (FIRST.includes(slug) ? FIRST.indexOf(slug) : FIRST.length);

/* A full-page capture in public/images/stores wins; otherwise the live screenshot is used. */
const stores = projects
  .filter((p) => p.url && !HIDDEN.includes(p.slug))
  .sort((a, b) => rank(a.slug) - rank(b.slug))
  .map((p) => {
    const file = `/images/stores/${p.slug}.jpg`;
    const captured = existsSync(path.join(process.cwd(), "public", file));
    const thumb = `/images/stores/thumbs/${p.slug}.webp`;
    const hasThumb = existsSync(path.join(process.cwd(), "public", thumb));
    const logo = logos[p.slug];
    const hasLogo = logo && existsSync(path.join(process.cwd(), "public", logo.file));
    return {
      name: p.name,
      url: p.url,
      host: new URL(p.url).hostname.replace(/^www\./, ""),
      platform: (p.platforms || ["Shopify"]).join(" · "),
      work: p.description,
      image: captured ? asset(file) : p.image,
      thumb: hasThumb ? asset(thumb) : null,
      logo: hasLogo ? asset(logo.file) : null,
      logoBg: hasLogo ? logo.bg : null,
    };
  });

export default function Home() {
  return <HomePage stores={stores} />;
}
