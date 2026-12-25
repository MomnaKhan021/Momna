import { existsSync } from "node:fs";
import path from "node:path";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";
import logos from "@/data/store-logos.json";
import { asset } from "@/data/site";

/* Build-time only: adds captured pictures and logos (from scripts/capture-stores.mjs) to each project. */
const has = (file) => /^https:/.test(file) || existsSync(path.join(process.cwd(), "public", file));

// Shown first, in this order. Everything else follows in data order.
const FIRST = ["byedit", "eye-of-love", "fitfuel", "playr-youth", "bata", "jade-supplements", "smilewhite-uk", "maju-superfoods", "us-clothing", "alunia-jewellery"];
// Kept off the home showcase: emanlabs.com currently shows a "coming soon" page.
const NOT_IN_SHOWCASE = ["eman-labs", "iris-health"];
const rank = (slug) => (FIRST.includes(slug) ? FIRST.indexOf(slug) : FIRST.length);

export function allProjects() {
  return projects
    .map((p, i) => {
      const full = `/images/stores/${p.slug}.jpg`;
      const thumb = `/images/stores/thumbs/${p.slug}.webp`;
      const logo = logos[p.slug];
      const cs = caseStudies.find((c) => c.slug === p.slug);
      const platform = (p.platforms || []).join(" · ");
      const generic = !p.description || /^Shopify eCommerce store\.?$/.test(p.description);
      return {
        ...p,
        order: i,
        host: p.url ? new URL(p.url).hostname.replace(/^www\./, "") : "",
        platform,
        summary: generic ? `${p.platforms?.[0] || "Shopify"} store for a ${(p.industry || "eCommerce").toLowerCase()} brand.` : p.description,
        full: has(full) ? asset(full) : null,
        thumb: has(thumb) ? asset(thumb) : null,
        logo: logo && has(logo.file) ? asset(logo.file) : null,
        logoInvert: !!logo?.invert,
        logoBg: logo && has(logo.file) ? logo.bg : null,
        caseStudy: cs || null,
      };
    })
    .sort((a, b) => rank(a.slug) - rank(b.slug) || a.order - b.order);
}

export function showcaseProjects() {
  return allProjects().filter((p) => p.url && (p.full || p.thumb) && !NOT_IN_SHOWCASE.includes(p.slug));
}
