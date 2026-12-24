"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/data/site";
import { submitForm } from "@/lib/submit";

/* Free audit / consultation booking: 4 quick questions, store details, then a day and time.
   Slots are set in Pakistan time (UTC+5) and shown in the visitor's own time zone. */
const Q = [
  { k: "Conversion rate", q: "What is your store's conversion rate?", o: ["Under 1%", "1% to 2%", "2% to 3%", "Over 3%", "I don't know"] },
  { k: "Monthly sales", q: "What are your monthly sales?", o: ["Not selling yet", "Under $5,000", "$5,000 to $20,000", "Over $20,000", "Prefer not to say"] },
  { k: "Biggest problem", q: "What is hurting sales the most?", o: ["Visitors, but few orders", "Carts get abandoned", "Order value is low", "Site is slow or looks dated", "Not enough traffic"] },
  { k: "Sales report", q: "How often do you review a sales and funnel report?", o: ["Every week", "Once a month", "Rarely", "We don't have one"] },
];
const TIPS = {
  "Visitors, but few orders": "Product pages: offer, photos, reviews and the add to cart button.",
  "Carts get abandoned": "Shipping costs, express payment and recovery emails.",
  "Order value is low": "Bundles, upsells and a free shipping threshold.",
  "Site is slow or looks dated": "Mobile speed, apps, images and theme code.",
  "Not enough traffic": "Search basics and landing pages before more ad spend.",
};
const SLOTS = [14, 16, 18, 20];
const TOTAL = 7;
const WA = site.phone.replace(/\D/g, "");
const EMAIL = "connectwithmomna@gmail.com";
const pad = (n) => String(n).padStart(2, "0");
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const validUrl = (v) => /^(https?:\/\/)?[^\s/]+\.[a-z]{2,}(\/\S*)?$/i.test(v);

export default function BookingWizard({ startType = "" }) {
  const [step, setStep] = useState(startType ? 1 : 0);
  const [type, setType] = useState(startType);
  const [a, setA] = useState([]);
  const [d, setD] = useState({ store: "", url: "", name: "", email: "" });
  const [err, setErr] = useState("");
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState(null);
  const [status, setStatus] = useState("");
  const [month, setMonth] = useState(null);
  const box = useRef(null);
  const first = useRef(null);

  const range = useMemo(() => {
    const t = new Date();
    const f = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1);
    const l = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 60);
    return { f, l, today: iso(t) };
  }, []);
  useEffect(() => setMonth(new Date(range.f.getFullYear(), range.f.getMonth(), 1)), [range]);

  // Buttons elsewhere on the page ("Book a free audit") can jump straight in.
  useEffect(() => {
    const go = (e) => {
      const t = e.currentTarget.dataset.book;
      setType(t === "consult" ? "Consultation" : "Free store audit");
      setStep(1);
    };
    const els = document.querySelectorAll("[data-book]");
    els.forEach((el) => el.addEventListener("click", go));
    return () => els.forEach((el) => el.removeEventListener("click", go));
  }, []);

  useEffect(() => {
    if (!first.current) {
      first.current = true;
      return;
    }
    const h = box.current?.querySelector("h3");
    if (h) {
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
    }
    if (box.current && box.current.getBoundingClientRect().top < 70) box.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const open = (dt) => dt.getDay() % 6 !== 0 && iso(dt) >= iso(range.f) && iso(dt) <= iso(range.l);
  const tz = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "";
  const progress = `${Math.round((step / (TOTAL - 1)) * 100)}%`;

  const days = useMemo(() => {
    if (!month) return [];
    const y = month.getFullYear();
    const m = month.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7; // Monday first
    const count = new Date(y, m + 1, 0).getDate();
    return [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(y, m, i + 1))];
  }, [month]);

  const times = day
    ? SLOTS.map((h) => {
        const t = new Date(`${day}T${pad(h)}:00:00+05:00`);
        return { t, label: t.toLocaleString([], { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) };
      })
    : [];

  const canPrev = month && (month.getFullYear() > range.f.getFullYear() || month.getMonth() > range.f.getMonth());
  const canNext = month && new Date(month.getFullYear(), month.getMonth() + 1, 1) <= range.l;

  function saveDetails(e) {
    e.preventDefault();
    if (!d.store.trim() || !d.name.trim()) return setErr("Please add your store name and your name.");
    if (d.url && !validUrl(d.url)) return setErr("Please check the store URL, for example yourstore.com.");
    if (!validEmail(d.email)) return setErr("Please add a valid email so I can confirm the time.");
    setErr("");
    setStep(6);
  }

  async function send() {
    if (!slot) return setErr("Choose a day and a time first.");
    setErr("");
    setStatus("sending");
    const body =
      `Booking: ${type}\nTime: ${slot.label} (${tz})\nName: ${d.name}\nEmail: ${d.email}\nStore: ${d.store}\nURL: ${d.url}\n` +
      Q.map((q, i) => `${q.k}: ${a[i] || "not answered"}`).join("\n");
    const res = await submitForm({ subject: `${type}: ${d.store}`, type, fields: { Name: d.name, Email: d.email, Store: d.store, URL: d.url, Details: body } });
    setStatus(res === "sent" ? "sent" : body);
  }

  const gcal = slot
    ? "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
      encodeURIComponent(`${type} with Momna Waryam Khan`) +
      "&dates=" +
      [slot.t, new Date(+slot.t + 18e5)].map((x) => x.toISOString().replace(/[-:]|\.\d{3}/g, "")).join("/") +
      "&add=" +
      encodeURIComponent(EMAIL)
    : "";

  return (
    <div className="booking" ref={box} id="booking-wizard">
      <div className="progress" aria-hidden="true"><span style={{ width: progress }} /></div>

      {step === 0 && (
        <>
          <span className="step-label">Free and no obligation</span>
          <h3>What would you like to book?</h3>
          <div className="opts">
            {[
              ["Free store audit", "A live review of your store, with the first fixes to make."],
              ["Consultation", "Talk through a new build, a project or a team need."],
            ].map(([v, s]) => (
              <button key={v} type="button" className="opt" aria-pressed={type === v} onClick={() => (setType(v), setStep(1))}>
                {v}
                <small>{s}</small>
              </button>
            ))}
          </div>
        </>
      )}

      {step >= 1 && step <= 4 && (
        <>
          <span className="step-label">Question {step} of 4 · {Q[step - 1].k}</span>
          <h3>{Q[step - 1].q}</h3>
          <div className="opts">
            {Q[step - 1].o.map((o) => (
              <button key={o} type="button" className="opt" aria-pressed={a[step - 1] === o} onClick={() => { const n = [...a]; n[step - 1] = o; setA(n); setStep(step + 1); }}>
                {o}
              </button>
            ))}
          </div>
          <button type="button" className="back" onClick={() => setStep(step - 1)}>← Back</button>
        </>
      )}

      {step === 5 && (
        <form onSubmit={saveDetails} noValidate>
          <span className="step-label">Almost there</span>
          <h3>Your store details</h3>
          <div className="form-grid" style={{ margin: "18px 0" }}>
            {[
              ["store", "Store or business name", "text", "organization"],
              ["url", "Store URL", "url", "url"],
              ["name", "Your name", "text", "name"],
              ["email", "Email", "email", "email"],
            ].map(([k, l, t, ac]) => (
              <label key={k} className="field">
                {l}
                <input className="input" type={t} autoComplete={ac} inputMode={k === "url" ? "url" : undefined} placeholder={k === "url" ? "yourstore.com" : undefined} value={d[k]} onChange={(e) => setD({ ...d, [k]: e.target.value })} />
              </label>
            ))}
          </div>
          <button className="btn">Choose a time <span className="ar">→</span></button>
          <p className="err" role="alert">{err}</p>
          <button type="button" className="back" onClick={() => setStep(4)}>← Back</button>
        </form>
      )}

      {step === 6 && (
        <>
          <div className="summary-box">
            <b>Starting points for {d.store}</b>
            <ul>
              <li>{TIPS[a[2]] || "Product pages, speed and checkout."}</li>
              {a[3] && a[3] !== "Every week" && <li>A simple weekly sales and funnel report.</li>}
              {(a[0] === "Under 1%" || a[0] === "I don't know") && <li>Conversion tracking you can trust.</li>}
            </ul>
          </div>
          <h3 style={{ marginTop: 18 }}>Pick a day and time</h3>
          <p className="tz">Times are shown in your time zone{tz ? `: ${tz}` : ""}. Monday to Friday.</p>
          <div className="cal-wrap">
            <div className="cal">
              <div className="cal-head">
                <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} disabled={!canPrev} aria-label="Previous month">‹</button>
                <b aria-live="polite">{month?.toLocaleString([], { month: "long", year: "numeric" })}</b>
                <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} disabled={!canNext} aria-label="Next month">›</button>
              </div>
              <div className="cal-grid">
                {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((w) => (
                  <span key={w} className="dow" aria-hidden="true">{w}</span>
                ))}
                {days.map((dt, i) =>
                  dt ? (
                    <button
                      key={i}
                      type="button"
                      disabled={!open(dt)}
                      className={iso(dt) === range.today ? "today" : undefined}
                      aria-pressed={iso(dt) === day}
                      aria-label={dt.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })}
                      onClick={() => (setDay(iso(dt)), setSlot(null))}
                    >
                      {dt.getDate()}
                    </button>
                  ) : (
                    <span key={i} />
                  )
                )}
              </div>
            </div>
            <div className="slots" role="group" aria-label="Times">
              {!day && <p>Choose a weekday to see times.</p>}
              {times.map((x) => (
                <button key={x.label} type="button" className="slot" aria-pressed={slot?.label === x.label} onClick={() => setSlot(x)}>
                  {x.label}
                </button>
              ))}
            </div>
          </div>
          {status === "sent" ? (
            <div className="summary-box" role="status">
              <p className="ok" style={{ margin: 0 }}>Request sent. I will confirm by email.</p>
              <p style={{ margin: "8px 0 0" }}><a href={gcal} target="_blank" rel="noopener">Add this time to Google Calendar</a></p>
            </div>
          ) : status && status !== "sending" ? (
            <div className="summary-box" role="status">
              <p style={{ margin: "0 0 10px" }}><b>One more step:</b> send your request on WhatsApp or by email.</p>
              <div className="btns">
                <a className="btn sm" target="_blank" rel="noopener" href={`https://wa.me/${WA}?text=${encodeURIComponent(status)}`}>Send on WhatsApp</a>
                <a className="btn sm ghost" href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${type}: ${d.store}`)}&body=${encodeURIComponent(status)}`}>Send by email</a>
              </div>
            </div>
          ) : (
            <button type="button" className="btn" onClick={send} disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : `Request my ${type === "Consultation" ? "consultation" : "free audit"}`} <span className="ar">→</span>
            </button>
          )}
          <p className="err" role="alert">{err}</p>
          <button type="button" className="back" onClick={() => setStep(5)}>← Back</button>
        </>
      )}
    </div>
  );
}
