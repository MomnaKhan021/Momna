"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { site } from "@/data/site";
import { submitForm } from "@/lib/submit";

// FullCalendar touches `window`, so it loads in the browser only.
const ConsultCalendar = dynamic(() => import("./ConsultCalendar"), {
  ssr: false,
  loading: () => <p className="mt-6 text-sm text-mute">Loading calendar…</p>,
});

const A = site.booking.availability;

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
  const [slot, setSlot] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto

  useEffect(() => {
    setNow(Date.now());
    setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
  }, []);

  const slots = useMemo(() => (now ? buildSlots(now) : []), [now]);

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

  const timeFmt = new Intl.DateTimeFormat(undefined, { timeZone: tz, hour: "numeric", minute: "2-digit" });
  const longFmt = new Intl.DateTimeFormat(undefined, { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" });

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
      <p className="mt-2 text-sm text-mute" id="book-help">Pick a day and time on the calendar below.</p>

      {!now ? (
        <p className="mt-8 text-sm text-mute">Loading availability…</p>
      ) : (
        <>
          <p className="mt-4 text-sm text-mute">
            Times are shown in your time zone: <strong className="text-bone">{tz.replace(/_/g, " ")}</strong>. Click an available time.
          </p>
          <div className="mt-4">
            <ConsultCalendar
              slots={slots}
              selected={slot}
              slotMinutes={A.slotMinutes}
              onSelect={(ms) => {
                setSlot(ms);
                setStatus("idle");
              }}
            />
          </div>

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
