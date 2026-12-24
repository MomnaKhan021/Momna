import Link from "next/link";
import { caseStudies } from "@/data/caseStudies";
import { site } from "@/data/site";

/* Case studies now live at /work/<slug>/. These pages forward old links there. */
export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: "Moved", robots: { index: false }, alternates: { canonical: `${site.url}/work/${slug}/` } };
}
export default async function Moved({ params }) {
  const { slug } = await params;
  const to = `${site.basePath}/work/${slug}/`;
  return (
    <section className="section">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <div className="wrap"><p>This case study has moved. <Link className="textlink" href={`/work/${slug}/`}>Open it here →</Link></p></div>
    </section>
  );
}
