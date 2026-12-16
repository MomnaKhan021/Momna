"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/data/site";

/* Cover colours: charcoal, bronze, cream, brown. Cards cycle through them in order. */
const tones = [
  { cover: "bg-[#17181a] text-[#f4f4f2]", win: "bg-white/[0.07] border-white/15" },
  { cover: "bg-[#8c6430] text-white", win: "bg-white/[0.07] border-white/15" },
  { cover: "bg-[#e4dfd4] text-[#17181a]", win: "bg-white/55 border-black/10" },
  { cover: "bg-[#2b2824] text-[#f4f4f2]", win: "bg-white/[0.07] border-white/15" },
];

/** Coloured cover holding a browser window: the screenshot if it loads, the project name if not. */
export default function ProjectMockup({ project, index = 0 }) {
  const { name, url, image, caseStudy, platforms, tags } = project;
  const tone = tones[index % tones.length];
  const img = useRef(null);
  const [failed, setFailed] = useState(false);

  // A screenshot can fail before React attaches onError, so check once after mount too.
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && !el.naturalWidth) setFailed(true);
  }, []);

  const host = url ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "") : caseStudy ? "case study" : name;
  const kind = url ? "Live store" : caseStudy ? "Case study" : platforms.join(" + ");

  return (
    <div className={`flex flex-col rounded-xl p-3.5 ${tone.cover}`}>
      <div className={`flex aspect-[16/11] flex-col overflow-hidden rounded-xl border ${tone.win}`}>
        <div className="flex items-center gap-1.5 border-b border-current/20 px-2.5 py-2 text-[11px]">
          {[0, 1, 2].map((i) => (
            <i key={i} aria-hidden className="h-2 w-2 rounded-full bg-current opacity-35" />
          ))}
          <span className="ml-2 truncate opacity-75">{host}</span>
        </div>
        <div className="relative grid min-h-0 flex-1 place-content-center p-4 text-center">
          <p aria-hidden className="font-display text-3xl leading-tight">{name}</p>
          <p aria-hidden className="mt-1.5 text-xs uppercase tracking-[0.12em] opacity-75">{kind}</p>
          {image && !failed && (
            <img
              ref={img}
              src={asset(image)}
              alt={`${name} website screenshot`}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          )}
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {[...platforms, ...tags].map((t) => (
          <span key={t} className="rounded-full bg-current/10 px-2.5 py-0.5 text-[11px] font-bold">
            <span>{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
