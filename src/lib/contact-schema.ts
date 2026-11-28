import { z } from "zod";

/**
 * The contact form's single source of truth. The form validates with it in the browser and
 * `api/contact.ts` validates with it again on the server, so the two can never drift apart.
 * Import it with a relative path from `api/` (the `@/` alias only exists in the Vite build).
 */

export const services = [
  "Website",
  "Mobile app",
  "Web application or platform",
  "Industrial software",
  "Shopify store",
  "Marketing & advertising",
  "Something else",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name so we know who to reply to.").max(100),
  email: z.string().trim().email("Enter a complete email address, like name@company.com.").max(255),
  phone: z
    .string()
    .trim()
    .max(20)
    .refine((v) => v.replace(/\D/g, "").length >= 7, "Enter a phone number with at least 7 digits."),
  company: z.string().trim().max(100).optional().default(""),
  service: z.enum(services, { errorMap: () => ({ message: "Choose what you need help with." }) }),
  message: z
    .string()
    .trim()
    .min(15, "Add a little more detail, even a couple of sentences helps.")
    .max(2000, "Keep it under 2,000 characters."),
  /** Honeypot: hidden from people, so a filled value means a bot. */
  website: z.string().max(0).optional().default(""),
});

export type ContactValues = z.infer<typeof contactSchema>;
export type ContactInput = z.input<typeof contactSchema>;

/** Codes the API returns, mapped to what the visitor sees. */
export const contactErrors = {
  invalid: "Check the highlighted fields and try again.",
  rate_limited: "That's a few messages in a short time. Give it a few minutes, or email us directly.",
  not_configured: "Our contact form isn't connected right now. Please email us directly.",
  send_failed: "Your message wasn't sent. Please try again, or email us directly.",
} as const;

export type ContactErrorCode = keyof typeof contactErrors;
