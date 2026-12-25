"use client";

import { useRef, useState } from "react";

/** A grid on desktop, a swipeable row with dots on phones. */
export default function Swiper({ className = "", label, children }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const items = Array.isArray(children) ? children : [children];
  const step = () => {
    const c = track.current.children;
    return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : 1;
  };
  const onScroll = () => {
    const el = track.current;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setActive(end ? items.length - 1 : Math.round(el.scrollLeft / step()));
  };
  return (
    <div className="swiper">
      <div className={`swipe ${className}`} ref={track} onScroll={onScroll} role="group" aria-label={label}>
        {children}
      </div>
      <div className="dots">
        {items.map((_, i) => (
          <button key={i} type="button" aria-label={`Show ${i + 1} of ${items.length}`} aria-current={i === active} onClick={() => track.current.scrollTo({ left: i * step(), behavior: "smooth" })} />
        ))}
      </div>
    </div>
  );
}
