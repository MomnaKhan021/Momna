import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/caseStudies";
import { site } from "@/data/site";
import ProjectVisual from "@/components/ProjectVisual";
import { MediaFrame } from "@/components/MediaFrame";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  const title = `${study.name} Case Study`;
  return {
    title,
    description: `${study.summary} Case study by ${site.name}.`,
    alternates: { canonical: `${site.url}/case-studies/${study.slug}/` },
    openGraph: { title: `${title} | ${site.name}`, description: study.summary },
  };
}

function Block({ label, children }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[220px_1fr] md:gap-10">
      <h2 className="eyebrow">{label}</h2>
      <div className="text-lg leading-relaxed text-bone/90">{children}</div>
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const idx = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <article className="mx-auto max-w-5xl px-6 pb-24 pt-32 md:pt-40">
      <Link href="/#case-studies" className="text-sm text-mute transition hover:text-accent">
        ← All case studies
      </Link>

      <header className="mt-8">
        <p className="eyebrow">Case study · {study.platform}</p>
        <h1 className="font-display mt-4 text-5xl leading-[1.05] md:text-7xl">{study.name}</h1>
        <p className="mt-6 max-w-2xl text-xl text-mute">{study.summary}</p>
      </header>

      <div className="mt-12">
        <ProjectVisual name={study.name} platform={study.platform} large />
      </div>

      <div className="mt-14">
        {study.overview && <Block label="Project overview"><p>{study.overview}</p></Block>}
        {study.gallery?.length > 0 && (
          <Block label="Inside the store">
            <ul className="grid gap-4 sm:grid-cols-2">
              {study.gallery.map((g) => (
                <li key={g.src}>
                  <MediaFrame src={g.src} alt={g.alt} width={1} height={1} sizes="(max-width: 640px) 92vw, 420px" />
                  <p className="mt-2 text-sm text-mute">{g.alt}</p>
                </li>
              ))}
            </ul>
          </Block>
        )}
        {study.requirements?.length > 0 && (
          <Block label="Client requirements"><List items={study.requirements} /></Block>
        )}
        {study.challenges?.length > 0 && (
          <Block label="Challenges"><List items={study.challenges} /></Block>
        )}
        {study.contribution?.length > 0 && (
          <Block label="My contribution"><List items={study.contribution} /></Block>
        )}
        {study.technologies?.length > 0 && (
          <Block label="Technologies used">
            <div className="flex flex-wrap gap-2">
              {study.technologies.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </Block>
        )}
        {study.implementation && <Block label="Final implementation"><p>{study.implementation}</p></Block>}
        {study.url && (
          <Block label="Live project">
            <a href={study.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Visit live site ↗
            </a>
          </Block>
        )}
      </div>

      <aside className="card mt-8 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-3xl">Need something like this?</h2>
          <p className="mt-2 text-mute">Let&apos;s talk about your store or product.</p>
        </div>
        <Link href="/#contact" className="btn btn-primary">Let&apos;s work together</Link>
      </aside>

      <nav className="mt-10 flex justify-end" aria-label="Next case study">
        <Link href={`/case-studies/${next.slug}/`} className="group text-right">
          <span className="text-sm text-mute">Next case study</span>
          <span className="font-display block text-3xl transition group-hover:text-accent">{next.name} →</span>
        </Link>
      </nav>
    </article>
  );
}
