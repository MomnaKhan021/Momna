import Link from "next/link";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { site } from "@/data/site";
import { industries } from "@/data/projects";
import { allProjects } from "@/lib/stores";
import WorkGrid from "@/components/site/WorkGrid";
import CtaBand from "@/components/site/CtaBand";

export const metadata = {
  title: "Work: Shopify Stores, Websites & Case Studies",
  description: `All 30+ Shopify stores, websites and custom builds by Momna Waryam Khan, with case studies, live links and full-page previews.`,
  alternates: { canonical: `${site.url}/work/` },
};

export default function WorkPage() {
  const projects = allProjects();
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs items={[["Work", "/work/"]]} />
          <span className="eyebrow">Work</span>
          <h1>Real stores. Real brands. <span className="s">Live and selling.</span></h1>
          <p className="lead">
            {projects.length} Shopify stores, websites and custom builds across fashion, footwear, jewellery, supplements, clinics and more. Open any project for the full page, what I built and the live link.
          </p>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          <WorkGrid projects={projects} industries={industries} />
        </div>
      </section>
      <CtaBand title={<>Want your store <span className="s">on this wall?</span></>} cta="Book my free audit" />
    </>
  );
}
