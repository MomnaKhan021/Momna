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
import Swiper from "@/components/site/Swiper";
import ServiceExplorer from "@/components/site/ServiceExplorer";
import LinkedInIcon from "@/components/brand/LinkedInIcon";

export const metadata = { alternates: { canonical: `${site.url}/` } };

const FAQS = [
  ["Who is Momna Waryam Khan?", "Momna Waryam Khan is a Technical Lead at Convertt and a senior Shopify, WordPress and Next.js developer. She has built and improved 250+ Shopify stores and leads the developers who deliver them."],
  ["What does the free audit cover?", "A live 30 minute review of your store or website: speed, product pages, cart and checkout, and the first fixes worth making. You keep the list whether you hire me or not."],
  ["Can you improve my existing store instead of rebuilding it?", "Usually, yes. Most stores leak sales in a few pages and flows, not everywhere. The audit shows which ones."],
  ["How do I start?", "Book a free audit or send a message. I reply within one working day."],
];

export default function Home() {
  const all = allProjects();
  const stores = showcaseProjects();
  const logos = all.filter((p) => p.logo && p.slug !== "eman-labs"); // its site is "coming soon"
  const industries = new Set(all.map((p) => p.industry)).size;
  const STATS = [
    [250, "Shopify stores built and improved"],
    [50, "WordPress websites delivered"],
    [all.length, "Brands in this portfolio"],
    [industries, "Industries, from fashion to clinics"],
  ];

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
            <Swiper className="trust" label="Highlights">
              <div key="t0"><b><span data-count="250">250</span>+</b>Shopify stores built</div>
              <div key="t1"><b><span data-count="50">50</span>+</b>WordPress websites</div>
              <div key="t2"><b><span data-count="10">10</span>+</b>Custom builds</div>
              <div key="t3"><b>Award <span data-count="2026">2026</span></b>Convertt</div>
            </Swiper>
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
            <div className="float f2"><span className="ic" aria-hidden="true">◆</span><span><b><span data-count="250">250</span>+</b>Shopify stores</span></div>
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
                <img src={p.logo} className={p.logoInvert ? "tile" : undefined} style={p.logoInvert ? { background: p.logoBg } : undefined} alt={i < logos.length ? p.name : ""} loading="lazy" />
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
              <p>One focused project, or a technical lead for your whole roadmap.</p>
            </div>
            <Link className="textlink" href="/services/">Compare all services →</Link>
          </div>
          <ServiceExplorer services={services} />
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
      <section className="section tight" aria-label="In numbers">
        <div className="wrap">
          <Swiper className="growth" label="In numbers">
            {STATS.map(([n, t]) => (
              <div key={t} className="grow reveal">
                <b><span data-count={n}>{n}</span><em>+</em></b>
                <span>{t}</span>
                <i aria-hidden="true" />
              </div>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ===== About + CRO ===== */}
      <section className="section paper" id="about" aria-labelledby="why-title">
        <div className="wrap">
          <div className="about-top reveal">
            <div>
              <span className="eyebrow">CRO, from a senior developer</span>
              <h2 id="why-title">I find the leak, <span className="s">then I code the fix.</span></h2>
              <p className="lead">The person who audits your store is the person who builds the change, so nothing gets lost in handover.</p>
            </div>
            <div className="me">
              <img src={asset("/images/momna-portrait-navy.webp")} width="72" height="72" loading="lazy" alt="Momna Waryam Khan" />
              <div>
                <b>Momna Waryam Khan</b>
                <span>Technical Lead at Convertt</span>
              </div>
              <a className="in-btn" href={site.socials.linkedin} target="_blank" rel="noopener" aria-label="Momna on LinkedIn"><LinkedInIcon /></a>
            </div>
          </div>
          <Swiper className="cro" label="How I improve conversion">
            {[
              ["Audit", "I walk your funnel live: speed, product page, cart and checkout, to see where buyers drop off."],
              ["Prioritise", "Fixes are ordered by what is likely to make money first, with quick wins up top."],
              ["Test", "Bigger changes run as A/B tests, so your visitors decide, not opinions."],
              ["Ship", "Winners go into clean theme code, reviewed and checked on real phones."],
            ].map(([t, d], i) => (
              <div key={t} className="cro-step reveal">
                <span>0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </Swiper>
          <div className="btns about-btns">
            <Link className="btn" href="#book">Book my free audit <span className="ar">→</span></Link>
            <Link className="btn ghost" href="/about/">More about me</Link>
          </div>
        </div>
      </section>

      <Recommendations />

      {/* ===== Booking ===== */}
      <section className="section quiz" id="book" aria-labelledby="book-title">
        <div className="wrap narrow">
          <div className="quiz-head reveal">
            <h2 id="book-title">Tell me about your store, <span className="s">then pick a time.</span></h2>
            <p>Four quick questions, then choose a free 30 minute slot.</p>
          </div>
          <BookingWizard startType="Free store audit" />
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="wrap faq-split">
          <div className="faq-side reveal">
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title">Frequently asked <span className="s">questions.</span></h2>
            <p>Didn&apos;t find yours? Email me and I reply within one working day.</p>
            <a className="mail" href={`mailto:${site.emails[1]}`}>{site.emails[1]}</a>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
