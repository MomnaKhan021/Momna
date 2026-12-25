"use client";

import { useState } from "react";

/** Footer column: always open on desktop, a tap-to-open section on phones. */
export default function FooterCol({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`f-col${open ? " open" : ""}`}>
      <h4>
        {title}
        <button type="button" aria-expanded={open} aria-label={title} onClick={() => setOpen(!open)} />
      </h4>
      {children}
    </div>
  );
}
