import Link from "next/link";
import { asset, site } from "@/data/site";
import { services } from "@/data/services";
import { allProjects, showcaseProjects } from "@/lib/stores";
import HeroWall from "@/components/site/HeroWall";
import CurvedShowcase from "@/components/site/CurvedShowcase";
import Faq from "@/components/site/Faq";
import CtaBand from "@/components/site/CtaBand";
import Reviews from "@/components/site/Reviews";
import Vsl from "@/components/site/Vsl";
import BookingWizard from "@/components/site/BookingWizard";

export const metadata = { alternates: { canonical: `${site.url}/` } };

const FAQS = [
  ["Who is Momna Waryam Khan?", "Momna Waryam Khan is a Technical Lead at Convertt and a senior Shopify, WordPress and Next.js developer. She has built and improved 200+ Shopify stores and leads the developers who deliver them."],
  ["Which platforms do you work with?", "Shopify and Shopify Plus, WordPress, and custom builds with Next.js and React, plus the APIs and automation that connect them."],
  ["What does the free audit cover?", "A live 30 minute review of your store or website: speed, product pages, cart and checkout, and the first fixes worth making. You keep the list whether you hire me or not."],
  ["Can you improve my existing store instead of rebuilding it?", "Usually, yes. Most stores leak sales in a few pages and flows, not everywhere. The audit shows which ones."],
  ["Do you work with agencies and in-house teams?", "Yes. As a Technical Lead I plan the build, guide developers and review code, so I fit in with your team or your agency."],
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
              <li><b>Award 2026</b>Recognised by Convertt</li>
              <li><b>Certified</b>Google AI Fundamentals</li>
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
              <span className="logo-chip" key={`${p.slug}-${i}`} style={{ background: p.logoBg }} aria-hidden={i >= logos.length || undefined}>
                <img src={p.logo} alt={i < logos.length ? p.name : ""} loading="lazy" />
              </span>
            ))}
          </div>
        </div>
      </section>

      <Vsl />

      {/* ===== Numbers ===== */}
      <section className="section tight">
        <div className="wrap">
          <div className="stats reveal">
            <div><b><span data-count="200">200</span><em>+</em></b><span>Shopify and Shopify Plus stores built and improved</span></div>
            <div><b><span data-count="50">50</span><em>+</em></b><span>WordPress websites delivered</span></div>
            <div><b><span data-count="10">10</span><em>+</em></b><span>Custom Next.js builds, portals and automations</span></div>
            <div><b>2026</b><span>Award from Convertt for my work as Technical Lead</span></div>
          </div>
        </div>
      </section>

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

      {/* ===== Why me ===== */}
      <section className="section paper" aria-labelledby="why-title">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">Why work with me</span>
              <h2 id="why-title">A senior developer and a technical lead <span className="s">in one hire.</span></h2>
              <p>You get the person who writes the code and the person who makes sure it ships: planned, reviewed and delivered on time.</p>
            </div>
          </div>
          <div className="why">
            <div className="card reveal">
              <h3>I lead the build</h3>
              <p>As Technical Lead at Convertt I turn requirements into a clear plan, guide the developers and keep clients updated.</p>
              <ul className="checks">
                <li>Project management and delivery dates that hold</li>
                <li>Team coordination and task planning</li>
                <li>Code review and QA before every release</li>
                <li>Clear, regular client communication</li>
              </ul>
            </div>
            <div className="card reveal">
              <h3>I write the code</h3>
              <p>Hands-on across the stack your store or website runs on, so nothing is lost between design and launch.</p>
              <div className="chips">
                {["Shopify Liquid", "Shopify Plus", "Metafields", "WordPress", "Elementor", "Next.js", "React", "Node.js", "Tailwind CSS", "Payload CMS", "API integrations", "Figma to code", "Technical SEO", "Core Web Vitals", "A/B testing", "Git"].map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </div>
            <div className="card reveal">
              <h3>Built up step by step</h3>
              <p>Years of shipping real projects, from hand-coded pages to leading a development team.</p>
              <ul className="timeline">
                <li><span><b>HTML, CSS &amp; JavaScript</b> · the foundations</span></li>
                <li><span><b>WordPress</b> · 50+ business websites</span></li>
                <li><span><b>Shopify</b> · 200+ stores and Shopify Plus</span></li>
                <li><span><b>Next.js</b> · custom builds and portals</span></li>
                <li><span><b>Technical Lead, Convertt</b> · award 2026</span></li>
              </ul>
              <Link className="textlink" href="/about/" style={{ display: "inline-block", marginTop: 16 }}>My full story →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== How I work ===== */}
      <section className="section dark" aria-labelledby="how-title">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">How I work</span>
              <h2 id="how-title">Find. Plan. Build. <span className="s">Prove.</span></h2>
              <p>A senior process, so nothing gets lost between the brief, the design and the code.</p>
            </div>
          </div>
          <ol className="steps reveal">
            <li><h3>Find</h3><p>Your store already shows where buyers hesitate. I find it in your data, pages and checkout before touching code.</p></li>
            <li><h3>Plan</h3><p>Requirements turned into a clear technical scope, milestones and owned tasks. No surprises mid project.</p></li>
            <li><h3>Build</h3><p>Clean, editable code with review and QA on every release, tested on real phones and browsers.</p></li>
            <li><h3>Prove</h3><p>Speed, tracking and A/B tests after launch. What lifts sales stays live; what doesn't gets cut.</p></li>
          </ol>
        </div>
      </section>

      {/* ===== Who is ===== */}
      <section className="section" id="about" aria-labelledby="who-title">
        <div className="wrap split top">
          <div className="reveal">
            <span className="eyebrow">About</span>
            <h2 id="who-title">Building Digital Experiences That Drive <span className="s">Business Growth.</span></h2>
            <p className="lead" style={{ marginBottom: 18 }}>
              <strong style={{ color: "var(--ink)" }}>Momna Waryam Khan</strong> is a Technical Lead at Convertt and a senior Shopify, WordPress and Next.js developer. She has built and improved 200+ Shopify stores and leads the developers who deliver them.
            </p>
            <p>I help businesses build, improve, and scale their digital presence through custom website development, eCommerce solutions, software development, SEO, and conversion optimization.</p>
            <p>I started with HTML and CSS, moved through JavaScript, WordPress and Shopify, and now build with Next.js and backend tools. Today I split my time between hands-on development and leading projects and teams, so your work moves from requirements to launch on schedule.</p>
            <div className="btns" style={{ marginTop: 24 }}>
              <Link className="btn" href="/about/">More about me <span className="ar">→</span></Link>
              <a className="btn ghost" href={site.socials.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
            </div>
          </div>
          <aside className="profile reveal" aria-label="Momna Waryam Khan profile">
            <img src={asset("/images/momna-at-work.webp")} width="800" height="810" loading="lazy" alt="Momna Waryam Khan working on a Shopify project" />
            <div className="in">
              <h3>Momna Waryam Khan <i aria-hidden="true">✓</i></h3>
              <p>Technical Lead and senior Shopify developer</p>
              <dl>
                <div><dt>Role</dt><dd>Technical Lead at Convertt</dd></div>
                <div><dt>Known for</dt><dd>Shopify &amp; Shopify Plus, WordPress, Next.js, CRO</dd></div>
                <div><dt>Work</dt><dd>200+ Shopify stores, 50+ WordPress sites</dd></div>
                <div><dt>Award</dt><dd>Convertt, 2026</dd></div>
                <div><dt>Certificate</dt><dd>AI Fundamentals, Google</dd></div>
                <div><dt>Based in</dt><dd>Pakistan, working worldwide</dd></div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* ===== Awards ===== */}
      <section className="section sand" aria-labelledby="awards-title">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">Recognition</span>
              <h2 id="awards-title">Awards and <span className="s">certificates.</span></h2>
            </div>
            <Link className="textlink" href="/about/#awards">See all →</Link>
          </div>
          <div className="grid g-award">
            <figure className="award reveal" style={{ margin: 0 }}>
              <img src={asset("/images/momna-award-2026.webp")} width="760" height="917" loading="lazy" alt="Momna Waryam Khan receiving her 2026 award at Convertt" />
              <figcaption className="in">
                <span className="eyebrow">Award · 2026</span>
                <h3>Award from Convertt</h3>
                <p>Presented to Momna Waryam Khan at Convertt in 2026, for her work leading development as Technical Lead.</p>
              </figcaption>
            </figure>
            <div className="card cert reveal">
              <span className="eyebrow">Certificate · Sep 2026</span>
              <h3>AI Fundamentals</h3>
              <p>Google, on Coursera.</p>
              <a className="textlink" href="https://coursera.org/verify/L1M4UB0F0W0G" target="_blank" rel="noopener">Verify certificate ↗</a>
            </div>
          </div>
        </div>
      </section>

      <Reviews />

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
