import { site } from "@/data/site";

/**
 * Sends a form to the configured endpoint (FormSubmit by default, or your own via
 * NEXT_PUBLIC_FORM_ENDPOINT). If the request fails, falls back to opening the visitor's email app
 * with everything pre-filled, so no enquiry is ever lost.
 * Returns "sent" | "mailto".
 */
export async function submitForm({ subject, fields }) {
  const text = Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  try {
    const res = await fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...fields, _subject: subject, _template: "table" }),
    });
    if (!res.ok) throw new Error("bad response");
    return "sent";
  } catch {
    window.location.href = `mailto:${site.emails[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    return "mailto";
  }
}
