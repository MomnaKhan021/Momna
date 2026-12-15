"use client";

import { useState } from "react";
import { submitForm } from "@/lib/submit";

const focusAreas = ["Performance & Core Web Vitals", "Technical SEO", "Conversion (CRO)", "UX & design", "Bugs / custom features"];
const platforms = ["Shopify", "Shopify Plus", "WordPress", "Next.js / custom", "Other"];

export default function AuditForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("company")) return; // honeypot

    setStatus("sending");
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const result = await submitForm({
      type: "audit",
      subject: `Website audit request: ${fd.get("website")}`,
      fields: {
        name: fd.get("name"),
        email: fd.get("email"),
        website: fd.get("website"),
        platform: fd.get("platform"),
        focus: fd.getAll("focus").join(", "),
        notes: fd.get("notes"),
        preferred_date: fd.get("date"),
        preferred_time: fd.get("time"),
        timezone: tz,
      },
    });
    setStatus(result);
    if (result === "sent") form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" aria-describedby="audit-status">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm">
          <span className="text-mute">Name</span>
          <input className="field" name="name" required autoComplete="name" placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="text-mute">Email</span>
          <input className="field" name="email" type="email" required autoComplete="email" inputMode="email" placeholder="you@company.com" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <label className="grid gap-2 text-sm">
          <span className="text-mute">Website to audit</span>
          <input className="field" name="website" type="url" required inputMode="url" autoComplete="url" placeholder="https://yourstore.com" />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="text-mute">Platform</span>
          <select className="field" name="platform" defaultValue={platforms[0]}>
            {platforms.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="grid gap-3">
        <legend className="mb-1 text-sm text-mute">What should I focus on?</legend>
        <div className="flex flex-wrap gap-2">
          {focusAreas.map((f) => (
            <label key={f} className="cursor-pointer">
              <input type="checkbox" name="focus" value={f} className="peer sr-only" />
              <span className="chip peer-checked:border-accent peer-checked:bg-accent peer-checked:text-onaccent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
                {f}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm">
          <span className="text-mute">Preferred consultation date</span>
          <input className="field" name="date" type="date" />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="text-mute">Preferred time</span>
          <input className="field" name="time" type="time" />
        </label>
      </div>

      <label className="grid gap-2 text-sm">
        <span className="text-mute">Anything else I should know? (optional)</span>
        <textarea className="field min-h-28 resize-y" name="notes" rows={4} placeholder="Goals, problems you've noticed, deadlines…" />
      </label>

      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full sm:w-auto">
        {status === "sending" ? "Sending…" : "Request my free audit"}
      </button>

      <p id="audit-status" role="status" aria-live="polite" className="min-h-6 text-sm text-mute">
        {status === "sent" && "Thank you! Your audit request has been sent. I'll review your site and get in touch to confirm a time."}
        {status === "mailto" && "Your email app should open with the request ready to send. If it doesn't, email me directly."}
      </p>
    </form>
  );
}
