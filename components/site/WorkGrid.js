"use client";

import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";

const FILTERS = [
  ["all", "All projects", () => true],
  ["case", "Case studies", (p) => p.caseStudy],
  ["live", "Live sites", (p) => !!p.url],
  ["shopify", "Shopify", (p) => p.platforms.includes("Shopify")],
  ["custom", "Custom builds", (p) => p.platforms.includes("Custom")],
];

export default function WorkGrid({ projects, industries }) {
  const [f, setF] = useState("all");
  const [ind, setInd] = useState("");
  const list = useMemo(() => {
    const test = FILTERS.find((x) => x[0] === f)[2];
    return projects.filter((p) => test(p) && (!ind || p.industry === ind));
  }, [projects, f, ind]);
  return (
    <>
      <div className="head" style={{ alignItems: "center" }}>
        <div className="chips" role="group" aria-label="Filter projects">
          {FILTERS.map(([id, label, test]) => (
            <button key={id} type="button" className="chip" aria-pressed={f === id} onClick={() => setF(id)}>
              {label} <span style={{ opacity: 0.6, marginLeft: 6 }}>{projects.filter(test).length}</span>
            </button>
          ))}
        </div>
        <label className="field" style={{ minWidth: 220 }}>
          <span className="sr-only">Industry</span>
          <select className="input" value={ind} onChange={(e) => setInd(e.target.value)}>
            <option value="">All industries</option>
            {industries.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
      </div>
      <p aria-live="polite" style={{ color: "var(--muted)", marginTop: -20 }}>
        Showing {list.length} of {projects.length} projects
      </p>
      <div className="grid g3">
        {list.map((p) => (
          <ProjectCard key={p.slug} p={p} headingLevel={2} />
        ))}
      </div>
    </>
  );
}
