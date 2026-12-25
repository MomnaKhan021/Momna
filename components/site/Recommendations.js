import { recommendations } from "@/data/recommendations";
import { site } from "@/data/site";

/** LinkedIn recommendations. Renders nothing until data/recommendations.js has entries. */
export default function Recommendations() {
  if (!recommendations.length) return null;
  return (
    <section className="section" id="recommendations" aria-labelledby="rec-title">
      <div className="wrap">
        <div className="head reveal">
          <div>
            <span className="eyebrow">LinkedIn recommendations</span>
            <h2 id="rec-title">What people I work with <span className="s">say.</span></h2>
          </div>
          <a className="textlink" href={`${site.socials.linkedin}details/recommendations/`} target="_blank" rel="noopener">See them on LinkedIn ↗</a>
        </div>
        <div className="grid g3">
          {recommendations.map((r) => (
            <figure key={r.name} className="card quote reveal" style={{ margin: 0 }}>
              <blockquote style={{ fontSize: 20 }}>“{r.text}”</blockquote>
              <figcaption className="who">
                <span className="avatar" aria-hidden="true">{r.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                <span><b>{r.name}</b>{r.role}{r.relation ? ` · ${r.relation}` : ""}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
