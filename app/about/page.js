import Link from "next/link";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { asset, site } from "@/data/site";
import { skillGroups } from "@/data/skills";
import CtaBand from "@/components/site/CtaBand";

export const metadata = {
  title: "About Momna Waryam Khan, Technical Lead",
  description: "Momna Waryam Khan is a Technical Lead at Convertt and senior Shopify, WordPress and Next.js developer with 250+ Shopify stores built and a 2026 Convertt award.",
  alternates: { canonical: `${site.url}/about/` },
};

const JOURNEY = [
  ["HTML & CSS", "Building layouts by hand and learning how the web really works."],
  ["JavaScript", "From static pages to interactive interfaces."],
  ["WordPress", "Business websites, custom themes and plugins for many clients."],
  ["Shopify", "Stores across fashion, beauty, health and retail, then custom themes and Shopify Plus."],
  ["Next.js", "Full-stack builds, APIs and admin portals."],
  ["Technical Lead at Convertt", "Hands-on development plus planning, team leadership and client delivery."],
];
const LEAD = [
  ["Project management", "Scope, milestones and delivery dates that hold."],
  ["Team coordination", "Developers aligned, unblocked and working on the right thing."],
  ["Client communication", "Regular updates and clear expectations, in plain language."],
  ["Requirement gathering", "Business goals turned into clear technical tasks."],
  ["Code review and QA", "Every release reviewed and tested before it goes live."],
  ["Problem solving", "Practical fixes for the hard issues others avoid."],
];

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap split">
          <div>
            <Breadcrumbs items={[["About", "/about/"]]} />
            <span className="eyebrow">About</span>
            <h1>Hi, I&apos;m Momna. <span className="s">I build stores that sell.</span></h1>
            <p className="lead">
              I&apos;m a Technical Lead at Convertt and a senior Shopify, WordPress and Next.js developer. I&apos;ve built and improved 250+ Shopify stores, and today I lead the developers who build them, from the first requirement to the day it goes live.
            </p>
            <div className="btns" style={{ marginTop: 26 }}>
              <Link className="btn" href="/contact/#book">Work with me <span className="ar">→</span></Link>
              <a className="btn ghost" href={site.socials.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
            </div>
          </div>
          <div className="photo" style={{ maxWidth: 460, justifySelf: "center" }}>
            <img src={asset("/images/momna-portrait-navy.webp")} width="800" height="685" alt="Momna Waryam Khan, Technical Lead" />
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap split top">
          <aside className="profile reveal sticky-col" aria-label="Momna Waryam Khan profile">
            <div className="in">
              <h3>Momna Waryam Khan <i aria-hidden="true">✓</i></h3>
              <p>Technical Lead and senior Shopify developer</p>
              <dl>
                <div><dt>Role</dt><dd>Technical Lead at Convertt</dd></div>
                <div><dt>Known for</dt><dd>Shopify &amp; Shopify Plus, WordPress, Next.js, CRO</dd></div>
                <div><dt>Work</dt><dd>250+ Shopify stores, 50+ WordPress sites, 10+ custom builds</dd></div>
                <div><dt>Award</dt><dd>Convertt, 2026</dd></div>
                <div><dt>Certificate</dt><dd>AI Fundamentals, Google</dd></div>
                <div><dt>Based in</dt><dd>Pakistan, working with clients worldwide</dd></div>
              </dl>
            </div>
          </aside>
          <div className="reveal">
            <span className="eyebrow">My story</span>
            <h2>From my first web page <span className="s">to Technical Lead.</span></h2>
            <p>I started with HTML and CSS because I wanted to understand how websites really work. JavaScript came next, then WordPress sites for business clients, then Shopify, where I found the work I love most: building stores that people actually buy from.</p>
            <p>Over the years that grew into 250+ Shopify and Shopify Plus stores, 50+ WordPress websites and a growing list of custom Next.js builds, admin portals and automations.</p>
            <p>At Convertt I lead development: I plan the technical approach, guide the team, review code and stay close to clients, while still writing code myself. In 2026 Convertt recognised that work with an award.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head reveal"><div><span className="eyebrow">Journey</span><h2>How I got <span className="s">here.</span></h2></div></div>
          <ol className="steps reveal" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(240px,100%),1fr))" }}>
            {JOURNEY.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="head reveal">
            <div>
              <span className="eyebrow">Leadership</span>
              <h2>A developer who can <span className="s">lead the build.</span></h2>
              <p>Hiring a senior developer who also manages the project means fewer hand-offs, fewer surprises and a launch date that holds.</p>
            </div>
          </div>
          <div className="grid g3">
            {LEAD.map(([t, d]) => <div key={t} className="card reveal"><h3>{t}</h3><p style={{ margin: 0, color: "#b8bdd2" }}>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section paper" id="skills">
        <div className="wrap">
          <div className="head reveal"><div><span className="eyebrow">Skills</span><h2>Tools I use <span className="s">every day.</span></h2></div></div>
          <div className="grid g3">
            {skillGroups.map((g) => (
              <div key={g.title} className="card reveal">
                <h3>{g.title}</h3>
                <div className="chips">{g.items.map((i) => <span key={i} className="chip">{i}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sand" id="awards">
        <div className="wrap">
          <div className="head reveal"><div><span className="eyebrow">Recognition</span><h2>Awards and <span className="s">certificates.</span></h2></div></div>
          <div className="grid g-award">
            <figure className="award reveal" style={{ margin: 0 }}>
              <img src={asset("/images/momna-award-2026.webp")} width="760" height="917" loading="lazy" alt="Momna Waryam Khan receiving her 2026 award at Convertt" />
              <figcaption className="in">
                <span className="eyebrow">Award · 2026</span>
                <h3>Award from Convertt</h3>
                <p>Presented to Momna Waryam Khan at Convertt in 2026, for her work leading development as Technical Lead.</p>
              </figcaption>
            </figure>
            <div style={{ display: "grid", gap: 18 }}>
              <div className="card cert reveal">
                <span className="eyebrow">Certificate · Sep 2026</span>
                <h3>AI Fundamentals</h3>
                <p>Google, on Coursera.</p>
                <a className="textlink" href="https://coursera.org/verify/L1M4UB0F0W0G" target="_blank" rel="noopener">Verify certificate ↗</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title={<>Let&apos;s build something <span className="s">that sells.</span></>} cta="Book a free call" />
    </>
  );
}
