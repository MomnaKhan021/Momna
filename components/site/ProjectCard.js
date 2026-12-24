import Link from "next/link";

export default function ProjectCard({ p, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <Link className="pcard" href={`/work/${p.slug}/`}>
      <div className="shot">
        {p.thumb ? (
          <img src={p.thumb} alt={`${p.name} home page`} loading="lazy" width="440" height="317" />
        ) : (
          <div className="ph">
            <div>
              {p.name}
              <small>{p.industry}</small>
            </div>
          </div>
        )}
        {p.caseStudy && <span className="badge">Case study</span>}
      </div>
      <div className="body">
        <div className="row">
          <H>{p.name}</H>
          {p.logo && <img className="mini-logo" src={p.logo} alt="" style={{ background: p.logoBg || "#fff" }} loading="lazy" />}
        </div>
        <span className="meta">{[p.industry, p.platform].filter(Boolean).join(" · ")}</span>
        <span className="go">{p.caseStudy ? "Read case study →" : "View project →"}</span>
      </div>
    </Link>
  );
}
