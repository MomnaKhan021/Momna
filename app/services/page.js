import Link from "next/link";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { services } from "@/data/services";
import { site } from "@/data/site";
import CtaBand from "@/components/site/CtaBand";

export const metadata = {
  title: "Services: Shopify, WordPress, Next.js, SEO & CRO",
  description: "Shopify and Shopify Plus development, WordPress websites, custom Next.js builds, automation, technical SEO and CRO by Technical Lead Momna Waryam Khan.",
  alternates: { canonical: `${site.url}/services/` },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs items={[["Services", "/services/"]]} />
          <span className="eyebrow">Services</span>
          <h1>Pretty sites don&apos;t pay the bills. <span className="s">Sites that sell do.</span></h1>
          <p className="lead">Six ways I help brands build, fix and grow online. Pick one focused project, or bring me in as the technical lead for your whole roadmap.</p>
          <div className="btns" style={{ marginTop: 28 }}>
            <Link className="btn" href="/contact/#book">Book a free audit <span className="ar">→</span></Link>
            <Link className="btn ghost" href="/work/">See the work</Link>
          </div>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          {services.map((s, i) => (
            <Link key={s.slug} className="svc-row reveal" href={`/services/${s.slug}/`}>
              <span className="n">0{i + 1}</span>
              <div>
                <h2>{s.title}</h2>
                <p>{s.short} <span style={{ color: "var(--ink)" }}>Best fit: {s.bestFit}</span></p>
              </div>
              <span className="btn sm ghost">{s.cta} <span className="ar">→</span></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
