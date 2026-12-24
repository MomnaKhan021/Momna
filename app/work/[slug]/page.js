import Link from "next/link";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { allProjects } from "@/lib/stores";
import ProjectCard from "@/components/site/ProjectCard";
import CtaBand from "@/components/site/CtaBand";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
const find = (slug) => allProjects().find((p) => p.slug === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = find(slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.caseStudy ? "Case Study" : `${p.platforms[0]} Project`}`,
    description: `${p.caseStudy?.summary || p.summary} ${p.industry} project by Momna Waryam Khan, Technical Lead.`.slice(0, 158),
    alternates: { canonical: `${site.url}/work/${p.slug}/` },
    openGraph: p.thumb ? { images: [{ url: p.thumb }] } : undefined,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = find(slug);
  if (!p) notFound();
  const cs = p.caseStudy;
  const all = allProjects();
  const related = all.filter((x) => x.slug !== p.slug && (x.industry === p.industry || x.platforms[0] === p.platforms[0]) && (x.thumb || x.caseStudy)).slice(0, 3);
  const svc = services.filter((s) => s.platforms.some((pl) => p.platforms.includes(pl))).slice(0, 3);
  const i = all.findIndex((x) => x.slug === p.slug);
  const next = all[(i + 1) % all.length];

  return (
    <>
      <section className="page-head">
        <div className="wrap split">
          <div>
            <Breadcrumbs items={[["Work", "/work/"], [p.name, `/work/${p.slug}/`]]} />
            {p.logo && <span className="logo-plate" style={{ background: p.logoBg }}><img src={p.logo} alt={`${p.name} logo`} /></span>}
            <span className="eyebrow" style={{ display: "flex" }}>{cs ? "Case study" : "Project"} · {p.industry}</span>
            <h1>{p.name}</h1>
            <p className="lead">{cs?.overview || p.summary}</p>
            <div className="btns" style={{ marginTop: 26 }}>
              {p.url && <a className="btn" href={p.url} target="_blank" rel="noopener">Visit {p.host} ↗</a>}
              {p.convertt && <a className="btn ghost" href={`https://convertt.co/work/${p.convertt}`} target="_blank" rel="noopener">Convertt case study ↗</a>}
              {!p.url && <Link className="btn ghost" href="/contact/">Ask me about this project</Link>}
            </div>
          </div>
          <dl className="facts">
            <div><dt>Client</dt><dd>{p.name}</dd></div>
            <div><dt>Industry</dt><dd>{p.industry}</dd></div>
            <div><dt>Platform</dt><dd>{p.platform}</dd></div>
            {p.host && <div><dt>Live site</dt><dd><a href={p.url} target="_blank" rel="noopener">{p.host}</a></dd></div>}
            {p.convertt && <div><dt>Team</dt><dd>Delivered with the Convertt team, where I am Technical Lead</dd></div>}
            {cs?.technologies?.length > 0 && <div><dt>Tech</dt><dd>{cs.technologies.join(", ")}</dd></div>}
            <div><dt>My role</dt><dd>{p.caseStudy ? "Development" : "Development and delivery"}</dd></div>
          </dl>
        </div>
      </section>

      {(cs?.contribution?.length > 0 || cs?.requirements?.length > 0 || cs?.challenges?.length > 0 || cs?.implementation) && (
        <section className="section paper">
          <div className="wrap split top">
            <div>
              <span className="eyebrow">What I built</span>
              <h2>The work behind <span className="s">{p.name}.</span></h2>
              {cs.implementation && <p className="lead">{cs.implementation}</p>}
            </div>
            <div style={{ display: "grid", gap: 26 }}>
              {[["My contribution", cs.contribution], ["Requirements", cs.requirements], ["Challenges", cs.challenges]].map(([t, list]) =>
                list?.length ? (
                  <div key={t}>
                    <h3>{t}</h3>
                    <ul className="checks">{list.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                ) : null
              )}
            </div>
          </div>
        </section>
      )}

      {p.full && (
        <section className="section">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="eyebrow">Full page</span>
                <h2>The live home page, <span className="s">top to bottom.</span></h2>
                <p>Scroll inside the window to see the whole page as visitors see it.</p>
              </div>
            </div>
            <div className="frame">
              <div className="bar" aria-hidden="true"><i /><i /><i /><span>{p.host}</span></div>
              <div className="scroll" tabIndex={0} aria-label={`${p.name} full home page, scrollable`}>
                <img src={p.full} alt={`Full home page of ${p.name}`} loading="lazy" />
              </div>
            </div>
          </div>
        </section>
      )}

      {cs?.gallery?.length > 0 && (
        <section className="section paper">
          <div className="wrap">
            <div className="head"><div><span className="eyebrow">Inside the store</span><h2>Product and <span className="s">bundle pages.</span></h2></div></div>
            <div className="gallery">{cs.gallery.map((g) => <img key={g.src} src={g.src} alt={g.alt} loading="lazy" />)}</div>
          </div>
        </section>
      )}

      <section className="section tight">
        <div className="wrap">
          <div className="head"><div><span className="eyebrow">Services used</span><h2 style={{ fontSize: "clamp(24px,3vw,34px)" }}>Need a project like this?</h2></div></div>
          <div className="chips">{svc.map((s) => <Link key={s.slug} className="chip" href={`/services/${s.slug}/`}>{s.title} →</Link>)}</div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section paper">
          <div className="wrap">
            <div className="head">
              <div><span className="eyebrow">More work</span><h2>Related <span className="s">projects.</span></h2></div>
              <Link className="textlink" href={`/work/${next.slug}/`}>Next project: {next.name} →</Link>
            </div>
            <div className="grid g3">{related.map((x) => <ProjectCard key={x.slug} p={x} />)}</div>
          </div>
        </section>
      )}

      <CtaBand />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: `${p.name} ${p.platforms[0]} project`,
            description: cs?.summary || p.summary,
            url: `${site.url}/work/${p.slug}/`,
            ...(p.thumb ? { image: `${site.url}${p.thumb.replace(site.basePath, "")}` } : {}),
            creator: { "@type": "Person", name: site.name, url: `${site.url}/` },
            about: p.industry,
            ...(p.url ? { sameAs: p.url } : {}),
          }),
        }}
      />
    </>
  );
}
