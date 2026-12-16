import Contact from "@/components/Contact";
import { services } from "@/data/services";
import { asset, site } from "@/data/site";
import CurvedShowcase from "./CurvedShowcase";
import HomeScript from "./HomeScript";
import MwkMark from "@/components/brand/MwkMark";
import "./home.css";

export default function HomePage({ stores }) {
  return (
    <div className="mwk">
<header><div className="wrap">
<a className="brand" href="#top" aria-label="Momna Waryam Khan, home"><MwkMark size={42} title="MWK" /><span>Momna Waryam Khan<small>Technical Lead</small></span></a>
<nav id="menu" aria-label="Main"><a href="#work">Work</a><a href="#about">About</a><a href="#services">Services</a><a href="#experience">Experience</a><a href="#recognition">Awards</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
<a className="btn" href="#book" data-go="consult">Book a call</a>
<button type="button" className="burger" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span><span></span></button>
</div></header>

<section className="hero dark" id="top"><div className="hglow" aria-hidden="true"></div><div className="wrap">
<div className="htext">
<span className="pill"><MwkMark size={22} title="" />Technical Lead at <b>Convertt</b></span>
<h1><span className="name">Momna Waryam <em>Khan</em></span><span className="role">Technical Lead &amp; Senior Shopify Developer</span></h1>
<p className="tagline">Turning Ideas Into Powerful Digital Experiences.</p>
<p className="lead">I lead development teams and build fast, high-converting Shopify and Shopify Plus stores, WordPress websites and custom Next.js applications for eCommerce brands in the UK, UAE, Pakistan and beyond. From eCommerce stores to custom software solutions, I help businesses build scalable, high-performing digital products.</p>
<div className="row"><a className="btn" href="#work">View My Work</a><a className="btn ghost" href="#contact">Let&apos;s Work Together</a></div>
<ul className="trust"><li><b>Award 2026</b>Convertt</li><li><b>200+</b>Shopify stores</li><li><b>Certified</b>Google AI Fundamentals</li></ul>
</div>
<div className="stage" id="stage">
<span className="ring" aria-hidden="true"></span>
<img className="ph" src={asset("/images/momna-hero.webp")} srcSet={`${asset("/images/momna-hero-520.webp")} 520w, ${asset("/images/momna-hero.webp")} 900w`} sizes="(max-width: 960px) 90vw, 560px" width="900" height="1026" alt="Momna Waryam Khan, Technical Lead and senior Shopify developer" fetchPriority="high" />
<div className="glass gid"><b>Momna Waryam Khan <i aria-hidden="true">✓</i></b>Technical Lead, Convertt</div>
<a className="glass g1" href="#recognition"><span className="gi" aria-hidden="true">★</span><span><b>Award 2026</b>Recognised by Convertt</span></a>
<div className="glass g2"><span className="gi" aria-hidden="true">◆</span><span><b>200+</b>Shopify stores built</span></div>
<div className="glass g3"><span className="gi" aria-hidden="true">↗</span><span><b>CRO</b>A/B testing and speed</span></div>
</div>
</div></section>

<div className="stats"><div className="wrap">
<div><b>200+</b>Shopify stores</div><div><b>50+</b>WordPress websites</div><div><b>10+</b>Custom builds</div><div><b>6</b>Case studies</div>
</div></div>

<section className="clients"><div className="wrap"><span className="label">Stores and brands I have worked with</span></div><div className="marquee"><div className="track" id="track"></div></div></section>

<section id="work"><div className="wrap">
<div className="whead"><div><span className="label">Project showcase</span><h2>Shopify stores I have built and led</h2><p style={{"color": "var(--muted)", "maxWidth": "620px", "margin": "0"}}>200+ Shopify and Shopify Plus stores designed, developed and optimised across fashion, beauty, health and retail. Tap any page to see it in full.</p></div><div className="chips" id="chips"></div></div>
<CurvedShowcase stores={stores} />
<div className="show" id="projects"></div>
<div className="row full" style={{"justifyContent": "center"}}><button type="button" className="btn ghost" id="more"></button><a className="btn ghost" href={asset("/work/")}>All projects by platform</a><a className="btn" href="#book" data-go="audit">Get my free audit →</a></div>
</div></section>

<section id="about" style={{"background": "#fff"}}><div className="wrap two">
<div><span className="label">About Momna Waryam Khan</span><h2>Building Digital Experiences That Drive Business Growth.</h2>
<p><strong>Momna Waryam Khan</strong> is a <strong>Technical Lead at Convertt</strong> and a senior Shopify, WordPress and Next.js developer. She has built and improved 200+ Shopify stores for eCommerce brands, and leads the developers who deliver them.</p>
<p>I help businesses build, improve, and scale their digital presence through custom website development, eCommerce solutions, software development, SEO, and conversion optimization.</p>
<p>I began with HTML and CSS, moved on to JavaScript, WordPress and Shopify, and now build with Next.js and backend tools. Today I split my time between hands-on development and managing projects and teams, so your work moves from requirements to delivery on schedule. In 2026 Convertt recognised my work with an award.</p>
<div className="row full"><a className="btn" href="#book" data-go="consult">Book a consultation</a><a className="btn ghost" href={site.socials.linkedin} target="_blank" rel="noopener">LinkedIn profile ↗</a></div></div>
<aside className="profile" aria-label="Momna Waryam Khan profile card">
<img src={asset("/images/momna-at-work.webp")} width="800" height="810" loading="lazy" alt="Momna Waryam Khan working on a Shopify project" />
<div className="pin"><h3>Momna Waryam Khan <i aria-hidden="true">✓</i></h3><p>Technical Lead and senior Shopify developer</p>
<dl>
<div><dt>Role</dt><dd>Technical Lead at Convertt</dd></div>
<div><dt>Known for</dt><dd>Shopify &amp; Shopify Plus, WordPress, Next.js, CRO</dd></div>
<div><dt>Work</dt><dd>200+ Shopify stores, 50+ WordPress sites</dd></div>
<div><dt>Award</dt><dd>Convertt award, 2026</dd></div>
<div><dt>Certificate</dt><dd>AI Fundamentals, Google</dd></div>
<div><dt>Based in</dt><dd>Pakistan, working with clients worldwide</dd></div>
</dl></div>
</aside>
</div></section>

<section id="leadership"><div className="wrap">
<div className="whead"><div><span className="label">How I lead projects</span><h2>Senior delivery, from brief to launch</h2><p style={{"maxWidth": "640px", "margin": "0"}}>As Technical Lead I own the technical plan, guide the developers and keep clients informed, so projects ship on time and stay easy to maintain.</p></div></div>
<ol className="lead-steps">
<li><b>01</b><h3>Discover and scope</h3><p>Requirement gathering with stakeholders, turned into a clear technical scope, milestones and estimates.</p></li>
<li><b>02</b><h3>Plan and assign</h3><p>Architecture, theme structure and integrations decided up front, then work split into owned tasks for the team.</p></li>
<li><b>03</b><h3>Build and review</h3><p>Hands-on development with code review and QA on every release, so quality holds as the team grows.</p></li>
<li><b>04</b><h3>Launch and optimise</h3><p>Performance, technical SEO and CRO after go-live, with A/B tests on product pages, cart and checkout.</p></li>
</ol>
<ul className="lchips"><li>Project management</li><li>Team coordination</li><li>Client communication</li><li>Requirement gathering</li><li>Task planning</li><li>Code review and QA</li><li>Project delivery</li><li>Problem solving</li></ul>
</div></section>

<section id="services"><div className="wrap"><span className="label">Services</span><h2>What I can do for you</h2>
<div className="grid svc">
{services.map((s) => (
  <div className="card" key={s.id}>
    <h3>{s.title}</h3>
    <p>{s.summary}</p>
    <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>
  </div>
))}
</div></div></section>

<section id="experience" style={{"background": "#fff"}}><div className="wrap"><span className="label">Experience</span><h2>From first page to technical lead</h2>
<div className="steps">
<div><h3>HTML &amp; CSS</h3>Building layouts by hand and learning how the web works.</div>
<div><h3>JavaScript</h3>Moving from static pages to interactive interfaces.</div>
<div><h3>WordPress</h3>Business sites, themes and plugins for many clients.</div>
<div><h3>Shopify</h3>Stores across industries, then custom themes.</div>
<div><h3>Next.js</h3>Full-stack work, APIs and admin portals.</div>
<div><h3>Technical Lead</h3>At Convertt: development plus project and team management.</div>
</div>
<div className="grid tools" id="tools"></div>

</div></section>

<section id="recognition"><div className="wrap">
<div className="whead"><div><span className="label">Recognition</span><h2>Awards and certificates</h2><p style={{"color": "var(--muted)", "maxWidth": "620px", "margin": "0"}}>Recognition for my work as a Technical Lead, and the courses I keep learning from.</p></div></div>
<div className="recog">
<figure className="award"><img src={asset("/images/momna-award-2026.webp")} width="760" height="917" loading="lazy" alt="Momna Waryam Khan receiving her 2026 award from Convertt" /><figcaption><span className="label">Award · 2026</span><h3>Award from Convertt</h3><p>Presented to Momna Waryam Khan at Convertt in 2026.</p></figcaption></figure>
<div className="cred"><span className="label">Certificate · September 2026</span><h3>AI Fundamentals</h3><p>Google, on Coursera.</p><a href="https://coursera.org/verify/L1M4UB0F0W0G" target="_blank" rel="noopener">Verify certificate ↗</a></div>
</div>
</div></section>

<section id="video" hidden><div className="wrap"><span className="label">Meet Momna</span><h2>A short hello</h2><div className="screen"></div></div></section>

<section id="book"><div className="wrap">
<div style={{"textAlign": "center"}}><span className="label">Free audit and consultation</span><h2>Tell me about your store, then pick a time</h2><p>Four quick questions, your store details and a 30 minute slot.</p></div>
<div className="card" id="wiz"></div>
</div></section>

<section id="faq"><div className="wrap" style={{"maxWidth": "900px"}}><span className="label">FAQ</span><h2>Before we start</h2>
<details><summary>Who is Momna Waryam Khan?</summary><p>Momna Waryam Khan is a Technical Lead at Convertt and a senior Shopify, WordPress and Next.js developer who has built and improved 200+ Shopify stores. She leads development teams and offers free store audits and consultations.</p></details>
<details><summary>Which platforms do you work with?</summary><p>Shopify including Plus, WordPress, and custom Next.js and React builds, plus backend and CMS integrations.</p></details>
<details><summary>What does the audit cover?</summary><p>Speed and Core Web Vitals, technical and on-page SEO, user experience, and conversion issues on product pages, cart and checkout.</p></details>
<details><summary>Can you improve my existing site?</summary><p>Yes: optimisation, redesign, custom features, app and API work, or a rebuild.</p></details>
<details><summary>Do you build custom software and automation?</summary><p>Yes, including web apps, admin portals, dashboards, workflow automation and AI automation.</p></details>
<details><summary>How do I start?</summary><p>Request a free audit or book a consultation above.</p></details>
</div></section>

<Contact />

<footer className="dark"><div className="wrap">
<MwkMark size={64} title="MWK" className="fmark" /><div className="big">Momna Waryam Khan</div><p className="frole">Technical Lead · Shopify, WordPress &amp; Next.js Developer</p>
<p>Ready to fix what is slowing your sales?</p>
<div className="row full" style={{"justifyContent": "center"}}><a className="btn" href="#book" data-go="audit">Get my free audit →</a><a className="btn ghost" href="https://wa.me/923002840087" target="_blank" rel="noopener">WhatsApp me</a></div>
<div className="links"><a href="mailto:connectwithmomna@gmail.com">connectwithmomna@gmail.com</a><a href="tel:+923002840087">+92 300 2840087</a><a href="https://www.linkedin.com/in/momnawaryamkhan/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.upwork.com/freelancers/momnawaryamkhan" target="_blank" rel="noopener">Upwork</a><a href="https://github.com/MomnaKhan021" target="_blank" rel="noopener">GitHub</a></div>
<p style={{"fontSize": "12px", "opacity": ".7", "marginTop": "18px"}}>© {new Date().getFullYear()} Momna Waryam Khan</p>
</div></footer>
<div className="cta" hidden><a className="btn" href="#book" data-go="audit">Get my free audit →</a></div>
      <HomeScript />
    </div>
  );
}
