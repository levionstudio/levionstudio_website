import { Resend } from "resend";
import type { ContactValues } from "../../src/lib/contact-schema.js";

/**
 * Contact-form email via Resend: a notification to the Levion Studio inbox and an
 * acknowledgement back to the visitor. Server-only (lives under api/_lib, which Vercel
 * does not expose as a route).
 *
 * Env:
 *   RESEND_API_KEY      required, or nothing is sent and the form says email isn't connected
 *   CONTACT_TO_EMAIL    inbox that receives enquiries, defaults to contact@levionstudio.com
 *   CONTACT_FROM_EMAIL  sender on a Resend-verified domain, e.g. "Levion Studio <hello@levionstudio.com>"
 *   SITE_URL            public site URL for links and the email logo, defaults to https://levionstudio.com
 */

const studio = {
  name: "Levion Studio",
  tagline: "Design, development & growth marketing",
  email: "contact@levionstudio.com",
  phone: "+91 83100 29635",
  phoneHref: "tel:+918310029635",
};

const SITE_URL = (process.env["SITE_URL"] ?? "https://levionstudio.com").replace(/\/$/, "");
const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");
const LOGO_URL = `${SITE_URL}/email-logo.png`;

/* Created lazily so a missing key is a handled result at send time, not a crash at import. */
function getResend() {
  const key = process.env["RESEND_API_KEY"];
  return key ? new Resend(key) : null;
}

/* ——— Brand ——————————————————————————————————————————————————————
   The site's palette in the subset of HTML mail clients agree on: tables, inline styles,
   system fonts (web fonts don't load reliably in email). */

const C = {
  ink: "#121212",
  gold: "#FEC107",
  goldDeep: "#E0A800",
  paper: "#F4F4F1",
  line: "#E4E3DE",
  body: "#3D3D3A",
  muted: "#6B6B66",
  white: "#FFFFFF",
} as const;

const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Helvetica,Arial,sans-serif";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const eyebrow = (text: string, color: string = C.goldDeep) =>
  `<p style="margin:0;font-family:${SANS};font-size:11px;line-height:1.4;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${color}">${escapeHtml(text)}</p>`;

const heading = (text: string) =>
  `<h1 style="margin:8px 0 0;font-family:${SANS};font-size:24px;line-height:1.25;font-weight:800;color:${C.ink}">${escapeHtml(text)}</h1>`;

const paragraph = (html: string) =>
  `<p style="margin:0 0 14px;font-family:${SANS};font-size:15px;line-height:1.7;color:${C.body}">${html}</p>`;

const button = (href: string, label: string) =>
  `<a href="${escapeHtml(href)}" style="display:inline-block;background:${C.ink};color:${C.white};text-decoration:none;padding:13px 26px;border-radius:999px;font-family:${SANS};font-size:14px;font-weight:700">${escapeHtml(label)}</a>`;

const link = (href: string, text: string) =>
  `<a href="${escapeHtml(href)}" style="color:${C.ink};text-decoration:underline">${escapeHtml(text)}</a>`;

/** Values are pre-escaped HTML. */
const detailTable = (rows: [string, string][]) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border-top:1px solid ${C.line}">
  ${rows
    .map(
      ([label, value]) => `<tr>
    <td style="padding:12px 12px 12px 0;border-bottom:1px solid ${C.line};font-family:${SANS};font-size:12px;font-weight:600;color:${C.muted};width:140px;vertical-align:top">${escapeHtml(label)}</td>
    <td style="padding:12px 0;border-bottom:1px solid ${C.line};font-family:${SANS};font-size:15px;line-height:1.5;color:${C.ink}">${value}</td>
  </tr>`,
    )
    .join("")}
</table>`;

const quoteBlock = (label: string, text: string) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse">
  <tr>
    <td style="border-left:3px solid ${C.gold};background:${C.paper};padding:16px 18px;border-radius:0 8px 8px 0">
      ${eyebrow(label, C.muted)}
      <p style="margin:8px 0 0;font-family:${SANS};font-size:15px;line-height:1.7;color:${C.ink};white-space:pre-wrap">${escapeHtml(text)}</p>
    </td>
  </tr>
</table>`;

const header = () => `
<tr>
  <td style="padding:0;background:${C.gold};height:4px;line-height:4px;font-size:0">&nbsp;</td>
</tr>
<tr>
  <td style="padding:24px 28px 20px;border-bottom:1px solid ${C.line}">
    <a href="${SITE_URL}" style="text-decoration:none">
      <img src="${LOGO_URL}" width="140" alt="${studio.name}" style="display:block;width:140px;height:auto;border:0;outline:none;font-family:${SANS};font-size:20px;font-weight:800;color:${C.ink}">
    </a>
  </td>
</tr>`;

const footer = () => `
<tr>
  <td style="padding:22px 28px 24px;background:${C.paper};border-top:1px solid ${C.line}">
    ${eyebrow(studio.name, C.ink)}
    <p style="margin:6px 0 0;font-family:${SANS};font-size:13px;line-height:1.6;color:${C.muted}">${escapeHtml(studio.tagline)}</p>
    <p style="margin:10px 0 0;font-family:${SANS};font-size:13px;line-height:1.7;color:${C.body}">
      <a href="mailto:${studio.email}" style="color:${C.body};text-decoration:none">${studio.email}</a>
      &nbsp;·&nbsp;
      <a href="${studio.phoneHref}" style="color:${C.body};text-decoration:none">${studio.phone}</a>
      &nbsp;·&nbsp;
      <a href="${SITE_URL}" style="color:${C.body};text-decoration:none">${SITE_HOST}</a>
    </p>
  </td>
</tr>`;

function layout({ preheader, content, note }: { preheader: string; content: string; note: string }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<title>${studio.name}</title>
</head>
<body style="margin:0;padding:0;background:${C.paper};-webkit-font-smoothing:antialiased">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;height:0;width:0">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.paper}">
  <tr>
    <td align="center" style="padding:32px 16px">
      <table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;background:${C.white};border:1px solid ${C.line};border-radius:14px;overflow:hidden">
        ${header()}
        ${content}
        ${footer()}
      </table>
      <p style="margin:16px 0 0;font-family:${SANS};font-size:11px;color:${C.muted}">${escapeHtml(note)}</p>
    </td>
  </tr>
</table>
</body>
</html>`;
}

const firstNameOf = (name: string) => name.split(/\s+/)[0] || name;

/* ——— 1. The enquiry, as it reaches the Levion Studio inbox ————————— */

function enquiryRows(v: ContactValues): [string, string][] {
  return [
    ["Name", escapeHtml(v.name)],
    ["Company", v.company ? escapeHtml(v.company) : "—"],
    ["Email", link(`mailto:${v.email}`, v.email)],
    ["Phone", link(`tel:${v.phone.replace(/[^\d+]/g, "")}`, v.phone)],
    ["Needs help with", escapeHtml(v.service)],
  ];
}

function buildNotificationHtml(v: ContactValues) {
  const content = `
<tr>
  <td style="padding:28px 28px 0">
    ${eyebrow("New website enquiry")}
    ${heading(`${v.service} — ${v.company || v.name}`)}
  </td>
</tr>
<tr>
  <td style="padding:18px 28px 0">
    ${detailTable(enquiryRows(v))}
  </td>
</tr>
<tr>
  <td style="padding:22px 28px 0">
    ${quoteBlock("Project details", v.message)}
  </td>
</tr>
<tr>
  <td style="padding:24px 28px 28px">
    ${button(`mailto:${v.email}`, `Reply to ${firstNameOf(v.name)}`)}
  </td>
</tr>`;

  return layout({
    preheader: `${v.name}${v.company ? `, ${v.company}` : ""} — ${v.service}`,
    content,
    note: `Sent from the contact form at ${SITE_HOST}`,
  });
}

function buildNotificationText(v: ContactValues) {
  return [
    `${studio.name} — New website enquiry`,
    "",
    `Name:             ${v.name}`,
    `Company:          ${v.company || "—"}`,
    `Email:            ${v.email}`,
    `Phone:            ${v.phone}`,
    `Needs help with:  ${v.service}`,
    "",
    "Project details",
    v.message,
  ].join("\n");
}

/* ——— 2. The acknowledgement, back to the person who wrote in ———— */

function buildAcknowledgementHtml(v: ContactValues) {
  const content = `
<tr>
  <td style="padding:28px 28px 0">
    ${eyebrow("Enquiry received")}
    ${heading("Thank you, we have your enquiry.")}
  </td>
</tr>
<tr>
  <td style="padding:20px 28px 0">
    ${paragraph(`Hello ${escapeHtml(firstNameOf(v.name))},`)}
    ${paragraph(
      `Thank you for reaching out to ${studio.name}. We've received your message about <strong style="color:${C.ink}">${escapeHtml(v.service.toLowerCase())}</strong> and will get back to you shortly to book a free consultation.`,
    )}
    ${paragraph(`If you'd like to speak sooner, call us at ${link(studio.phoneHref, studio.phone)}.`)}
  </td>
</tr>
<tr>
  <td style="padding:8px 28px 0">
    ${quoteBlock("What you sent us", v.message)}
  </td>
</tr>
<tr>
  <td style="padding:24px 28px 4px">
    ${button(SITE_URL, `Visit ${SITE_HOST}`)}
  </td>
</tr>
<tr>
  <td style="padding:18px 28px 28px">
    <p style="margin:0;font-family:${SANS};font-size:14px;line-height:1.7;color:${C.body}">
      Warm regards,<br>
      <span style="color:${C.ink};font-weight:700">The ${studio.name} team</span>
    </p>
  </td>
</tr>`;

  return layout({
    preheader: "We've received your enquiry and will be in touch shortly.",
    content,
    note: `You received this because you sent an enquiry through ${SITE_HOST}`,
  });
}

function buildAcknowledgementText(v: ContactValues) {
  return [
    `${studio.name} — Enquiry received`,
    "",
    `Hello ${firstNameOf(v.name)},`,
    "",
    `Thank you for reaching out to ${studio.name}. We've received your message about`,
    `${v.service.toLowerCase()} and will get back to you shortly to book a free consultation.`,
    "",
    `If you'd like to speak sooner, call us at ${studio.phone}.`,
    "",
    "What you sent us",
    v.message,
    "",
    "Warm regards,",
    `The ${studio.name} team`,
    "",
    "—",
    `${studio.email} · ${studio.phone} · ${SITE_HOST}`,
  ].join("\n");
}

export type SendResult = { ok: true; id?: string } | { ok: false; reason: "not_configured" | "send_failed" };

/**
 * Sends the enquiry to the Levion Studio inbox with the visitor as reply-to, so replying in the
 * mail client answers them directly. The visitor then gets an acknowledgement, best effort:
 * a bounced auto-reply must never turn a delivered enquiry into a failure.
 */
export async function sendEnquiryEmail(v: ContactValues): Promise<SendResult> {
  const resend = getResend();
  if (!resend) return { ok: false, reason: "not_configured" };

  const from = process.env["CONTACT_FROM_EMAIL"] ?? `${studio.name} <onboarding@resend.dev>`;
  const to = process.env["CONTACT_TO_EMAIL"] ?? studio.email;

  const { data, error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: v.email,
    subject: `Enquiry — ${v.service} — ${v.company || v.name}`,
    html: buildNotificationHtml(v),
    text: buildNotificationText(v),
  });
  if (error) {
    console.error("[contact] Resend rejected the enquiry email:", error);
    return { ok: false, reason: "send_failed" };
  }

  try {
    const ack = await resend.emails.send({
      from,
      to: [v.email],
      replyTo: to,
      subject: `We have your enquiry — ${studio.name}`,
      html: buildAcknowledgementHtml(v),
      text: buildAcknowledgementText(v),
    });
    if (ack.error) console.error("[contact] Acknowledgement not delivered:", ack.error);
  } catch (err) {
    console.error("[contact] Acknowledgement threw:", err);
  }

  return { ok: true, id: data?.id };
}
