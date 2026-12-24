import Link from "next/link";

export default function CtaBand({ title = <>Bring your store. <span className="s">Keep the fixes.</span></>, text = "A free, live 30 minute review of your store or website. You leave with a short list of what to fix first, yours to keep whether you hire me or not.", cta = "Book my free audit", no = "No thanks, I'll keep guessing why visitors leave." }) {
  return (
    <section className="section tight">
      <div className="wrap">
        <div className="cta-band reveal">
          <span className="eyebrow">30 minutes · Live on screen</span>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="btns">
            <Link className="btn gold" href="/contact/#book">{cta} <span className="ar">→</span></Link>
            <Link className="btn ghost" href="/work/">See my work</Link>
          </div>
          <Link className="no" href="/work/">{no}</Link>
        </div>
      </div>
    </section>
  );
}
