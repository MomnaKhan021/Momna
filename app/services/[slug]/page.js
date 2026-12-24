import Link from "next/link";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { notFound } from "next/navigation";
import { services, serviceBySlug } from "@/data/services";
import { site } from "@/data/site";
import { allProjects } from "@/lib/stores";
import ProjectCard from "@/components/site/ProjectCard";
import Faq from "@/components/site/Faq";
import CtaBand from "@/components/site/CtaBand";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = serviceBySlug[slug];
  if (!s) return {};
  return {
    title: `${s.title} Services`,
    description: `${s.short} ${s.bestFit}`.slice(0, 158),
    alternates: { canonical: `${site.url}/services/${s.slug}/` },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = serviceBySlug[slug];
  if (!s) notFound();
  const related = allProjects()
    .filter((p) => s.platforms.some((pl) => p.platforms.includes(pl)) && (p.thumb || p.caseStudy))
    .slice(0, 6);
  const others = services.filter((x) => x.slug !== s.slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.intro,
    url: `${site.url}/services/${s.slug}/`,
    provider: { "@type": "Person", name: site.name, url: `${site.url}/` },
    areaServed: "Worldwide",
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs items={[["Services", "/services/"], [s.title, `/services/${s.slug}/`]]} />
          <span className="eyebrow">{s.title}</span>
          <h1>{s.headline}</h1>
          <p className="lead">{s.intro}</p>
          <div className="btns" style={{ marginTop: 28 }}>
            <Link className="btn" href="/contact/#book">{s.cta} <span className="ar">→</span></Link>
            <Link className="btn ghost" href="/work/">See related work</Link>
          </div>
          <p className="fit"><b>Best fit:</b> <span>{s.bestFit}</span></p>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap split top">
          <div className="reveal">
            <span className="eyebrow">What you get</span>
            <h2>Everything it takes, <span className="s">in one build.</span></h2>
            <p className="lead">No hand-offs between four freelancers. One technical lead who plans it, builds it and makes sure it works.</p>
          </div>
          <ul className="checks reveal" style={{ fontSize: 17 }}>
            {s.deliverables.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">How it works</span>
              <h2>From brief to live, <span className="s">step by step.</span></h2>
            </div>
          </div>
          <ol className="steps reveal">
            {s.process.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="head reveal">
              <div>
                <span className="eyebrow">Related work</span>
                <h2>Projects like <span className="s">yours.</span></h2>
              </div>
              <Link className="textlink" href="/work/">All projects →</Link>
            </div>
            <div className="grid g3">{related.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
          </div>
        </section>
      )}

      <section className="section paper">
        <div className="wrap center">
          <div className="head reveal"><div><span className="eyebrow">FAQ</span><h2>{s.title}: <span className="s">questions.</span></h2></div></div>
          <div style={{ textAlign: "left" }}><Faq items={s.faqs} /></div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="head"><div><span className="eyebrow">Other services</span><h2 style={{ fontSize: "clamp(24px,3vw,34px)" }}>Need something else?</h2></div></div>
          <div className="chips">{others.map((o) => <Link key={o.slug} className="chip" href={`/services/${o.slug}/`}>{o.title} →</Link>)}</div>
        </div>
      </section>

      <CtaBand cta={s.cta} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, faqSchema]) }} />
    </>
  );
}
