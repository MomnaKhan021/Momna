import Link from "next/link";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { site } from "@/data/site";
import BookingWizard from "@/components/site/BookingWizard";
import MessageForm from "@/components/site/MessageForm";

export const metadata = {
  title: "Contact & Book a Free Store Audit",
  description: "Book a free 30 minute Shopify store audit or consultation with Momna Waryam Khan, or send a project message. Replies within one working day.",
  alternates: { canonical: `${site.url}/contact/` },
};

export default function ContactPage() {
  const wa = site.phone.replace(/\D/g, "");
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs items={[["Contact", "/contact/"]]} />
          <span className="eyebrow">Contact</span>
          <h1>Let&apos;s make your website <span className="s">work as hard as you do.</span></h1>
          <p className="lead">Book a free 30 minute audit, ask about a project, or talk about a role. I reply within one working day.</p>
        </div>
      </section>

      <section className="section paper" id="book" aria-labelledby="book-title">
        <div className="wrap split top">
          <div>
            <span className="eyebrow">Free audit or consultation</span>
            <h2 id="book-title">Tell me about your store, <span className="s">then pick a time.</span></h2>
            <p className="lead" style={{ marginBottom: 22 }}>Four quick questions, your store details and a 30 minute slot. You leave the call with the first fixes worth making.</p>
            <ul className="checks">
              <li>A live review of your store on screen</li>
              <li>Speed, product pages, cart and checkout</li>
              <li>A short, prioritised list of fixes, yours to keep</li>
              <li>No obligation and no sales pitch</li>
            </ul>
          </div>
          <BookingWizard />
        </div>
      </section>

      <section className="section" id="message" aria-labelledby="msg-title">
        <div className="wrap split top">
          <div className="card">
            <h2 id="msg-title" style={{ fontSize: "clamp(26px,3vw,36px)" }}>Send a message</h2>
            <p style={{ color: "var(--muted)" }}>Prefer writing? Tell me what you need.</p>
            <MessageForm />
          </div>
          <div style={{ display: "grid", gap: 18 }}>
            <div className="card">
              <h3>Email</h3>
              {site.emails.map((e) => <p key={e} style={{ margin: "0 0 6px" }}><a className="textlink" href={`mailto:${e}`}>{e}</a></p>)}
            </div>
            <div className="card">
              <h3>Phone and WhatsApp</h3>
              <div className="btns">
                <a className="btn sm" href={`https://wa.me/${wa}`} target="_blank" rel="noopener">WhatsApp me</a>
                <a className="btn sm ghost" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </div>
            </div>
            <div className="card">
              <h3>Profiles</h3>
              <div className="chips">
                <a className="chip" href={site.socials.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
                <a className="chip" href={site.socials.upwork} target="_blank" rel="noopener">Upwork ↗</a>
                <a className="chip" href={site.socials.github} target="_blank" rel="noopener">GitHub ↗</a>
              </div>
              <p style={{ margin: "14px 0 0", color: "var(--muted)", fontSize: 15 }}>Available for freelance projects, agency partnerships and remote Technical Lead roles.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
