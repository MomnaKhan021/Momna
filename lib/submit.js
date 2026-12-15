import { site } from "@/data/site";

function context(type) {
  const q = new URLSearchParams(window.location.search);
  return {
    form_type: type,
    submitted_at: new Date().toISOString(),
    page_url: window.location.href,
    referrer: document.referrer || "",
    utm_source: q.get("utm_source") || "",
    utm_medium: q.get("utm_medium") || "",
    utm_campaign: q.get("utm_campaign") || "",
    visitor_timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
  };
}

/**
 * Lead capture. Every submission goes to:
 *  1. your Google Sheet (site.leadsEndpoint, a Google Apps Script web app): the stored lead list
 *  2. your inbox (FormSubmit): instant email copy
 * If both fail, the visitor's email app opens with everything pre-filled, so no lead is lost.
 * Returns "sent" | "mailto".
 */
export async function submitForm({ subject, fields, type = "form" }) {
  const payload = { ...fields, ...context(type) };
  const jobs = [];

  if (site.leadsEndpoint) {
    jobs.push(
      fetch(site.leadsEndpoint, {
        method: "POST",
        mode: "no-cors", // Apps Script does not send CORS headers; the request is still delivered
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      })
    );
  }

  jobs.push(
    fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...payload, _subject: subject, _template: "table" }),
    }).then((r) => {
      if (!r.ok) throw new Error("bad response");
    })
  );

  const results = await Promise.allSettled(jobs);
  if (results.some((r) => r.status === "fulfilled")) return "sent";

  const text = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  window.location.href = `mailto:${site.emails[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  return "mailto";
}
