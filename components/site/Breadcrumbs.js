import Link from "next/link";
import { site } from "@/data/site";

/** Visible breadcrumb trail plus BreadcrumbList structured data for search engines. */
export default function Breadcrumbs({ items }) {
  const all = [["Home", "/"], ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, ...(href ? { item: `${site.url}${href}` } : {}) })),
  };
  return (
    <>
      <ol className="crumbs">
        {all.map(([name, href], i) => (
          <li key={name}>{href && i < all.length - 1 ? <Link href={href}>{name}</Link> : name}</li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
