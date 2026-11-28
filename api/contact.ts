import { contactSchema, type ContactErrorCode } from "../src/lib/contact-schema.js";
import { sendEnquiryEmail } from "./_lib/email.js";

/**
 * POST /api/contact — Vercel serverless function behind the contact form.
 * Validates with the same zod schema as the form, rate-limits, then emails via Resend.
 *
 * Responses: 200 { ok: true } · 400 { error: "invalid", fields } · 405 · 429 { error: "rate_limited" }
 *            503 { error: "not_configured" } · 502 { error: "send_failed" }
 */

type Req = { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> };
type Res = { status: (code: number) => Res; json: (body: unknown) => void; setHeader: (k: string, v: string) => void };

/**
 * A small in-memory throttle. It resets on cold start and is per-instance, so it is a speed bump
 * against casual abuse rather than real protection.
 */
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= RATE_LIMIT.windowMs)) hits.delete(k);
  }
  return recent.length > RATE_LIMIT.max;
}

const fail = (res: Res, status: number, error: ContactErrorCode, extra?: object) =>
  res.status(status).json({ error, ...extra });

export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const body = typeof req.body === "string" ? safeJson(req.body) : req.body;
  const parsed = contactSchema.safeParse(body ?? {});

  if (!parsed.success) {
    // A filled honeypot is a bot: pretend it worked so it learns nothing.
    const honeypot = parsed.error.issues.some((i) => i.path[0] === "website");
    if (honeypot) return res.status(200).json({ ok: true });
    return fail(res, 400, "invalid", { fields: parsed.error.flatten().fieldErrors });
  }

  const forwarded = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return fail(res, 429, "rate_limited");

  const result = await sendEnquiryEmail(parsed.data);
  if (!result.ok) return fail(res, result.reason === "not_configured" ? 503 : 502, result.reason);

  return res.status(200).json({ ok: true });
}

function safeJson(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
