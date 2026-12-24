"use client";

import { useState } from "react";
import { submitForm } from "@/lib/submit";

const NEEDS = ["Shopify store", "WordPress website", "Custom website or web app", "Software or automation", "SEO and speed", "CRO and A/B testing", "A role or team opportunity"];

export default function MessageForm() {
  const [f, setF] = useState({ name: "", email: "", need: NEEDS[0], message: "" });
  const [state, setState] = useState("");
  const [err, setErr] = useState("");
  async function onSubmit(e) {
    e.preventDefault();
    if (!f.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) || !f.message.trim()) return setErr("Please add your name, a valid email and a short message.");
    setErr("");
    setState("sending");
    const r = await submitForm({ subject: `Project enquiry: ${f.need}`, type: "message", fields: { Name: f.name, Email: f.email, Need: f.need, Message: f.message } });
    setState(r === "sent" ? "sent" : "mailto");
    if (r !== "sent") window.location.href = `mailto:momnakhan021@gmail.com?subject=${encodeURIComponent(`Project enquiry: ${f.need}`)}&body=${encodeURIComponent(`${f.message}\n\n${f.name}\n${f.email}`)}`;
  }
  if (state === "sent") return <p className="ok" role="status">Thanks, {f.name.split(" ")[0]}. Your message is in. I reply within one working day.</p>;
  return (
    <form onSubmit={onSubmit} noValidate style={{ display: "grid", gap: 14 }}>
      <div className="form-grid">
        <label className="field">Name<input className="input" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label className="field">Email<input className="input" type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
      </div>
      <label className="field">What do you need?
        <select className="input" value={f.need} onChange={(e) => setF({ ...f, need: e.target.value })}>{NEEDS.map((n) => <option key={n}>{n}</option>)}</select>
      </label>
      <label className="field">Message<textarea className="input" placeholder="Your store or website, what you need and your timeline." value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
      <div><button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"} <span className="ar">→</span></button></div>
      <p className="err" role="alert">{err}</p>
    </form>
  );
}
