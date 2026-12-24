import Link from "next/link";
import { quote, rating, videos } from "@/data/reviews";

export default function Reviews() {
  return (
    <section className="section paper" id="reviews" aria-labelledby="rev-title">
      <div className="wrap">
        <div className="head reveal">
          <div>
            <span className="eyebrow">Client reviews</span>
            <h2 id="rev-title">What founders say <span className="s">after launch.</span></h2>
            <p>Real reviews from founders of stores on my project list, built with the Convertt team where I am Technical Lead.</p>
          </div>
        </div>
        <div className="reviews">
          <a className="card rating reveal" href={rating.url} target="_blank" rel="noopener" style={{ textDecoration: "none" }}>
            <span className="eyebrow">{rating.source}</span>
            <span className="big">{rating.score}</span>
            <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
            <span style={{ color: "var(--muted)" }}>{rating.label}</span>
            <span className="textlink" style={{ alignSelf: "flex-start", marginTop: 10 }}>Read the reviews ↗</span>
          </a>
          <figure className="card quote reveal" style={{ margin: 0 }}>
            <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
            <blockquote>“{quote.text}”</blockquote>
            <figcaption className="who">
              <span className="avatar" aria-hidden="true">OA</span>
              <span><b>{quote.name}</b>{quote.role} · {quote.meta}</span>
            </figcaption>
          </figure>
        </div>
        <div className="vids">
          {videos.map((v) => (
            <a key={v.name} className="card vid reveal" href="https://convertt.co/#client-voices" target="_blank" rel="noopener">
              <span className="play" aria-hidden="true">▶</span>
              <b>{v.name}</b>
              <span>{v.role} · Video review on convertt.co ↗</span>
            </a>
          ))}
        </div>
        <p className="note">Reviews are published by Convertt on Clutch and convertt.co. <Link className="textlink" href="/work/">See the projects →</Link></p>
      </div>
    </section>
  );
}
