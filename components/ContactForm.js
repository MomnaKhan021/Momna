"use client";

import { useState } from "react";
import { site } from "@/data/site";

const topics = [
  "Website development",
  "Shopify project",
  "Custom software",
  "Business automation",
  "Technical consultation",
  "Website audit",
];

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.company) return; // honeypot

    const subject = `${data.topic}: enquiry from ${data.name}`;
    const body = `${data.message}\n\n${data.name}\n${data.email}`;

    if (site.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: data.name, email: data.email, topic: data.topic, message: data.message, _subject: subject }),
        });
        if (!res.ok) throw new Error("bad response");
        setStatus("sent");
        form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    // No endpoint configured: open the visitor's email app with the message pre-filled.
    window.location.href = `mailto:${site.emails[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-describedby="form-status">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm">
          <span className="text-mute">Name</span>
          <input className="field" name="name" type="text" required autoComplete="name" placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="text-mute">Email</span>
          <input className="field" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        </label>
      </div>

      <label className="grid gap-2 text-sm">
        <span className="text-mute">What do you need help with?</span>
        <select className="field" name="topic" defaultValue={topics[0]}>
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm">
        <span className="text-mute">Message</span>
        <textarea className="field min-h-36 resize-y" name="message" required rows={5} placeholder="Tell me a little about your project or store…" />
      </label>

      {/* Honeypot: hidden from people, tempting to bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      <p id="form-status" role="status" aria-live="polite" className="min-h-6 text-sm text-mute">
        {status === "sent" &&
          (site.formEndpoint
            ? "Thank you, your message has been sent. I'll get back to you soon."
            : "Your email app should open with the message ready to send.")}
        {status === "error" && (
          <>
            Something went wrong. Please email{" "}
            <a className="text-accent underline" href={`mailto:${site.emails[0]}`}>
              {site.emails[0]}
            </a>{" "}
            directly.
          </>
        )}
      </p>
    </form>
  );
}
