"use client";

import Link from "next/link";
import { useState } from "react";
import Swiper from "./Swiper";

/** Desktop: pick a service on the left, read it on the right. Phones: swipe the cards. */
export default function ServiceExplorer({ services }) {
  const [on, setOn] = useState(0);
  return (
    <div className="svx">
      <div className="svx-list">
        {services.map((s, i) => (
          <button key={s.slug} type="button" aria-pressed={i === on} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)}>
            <span>0{i + 1}</span>
            {s.title}
            <i aria-hidden="true">→</i>
          </button>
        ))}
      </div>
      <Swiper className="svx-panels" label="Services">
        {services.map((s, i) => (
          <article key={s.slug} className={`svx-panel${i === on ? " on" : ""}`}>
            <span className="num">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.short}</p>
            <ul>
              {s.deliverables.slice(0, 4).map((d) => <li key={d}>{d}</li>)}
            </ul>
            <Link className="btn gold sm" href={`/services/${s.slug}/`}>{s.cta} <span className="ar">→</span></Link>
          </article>
        ))}
      </Swiper>
    </div>
  );
}
