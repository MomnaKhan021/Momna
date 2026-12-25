import Link from "next/link";
import LinkedInIcon from "@/components/brand/LinkedInIcon";
import FooterCol from "./FooterCol";
import MwkMark from "@/components/brand/MwkMark";
import { services } from "@/data/services";
import { site } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="f-top">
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
              <a href={site.socials.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon size={18} /></a>
              <a href={site.socials.upwork} target="_blank" rel="noopener" aria-label="Upwork">up</a>
              <a href={site.socials.github} target="_blank" rel="noopener" aria-label="GitHub">gh</a>
              <a href={`https://wa.me/${site.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener" aria-label="WhatsApp">wa</a>
            </div>
          </div>
          <FooterCol title="Services">
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.title}</Link></li>
              ))}
            </ul>
          </FooterCol>
          <FooterCol title="Explore">
            <ul>
              <li><Link href="/work/">All projects</Link></li>
              <li><Link href="/work/eye-of-love/">Eye of Love case study</Link></li>
              <li><Link href="/work/byedit/">BYEDIT case study</Link></li>
              <li><Link href="/about/">About Momna</Link></li>
              <li><Link href="/about/#awards">Awards and certificates</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
            </ul>
          </FooterCol>
          <FooterCol title="Get in touch">
            <ul>
              {site.emails.map((e) => (
                <li key={e}><a href={`mailto:${e}`}>{e}</a></li>
              ))}
              <li><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
              <li><Link href="/contact/#book">Book a 30 minute call</Link></li>
              <li style={{ color: "#8d93a8" }}>Pakistan · working with clients worldwide</li>
            </ul>
          </FooterCol>
        </div>
        <div className="f-bottom">
          <span>© {year} Momna Waryam Khan. All rights reserved.</span>
          <span>Technical Lead · Shopify, WordPress &amp; Next.js Developer</span>
        </div>
      </div>
    </footer>
  );
}
