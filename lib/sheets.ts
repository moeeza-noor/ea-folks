import type { ContactInput } from "./contact-schema";

/* Saves an enquiry as a row in the "EA-Folks enquiries" Google Sheet, through
   the Apps Script web app in integrations/google-sheets/Code.gs.
   The script URL and shared secret live only in server-side env vars. */

export function sheetsConfigured() {
  return Boolean(process.env.SHEETS_WEBHOOK_URL && process.env.SHEETS_WEBHOOK_SECRET);
}

export async function saveEnquiryToSheet(data: ContactInput, meta: { ip: string; userAgent: string }) {
  const res = await fetch(process.env.SHEETS_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // Apps Script answers a POST with a redirect to the result; fetch follows it.
    redirect: "follow",
    signal: AbortSignal.timeout(15_000),
    body: JSON.stringify({
      secret: process.env.SHEETS_WEBHOOK_SECRET,
      submittedAt: new Date().toISOString(),
      name: data.name,
      email: data.email,
      organization: data.organization,
      industry: data.industry || "",
      interest: data.interest,
      message: data.message,
      ip: meta.ip,
      userAgent: meta.userAgent.slice(0, 200),
    }),
  });
  const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!res.ok || !body?.ok) throw new Error(`Sheet rejected the enquiry (HTTP ${res.status}${body?.error ? `, ${body.error}` : ""})`);
}
