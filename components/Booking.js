import { site } from "@/data/site";

/**
 * Calendar booking. Set NEXT_PUBLIC_BOOKING_URL to your Calendly / Cal.com / Google Calendar
 * appointment-schedule link and it is embedded here. Until then a clear email-based fallback shows.
 */
export default function Booking() {
  const url = site.booking.url;
  const fallback = `mailto:${site.emails[0]}?subject=${encodeURIComponent("Website audit consultation")}&body=${encodeURIComponent(
    "Hi Momna,\n\nI'd like to book a website audit consultation.\n\nWebsite URL:\nPreferred days/times (with timezone):\n"
  )}`;

  return (
    <div id="book" className="glass rounded-3xl p-5 sm:p-8">
      <p className="eyebrow">Free consultation</p>
      <h3 className="font-display mt-3 text-3xl">{site.booking.label}</h3>
      <p className="mt-3 text-mute">
        Pick a time that suits you and we&apos;ll review your site together: performance, SEO, user experience and
        conversion opportunities.
      </p>

      {url ? (
        <>
          <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full sm:w-auto">
            Open booking calendar ↗
          </a>
          <div className="mt-6 overflow-hidden rounded-xl border border-line bg-ink">
            <iframe
              src={url}
              title="Book a website audit consultation"
              loading="lazy"
              className="h-[640px] w-full"
            />
          </div>
        </>
      ) : (
        <a href={fallback} className="btn btn-primary mt-6 w-full sm:w-auto">
          Request an audit slot
        </a>
      )}
    </div>
  );
}
