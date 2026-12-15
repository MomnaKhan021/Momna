"use client";

import { useEffect, useMemo, useState } from "react";
import { site } from "@/data/site";
import { submitForm } from "@/lib/submit";

const A = site.booking.availability;
const pad = (n) => String(n).padStart(2, "0");
const COMMON_ZONES = ["Asia/Karachi", "Asia/Dubai", "Europe/London", "Europe/Berlin", "America/New_York", "America/Chicago", "America/Los_Angeles", "Australia/Sydney", "UTC"];

/** All bookable slots (as UTC milliseconds) for the next A.daysAhead days. Availability is defined in A.timezone. */
function buildSlots(nowMs) {
  const [sh, sm] = A.start.split(":").map(Number);
  const [eh, em] = A.end.split(":").map(Number);
  const startMin = sh * 60 + sm;
  const endMin = eh * 60 + em;
  const base = new Date(nowMs + A.utcOffsetHours * 3600e3); // "wall clock" in availability zone
  const out = [];
  for (let d = 0; d <= A.daysAhead; d++) {
    const day = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate() + d));
    if (!A.days.includes(day.getUTCDay())) continue;
    for (let m = startMin; m + A.slotMinutes <= endMin; m += A.slotMinutes) {
      const ms = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), 0, m) - A.utcOffsetHours * 3600e3;
      if (ms >= nowMs + A.minNoticeHours * 3600e3) out.push(ms);
    }
  }
  return out;
}

export default function Booking() {
  const embedUrl = site.booking.url;
  const [now, setNow] = useState(null);
  const [tz, setTz] = useState("UTC");
  const [monthIdx, setMonthIdx] = useState(0);
  const [dayKey, setDayKey] = useState("");
  const [slot, setSlot] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto

  useEffect(() => {
    setNow(Date.now());
    setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
  }, []);

  const zones = useMemo(() => Array.from(new Set([tz, ...COMMON_ZONES])), [tz]);

  const { groups, months } = useMemo(() => {
    if (!now) return { groups: {}, months: [] };
    const keyFmt = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" });
    const g = {};
    for (const ms of buildSlots(now)) (g[keyFmt.format(ms)] ||= []).push(ms);
    const m = Array.from(new Set(Object.keys(g).map((k) => k.slice(0, 7)))).sort();
    return { groups: g, months: m };
  }, [now, tz]);

  // Keep the selection valid when the time zone or available days change.
  useEffect(() => {
    const keys = Object.keys(groups).sort();
    if (!keys.length) return;
    if (!dayKey || !groups[dayKey]) {
      setDayKey(keys[0]);
      setMonthIdx(0);
      setSlot(null);
    }
  }, [groups, dayKey]);

  if (embedUrl) {
    return (
      <div id="book" className="glass rounded-3xl p-5 sm:p-8">
        <p className="eyebrow">Free consultation</p>
        <h3 className="font-display mt-3 text-2xl sm:text-3xl">{site.booking.label}</h3>
        <a href={embedUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full sm:w-auto">
          Open booking calendar ↗
        </a>
        <div className="mt-6 overflow-hidden rounded-xl border border-line bg-ink">
          <iframe src={embedUrl} title="Book a website audit consultation" loading="lazy" className="h-[640px] w-full" />
        </div>
      </div>
    );
  }

  const month = months[monthIdx];
  const timeFmt = new Intl.DateTimeFormat(undefined, { timeZone: tz, hour: "numeric", minute: "2-digit" });
  const longFmt = new Intl.DateTimeFormat(undefined, { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const monthFmt = new Intl.DateTimeFormat(undefined, { timeZone: "UTC", month: "long", year: "numeric" });

  const cells = [];
  if (month) {
    const [y, mo] = month.split("-").map(Number);
    const lead = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay();
    const count = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    for (let i = 0; i < lead; i++) cells.push(null);
    for (let d = 1; d <= count; d++) cells.push(`${y}-${pad(mo)}-${pad(d)}`);
  }

  const pktFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: A.timezone,
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  async function onSubmit(e) {
    e.preventDefault();
    if (!slot) return;
    const fd = new FormData(e.currentTarget);
    if (fd.get("company")) return;
    setStatus("sending");
    const result = await submitForm({
      type: "booking",
      subject: `Consultation booking request: ${fd.get("name")} on ${longFmt.format(slot)}`,
      fields: {
        name: fd.get("name"),
        email: fd.get("email"),
        website: fd.get("website"),
        notes: fd.get("notes"),
        requested_time_visitor: `${longFmt.format(slot)} ${timeFmt.format(slot)} (${tz})`,
        requested_time_yours: `${pktFmt.format(slot)} (${A.timezone})`,
        requested_time_utc: new Date(slot).toISOString(),
      },
    });
    setStatus(result);
  }

  const gcalDate = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const gcalUrl = slot
    ? "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      `&text=${encodeURIComponent("Website audit consultation with " + site.shortName + " (pending confirmation)")}` +
      `&dates=${gcalDate(slot)}/${gcalDate(slot + A.slotMinutes * 60e3)}` +
      `&details=${encodeURIComponent("Requested via " + site.url + ". I will confirm by email.")}`
    : "";

  return (
    <div id="book" className="glass rounded-3xl p-5 sm:p-8">
      <p className="eyebrow">Free consultation · {A.slotMinutes} minutes</p>
      <h3 className="font-display mt-3 text-2xl sm:text-3xl">{site.booking.label}</h3>
      <p className="mt-2 text-sm text-mute" id="book-help">Choose a day and time. Times are shown in your local time zone.</p>

      {!now ? (
        <p className="mt-8 text-sm text-mute">Loading availability…</p>
      ) : (
        <>
          <label className="mt-5 grid gap-2 text-sm">
            <span className="text-mute">Time zone</span>
            <select className="field" value={tz} onChange={(e) => setTz(e.target.value)}>
              {zones.map((z) => (
                <option key={z} value={z}>
                  {z.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </label>

          {/* Month calendar */}
          <div className="mt-6" role="group" aria-label="Choose a date">
            <div className="mb-3 flex items-center justify-between">
              <button type="button" className="chip" onClick={() => setMonthIdx((i) => Math.max(0, i - 1))} disabled={monthIdx === 0} aria-label="Previous month">
                ←
              </button>
              <p className="font-display text-lg">{month ? monthFmt.format(new Date(`${month}-01T00:00:00Z`)) : ""}</p>
              <button type="button" className="chip" onClick={() => setMonthIdx((i) => Math.min(months.length - 1, i + 1))} disabled={monthIdx >= months.length - 1} aria-label="Next month">
                →
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs text-mute">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                <span key={d} className="py-1">
                  {d}
                </span>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {cells.map((key, i) =>
                key ? (
                  <button
                    key={key}
                    type="button"
                    disabled={!groups[key]}
                    aria-pressed={key === dayKey}
                    aria-label={groups[key] ? `${longFmt.format(groups[key][0])}, times available` : `${key}, unavailable`}
                    onClick={() => {
                      setDayKey(key);
                      setSlot(null);
                      setStatus("idle");
                    }}
                    className={`aspect-square rounded-xl text-sm transition ${
                      key === dayKey ? "bg-accent font-bold text-onaccent" : groups[key] ? "border border-line hover:border-accent" : "text-mute/40"
                    }`}
                  >
                    {Number(key.slice(8))}
                  </button>
                ) : (
                  <span key={`e${i}`} />
                )
              )}
            </div>
          </div>

          {/* Time slots */}
          {dayKey && groups[dayKey] && (
            <div className="mt-6">
              <p className="text-sm text-mute">{longFmt.format(groups[dayKey][0])}</p>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {groups[dayKey].map((ms) => (
                  <button
                    key={ms}
                    type="button"
                    aria-pressed={slot === ms}
                    aria-label={`${timeFmt.format(ms)} on ${longFmt.format(ms)}`}
                    onClick={() => {
                      setSlot(ms);
                      setStatus("idle");
                    }}
                    className={`rounded-xl border px-2 py-2.5 text-sm font-semibold transition ${
                      slot === ms ? "border-accent bg-accent text-onaccent" : "border-line hover:border-accent"
                    }`}
                  >
                    {timeFmt.format(ms)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Details */}
          {slot && (
            <form onSubmit={onSubmit} className="mt-6 grid gap-4 border-t border-line pt-6">
              <p className="text-sm">
                <span className="text-mute">Requested: </span>
                <strong>
                  {longFmt.format(slot)}, {timeFmt.format(slot)}
                </strong>{" "}
                <span className="text-mute">({tz.replace(/_/g, " ")})</span>
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm">
                  <span className="text-mute">Name</span>
                  <input className="field" name="name" required autoComplete="name" />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="text-mute">Email</span>
                  <input className="field" name="email" type="email" required autoComplete="email" inputMode="email" />
                </label>
              </div>
              <label className="grid gap-2 text-sm">
                <span className="text-mute">Website to review (optional)</span>
                <input className="field" name="website" type="url" inputMode="url" placeholder="https://yourstore.com" />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="text-mute">Notes (optional)</span>
                <textarea className="field min-h-20 resize-y" name="notes" rows={3} />
              </label>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full sm:w-auto">
                {status === "sending" ? "Sending…" : "Request this time"}
              </button>
              <p role="status" aria-live="polite" className="text-sm text-mute">
                {status === "sent" && (
                  <>
                    Request sent. I&apos;ll confirm by email, including the time zone.{" "}
                    <a href={gcalUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline">
                      Add to Google Calendar (pending)
                    </a>
                  </>
                )}
                {status === "mailto" && "Your email app should open with the request ready to send."}
              </p>
            </form>
          )}
        </>
      )}
    </div>
  );
}
