import Link from "next/link";
import { asset, site } from "@/data/site";
import { services } from "@/data/services";
import { allProjects, showcaseProjects } from "@/lib/stores";
import HeroWall from "@/components/site/HeroWall";
import CurvedShowcase from "@/components/site/CurvedShowcase";
import Faq from "@/components/site/Faq";
import CtaBand from "@/components/site/CtaBand";
import Recommendations from "@/components/site/Recommendations";
import Vsl from "@/components/site/Vsl";
import BookingWizard from "@/components/site/BookingWizard";

export const metadata = { alternates: { canonical: `${site.url}/` } };

const FAQS = [
  ["Who is Momna Waryam Khan?", "Momna Waryam Khan is a Technical Lead at Convertt and a senior Shopify, WordPress and Next.js developer. She has built and improved 200+ Shopify stores and leads the developers who deliver them."],
  ["What does the free audit cover?", "A live 30 minute review of your store or website: speed, product pages, cart and checkout, and the first fixes worth making. You keep the list whether you hire me or not."],
  ["Can you improve my existing store instead of rebuilding it?", "Usually, yes. Most stores leak sales in a few pages and flows, not everywhere. The audit shows which ones."],
  ["How do I start?", "Book a free audit or send a message. I reply within one working day."],
];

export default function Home() {
  const all = allProjects();
  const stores = showcaseProjects();
  const logos = all.filter((p) => p.logo);

  return (
    <>
      {/* ===== Banner ===== */}
      <section className="hero" aria-labelledby="hero-title">
        <HeroWall stores={stores} />
        <div className="wrap">
          <div className="hero-copy">
            <span className="pill">
              <span className="dot" aria-hidden="true" />
              Technical Lead at Convertt · Open to new projects
            </span>
            <h1 id="hero-title">
              Momna Waryam <span className="last">Khan</span>
              <span className="role">Technical Lead &amp; Senior Shopify Developer</span>
            </h1>
            <p className="tagline">Turning Ideas Into Powerful Digital Experiences.</p>
            <p className="intro">
              I build Shopify stores, WordPress websites and custom Next.js apps that load fast, look premium and turn visitors into customers. Then I lead the team that ships them on time.
            </p>
            <div className="btns">
              <Link className="btn" href="/work/">View My Work <span className="ar">→</span></Link>
              <Link className="btn ghost" href="/contact/">Let&apos;s Work Together</Link>
            </div>
            <p className="assure">Free 30 minute store audit. You keep the fixes, whether you hire me or not.</p>
            <ul className="trust">
              <li><b><span data-count="200">200</span>+</b>Shopify stores built</li>
              <li><b><span data-count="50">50</span>+</b>WordPress websites</li>
              <li><b><span data-count="10">10</span>+</b>Custom builds</li>
              <li><b>Award <span data-count="2026">2026</span></b>Convertt</li>
            </ul>
          </div>
          <div className="hero-visual">
            <img
              className="cutout"
              src={asset("/images/momna-cutout.webp")}
              srcSet={`${asset("/images/momna-cutout-480.webp")} 480w, ${asset("/images/momna-cutout.webp")} 820w`}
              sizes="(max-width: 960px) 88vw, 500px"
              width="820"
              height="943"
              alt="Momna Waryam Khan, Technical Lead and senior Shopify developer"
              fetchPriority="high"
            />
            <div className="float id"><b>Momna Waryam Khan <i aria-hidden="true">✓</i></b>Technical Lead, Convertt</div>
            <Link className="float f1" href="/about/#awards"><span className="ic" aria-hidden="true">★</span><span><b>Award 2026</b>Convertt</span></Link>
            <div className="float f2"><span className="ic" aria-hidden="true">◆</span><span><b><span data-count="200">200</span>+</b>Shopify stores</span></div>
            <div className="float f3"><span className="ic" aria-hidden="true">↗</span><span><b>CRO &amp; speed</b>Built in, not bolted on</span></div>
          </div>
        </div>
      </section>

      {/* ===== Logos ===== */}
      <section className="logos" aria-label="Brands I have built and improved stores for">
        <p>Stores I have built and improved</p>
        <div className="m-mask">
          <div className="marquee">
            {[...logos, ...logos].map((p, i) => (
              <span className="logo-chip" key={`${p.slug}-${i}`} aria-hidden={i >= logos.length || undefined}>
                <img src={p.logo} alt={i < logos.length ? p.name : ""} loading="lazy" />
              </span>
            ))}
          </div>
        </div>
      </section>

      <Vsl />

      {/* ===== Services ===== */}
      <section className="section paper" id="services" aria-labelledby="svc-title">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">What I do</span>
              <h2 id="svc-title">Six ways I help you <span className="s">sell more.</span></h2>
              <p>One focused project, or a technical lead for your whole roadmap. Every build starts with the buyer, not the template.</p>
            </div>
            <Link className="textlink" href="/services/">Compare all services →</Link>
          </div>
          <div className="grid g3">
            {services.map((s, i) => (
              <Link key={s.slug} className="card svc reveal" href={`/services/${s.slug}/`}>
                <span className="num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <ul>
                  {s.deliverables.slice(0, 3).map((d) => <li key={d}>{d}</li>)}
                </ul>
                <span className="go">{s.cta} <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Showcase ===== */}
      <section className="section" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">Live and selling</span>
              <h2 id="work-title">Stores your competitors <span className="s">quietly study.</span></h2>
              <p>{all.length} stores and websites, from fashion and footwear to supplements and clinics. Tap any page to see it in full.</p>
            </div>
            <Link className="btn ghost" href="/work/">See all {all.length} projects <span className="ar">→</span></Link>
          </div>
        </div>
        <CurvedShowcase stores={stores} />
      </section>

      {/* ===== Numbers ===== */}
      <section className="section tight">
        <div className="wrap">
          <div className="stats reveal">
            <div><b><span data-count={all.length}>{all.length}</span></b><span>Brands in this portfolio, live and selling</span></div>
            <div><b><span data-count={new Set(all.map((p) => p.industry)).size}>{new Set(all.map((p) => p.industry)).size}</span></b><span>Industries, from fashion to clinics</span></div>
            <div><b><span data-count="6">6</span></b><span>Services, from Shopify builds to automation</span></div>
            <div><b><span data-count="2022">2022</span></b><span>Building stores and websites since</span></div>
          </div>
        </div>
      </section>

      {/* ===== Why book with me ===== */}
      <section className="section paper" id="about" aria-labelledby="why-title">
        <div className="wrap split top">
          <div className="sticky-col">
            <span className="eyebrow">Why book a consultation with me</span>
            <h2 id="why-title">A senior developer and a technical lead <span className="s">in one call.</span></h2>
            <p className="lead" style={{ marginBottom: 18 }}>
              <strong style={{ color: "var(--ink)" }}>Momna Waryam Khan</strong> is a Technical Lead at Convertt and a senior Shopify, WordPress and Next.js developer. On the call you talk to the person who plans the build and writes the code, so the advice is practical and ready to act on.
            </p>
            <div className="btns" style={{ marginTop: 22 }}>
              <Link className="btn" href="#book">Book my free consultation <span className="ar">→</span></Link>
              <Link className="btn ghost" href="/about/">More about me</Link>
            </div>
            <div className="profile" style={{ marginTop: 26, maxWidth: 420 }}>
              <img src={asset("/images/momna-portrait-navy.webp")} width="800" height="685" loading="lazy" alt="Momna Waryam Khan, Technical Lead" style={{ aspectRatio: "16/11", objectPosition: "50% 20%" }} />
              <div className="in">
                <h3>Momna Waryam Khan <i aria-hidden="true">✓</i></h3>
                <p>Technical Lead at Convertt · Award 2026 · Google AI Fundamentals</p>
              </div>
            </div>
          </div>
          <div className="why-list">
            {[
              ["You get a clear diagnosis, not a sales pitch", "I review your store live and show exactly where buyers drop off: speed, product pages, cart or checkout. You keep the list whether you hire me or not."],
              ["You talk to the person who builds it", "200+ Shopify stores, 50+ WordPress sites and custom Next.js builds. Every recommendation comes from code I have shipped myself."],
              ["Your project gets led, not just coded", "As Technical Lead I scope the work, plan milestones, guide developers and review every release, so launch dates hold."],
              ["Fixes ordered by what makes money first", "You leave with priorities: the quick wins to ship this week and the bigger changes worth planning."],
              ["Proven on real brands", "BYEDIT, Eye of Love, Bata, FitFuel, JADE, SmileWhite and more, across fashion, beauty, health and retail."],
            ].map(([t, d], i) => (
              <div key={t} className="why-item reveal">
                <span className="n">0{i + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </div>
            ))}
            <ol className="steps compact reveal">
              <li><h3>Book</h3><p>Pick a 30 minute slot below.</p></li>
              <li><h3>Review</h3><p>We go through your store live.</p></li>
              <li><h3>Plan</h3><p>You get the fixes, in order.</p></li>
            </ol>
          </div>
        </div>
      </section>

      <Recommendations />

      {/* ===== Booking ===== */}
      <section className="section sand" id="book" aria-labelledby="book-title">
        <div className="wrap split top">
          <div className="reveal">
            <span className="eyebrow">Free audit or consultation</span>
            <h2 id="book-title">Tell me about your store, <span className="s">then pick a time.</span></h2>
            <p className="lead" style={{ marginBottom: 22 }}>Four quick questions, your store details and a 30 minute slot. You leave the call with the first fixes worth making.</p>
            <ul className="checks">
              <li>A live review of your store, on screen</li>
              <li>Speed, product pages, cart and checkout</li>
              <li>A short, prioritised list of fixes, yours to keep</li>
              <li>No obligation and no sales pitch</li>
            </ul>
          </div>
          <BookingWizard />
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="wrap center">
          <div className="head reveal">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2 id="faq-title">Questions, <span className="s">answered.</span></h2>
            </div>
          </div>
          <div style={{ textAlign: "left" }}><Faq items={FAQS} /></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
