"use client";

import { useState } from "react";
import { MediaFrame } from "./MediaFrame";

/**
 * Real screenshot when `image` is provided; otherwise a clean typographic placeholder.
 * (No stock or random imagery is ever used as a project screenshot.)
 */
export default function ProjectVisual({ name, platform, image = "", large = false, bare = false }) {
  const [failed, setFailed] = useState(false);
  if (image && !failed) {
    return <MediaFrame src={image} alt={`${name} website screenshot`} width={1200} height={750} className={bare ? "!rounded-none !border-0" : ""} onError={() => setFailed(true)} />;
  }

  const initials = name
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      role="img"
      aria-label={`${name} project placeholder`}
      className={`relative flex aspect-[16/10] w-full items-end overflow-hidden bg-raise ${
        bare ? "" : "rounded-2xl border border-line"
      } ${large ? "p-8 md:p-12" : "p-5"}`}
    >
      <span
        aria-hidden
        className={`font-display absolute right-4 top-1/2 -translate-y-1/2 select-none leading-none text-transparent ${
          large ? "text-[14rem] md:text-[20rem]" : "text-[8rem]"
        }`}
        style={{ WebkitTextStroke: "1px rgba(45,212,191,0.28)" }}
      >
        {initials}
      </span>
      <div className="relative">
        <p className="eyebrow">{platform}</p>
        <p className={`font-display mt-1 ${large ? "text-4xl md:text-5xl" : "text-2xl"}`}>{name}</p>
      </div>
    </div>
  );
}
