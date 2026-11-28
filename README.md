# Levion Studio website

Marketing site for [Levion Studio](https://levionstudio.com) — React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui and Framer Motion. Deployed on Vercel.

## Develop

```sh
npm install
npm run dev      # http://localhost:8080
npm run lint
npm run build
```

## Structure

| Path | What it holds |
| --- | --- |
| `src/data/site.ts` | All copy: services, stats, testimonials, FAQ, contact details |
| `src/pages/` | Routes: `/`, `/about`, `/contact`, 404 |
| `src/components/home/` | Homepage sections |
| `src/components/ui/` | shadcn/ui primitives (button, card, accordion, form, select, sheet…) |
| `src/components/motion.tsx` | Framer Motion helpers: `Reveal`, `Stagger`, `StaggerItem` |
| `api/contact.ts` | Vercel function that emails contact-form enquiries via Resend |

## Contact form email (Resend)

The form posts to `api/contact.ts` (a Vercel function). It validates with the same schema as the
form (`src/lib/contact-schema.ts`), blocks bots with a hidden honeypot field, rate-limits to 5
messages per 10 minutes per IP, then sends two branded emails through Resend
(`api/_lib/email.ts`):

1. **Enquiry** to `CONTACT_TO_EMAIL` (default `contact@levionstudio.com`), with the visitor as
   reply-to, so hitting Reply answers them.
2. **Acknowledgement** to the visitor. Best effort: if it bounces, the enquiry still counts as sent.

Setup:

1. Create an API key at resend.com/api-keys.
2. Add `levionstudio.com` at resend.com/domains and copy its DNS records to your DNS provider.
   Run `./check-dns.sh` until all records show ✓, then click **Verify DNS Records** in Resend.
3. In Vercel → Settings → Environment Variables, set the variables below (see `.env.example`), and
   redeploy.

To test locally, put the variables in `.env.local` and run `npx vercel dev` (plain `npm run dev`
doesn't run the `/api` function).

## Environment variables (Vercel)

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Required. Without it the form says email isn't connected and points visitors to the inbox. |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries. Default `contact@levionstudio.com`. |
| `CONTACT_FROM_EMAIL` | Sender on the verified domain, e.g. `Levion Studio <hello@levionstudio.com>`. |
| `SITE_URL` | Public site URL used in email links and the email logo. Default `https://levionstudio.com`. |
