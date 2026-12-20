# Ironvale Creative — agency website & sales kit

A full-service marketing agency site (Next.js 16, App Router, TypeScript) plus the sales kit you use to sell it.

> **"Ironvale Creative" is a placeholder name.** Change it, the prices and the contact details in `lib/site.ts`.

## Before you launch

- [ ] Set `brand.name`, `brand.short`, `brand.email`, `brand.city`, `brand.url` in `lib/site.ts` (the email is `hello@example.com` until you change it)
- [ ] Review the package prices in `plans` (they're suggested starting points)
- [ ] Get Black Rose Development's OK before showing their redesign as a case study — it's labeled as concept work
- [ ] Optional: set `LEAD_WEBHOOK_URL` (see `.env.example`) so audit requests go to your CRM, Zapier or Formspree instead of opening an email

## Run it

```bash
npm install
npm run dev
```

Deploy by importing the repo on vercel.com/new — no settings needed.

## Where things live

| Path | What |
| --- | --- |
| `lib/site.ts` | Brand, services, case study, process, pricing, FAQ — all the copy |
| `app/globals.css` | Design tokens (`:root`) and styles |
| `components/` | One file per section. `Services`, `Audit`, `Nav` are the interactive ones |
| `app/api/lead/route.ts` | Receives audit requests and forwards them to `LEAD_WEBHOOK_URL` |
| `public/work/` | Case study screenshots |
| `sales-kit/` | Pitch deck, proposal template and outreach scripts |
