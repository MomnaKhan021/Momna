import { existsSync } from "node:fs";
import path from "node:path";
import HomePage from "@/components/home/HomePage";
import { projects } from "@/data/projects";
import { asset } from "@/data/site";

/* A full-page capture in public/images/stores wins; otherwise the live screenshot is used. */
const stores = projects
  .filter((p) => p.url)
  .map((p) => {
    const file = `/images/stores/${p.slug}.jpg`;
    const captured = existsSync(path.join(process.cwd(), "public", file));
    return {
      name: p.name,
      url: p.url,
      host: new URL(p.url).hostname.replace(/^www\./, ""),
      image: captured ? asset(file) : p.image,
    };
  });

export default function Home() {
  return <HomePage stores={stores} />;
}
