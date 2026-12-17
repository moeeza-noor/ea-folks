import { NextResponse } from "next/server";
import { contactSchema, toFieldErrors } from "@/lib/contact-schema";
import { mailConfigured, sendEnquiry } from "@/lib/mailer";
import { saveEnquiryToSheet, sheetsConfigured } from "@/lib/sheets";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Simple in-memory rate limit (per server instance). For multi-instance
   deployments, swap for a shared store such as Upstash/Redis. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

const json = (status: number, body: Record<string, unknown>) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  // Same-origin check (blocks cross-site form posts).
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return json(403, { ok: false, error: "forbidden" });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return json(429, { ok: false, error: "rate_limited", message: "Too many submissions. Please wait a few minutes and try again." });
  }

  const len = Number(req.headers.get("content-length") || 0);
  if (len > 20_000) return json(413, { ok: false, error: "too_large" });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json(400, { ok: false, error: "invalid_json" });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fields = toFieldErrors(parsed.error);
    // Spam signals: honeypot filled. Respond generically without detail.
    if (fields.website) return json(400, { ok: false, error: "rejected" });
    return json(422, { ok: false, error: "validation", fields });
  }

  const data = parsed.data;
  const elapsed = Date.now() - data.startedAt;
  // Too fast to be human (under 3s), or a stale/forged timestamp.
  if (elapsed < 3000 || elapsed > 1000 * 60 * 60 * 24) {
    return json(400, { ok: false, error: "rejected", message: "Please try submitting the form again." });
  }
  // Link-stuffed messages are almost always spam.
  if ((data.message.match(/https?:\/\//gi) || []).length > 3) {
    return json(400, { ok: false, error: "rejected", message: "Please remove most links from your message and try again." });
  }

  // Delivery: the Google Sheet (primary record) and/or email, whichever are configured.
  // Success is reported only if at least one actually accepted the enquiry.
  const channels: { name: string; run: () => Promise<void> }[] = [];
  const meta = { ip, userAgent: req.headers.get("user-agent") || "" };
  if (sheetsConfigured()) channels.push({ name: "sheet", run: () => saveEnquiryToSheet(data, meta) });
  if (mailConfigured()) channels.push({ name: "email", run: () => sendEnquiry(data, meta) });

  if (channels.length === 0) {
    // Honest failure: never pretend the enquiry was delivered.
    return json(503, {
      ok: false,
      error: "not_configured",
      message: "Online enquiries are temporarily unavailable. Please try again a little later.",
    });
  }

  const results = await Promise.allSettled(channels.map((c) => c.run()));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[contact] ${channels[i].name} delivery failed:`, r.reason instanceof Error ? r.reason.message : r.reason);
  });
  if (results.some((r) => r.status === "fulfilled")) return json(200, { ok: true });

  return json(502, {
    ok: false,
    error: "delivery_failed",
    message: "We couldn't send your enquiry just now. Your details are still in the form, so please try again in a few minutes.",
  });
}

export function GET() {
  return json(405, { ok: false, error: "method_not_allowed" });
}
