import Link from "next/link";
import { asset, site } from "@/data/site";

/** Video sales letter. Shows only once a video is set in data/site.js (video.src). */
export default function Vsl() {
  const v = site.video;
  if (!v?.src) return null;
  return (
    <section className="section paper" id="video" aria-labelledby="vsl-title">
      <div className="wrap vsl">
        <div className="reveal">
          <span className="eyebrow">Watch first</span>
          <h2 id="vsl-title">Why your store isn&apos;t selling, <span className="s">and how I fix it.</span></h2>
          <p className="lead" style={{ marginBottom: 24 }}>A short video from me: how I find what is costing you sales, what I build to fix it, and what working together looks like.</p>
          <Link className="btn" href="#book">Book my free audit <span className="ar">→</span></Link>
        </div>
        <video className="reveal" controls playsInline preload="metadata" poster={v.poster ? asset(v.poster) : undefined} width={v.width} height={v.height} aria-label={v.title}>
          <source src={asset(v.src)} />
        </video>
      </div>
    </section>
  );
}
