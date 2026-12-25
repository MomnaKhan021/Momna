import Link from "next/link";
import MwkMark from "@/components/brand/MwkMark";
import { services } from "@/data/services";
import { site } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="f-cta">
          <p>
            Bring your store. <span className="s">Keep the fixes.</span>
          </p>
          <div className="btns">
            <Link className="btn gold" href="/contact/#book">Book my free audit <span className="ar">→</span></Link>
            <a className="btn ghost" style={{ color: "#fff", borderColor: "rgba(255,255,255,.35)" }} href={`https://wa.me/${site.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener">WhatsApp me</a>
          </div>
        </div>
        <div className="f-top" style={{ paddingTop: 40 }}>
          <div className="f-brand">
            <Link className="brand" href="/">
              <MwkMark width={84} tone="light" title="" />
              <span>
                Momna Waryam Khan
                <small>AI Agents &amp; Shopify Commerce</small>
              </span>
            </Link>
            <p>Shopify, WordPress and Next.js developer and Technical Lead. I build stores and websites that load fast, look premium and sell, and I lead the team that ships them.</p>
            <div className="socials">
              <a href={site.socials.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">in</a>
              <a href={site.socials.upwork} target="_blank" rel="noopener" aria-label="Upwork">up</a>
              <a href={site.socials.github} target="_blank" rel="noopener" aria-label="GitHub">gh</a>
              <a href={`https://wa.me/${site.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener" aria-label="WhatsApp">wa</a>
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/work/">All projects</Link></li>
              <li><Link href="/work/eye-of-love/">Eye of Love case study</Link></li>
              <li><Link href="/work/byedit/">BYEDIT case study</Link></li>
              <li><Link href="/about/">About Momna</Link></li>
              <li><Link href="/about/#awards">Awards and certificates</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              {site.emails.map((e) => (
                <li key={e}><a href={`mailto:${e}`}>{e}</a></li>
              ))}
              <li><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
              <li><Link href="/contact/#book">Book a 30 minute call</Link></li>
              <li style={{ color: "#8d93a8" }}>Pakistan · working with clients worldwide</li>
            </ul>
          </div>
        </div>
        <div className="f-bottom">
          <span>© {year} Momna Waryam Khan. All rights reserved.</span>
          <span>Technical Lead · Shopify, WordPress &amp; Next.js Developer</span>
        </div>
      </div>
    </footer>
  );
}
