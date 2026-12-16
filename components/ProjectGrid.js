"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { filters } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }) {
  const [active, setActive] = useState("all");
  const reduce = useReducedMotion();

  const counts = useMemo(
    () => Object.fromEntries(filters.map((f) => [f.id, projects.filter(f.match).length])),
    [projects]
  );
  const current = filters.find((f) => f.id === active) || filters[0];
  const visible = useMemo(() => projects.filter(current.match), [projects, current]);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-wrap md:px-0">
        {filters.map((f) => {
          const on = f.id === active;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(f.id)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                on ? "border-accent bg-accent text-onaccent" : "border-line text-bone hover:border-bone"
              }`}
            >
              {f.label}
              <span className={`ml-2 text-xs ${on ? "text-onaccent/70" : "text-mute"}`}>{counts[f.id]}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"} in {current.label}
      </p>

      {visible.length === 0 ? (
        <div className="card mt-10 p-10 text-center text-mute">
          <p className="font-display text-2xl text-bone">{current.label} projects are coming soon.</p>
          <p className="mt-2 text-sm">Add them in data/projects.js and they will appear here automatically.</p>
        </div>
      ) : (
        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                layout
                key={p.slug}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
