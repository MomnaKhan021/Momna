import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap() {
  const now = new Date();
  const u = (path, priority, changeFrequency = "monthly") => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency, priority });
  return [
    u("/", 1),
    u("/work/", 0.9),
    u("/services/", 0.9),
    ...services.map((s) => u(`/services/${s.slug}/`, 0.8)),
    u("/about/", 0.8),
    u("/contact/", 0.8),
    ...projects.map((p) => u(`/work/${p.slug}/`, p.caseStudy ? 0.7 : 0.6)),
  ];
}
