# Safqa — a marketplace for buying and selling a business in Egypt

Safqa (صفقة) is an Arabic-first marketplace where an Egyptian owner sells the business itself — a cafe,
a pharmacy, a shop, a small company — to a buyer anywhere. A listing is not a product page: the seller
declares the numbers and uploads the paperwork, the Safqa team reviews it, and only then does the
business appear in the market with a valuation badge. Buyers send a documented purchase request; there
is no online payment by design.

**Live:** https://safqa-woad.vercel.app

## Stack
- **Next.js 15** (App Router, server actions), TypeScript, Tailwind, Arabic RTL UI.
- **Supabase** — Postgres, Auth, Storage; row-level security on every table.
- **Vercel** for hosting and analytics. Fonts: IBM Plex Sans Arabic, Geist Mono.

## Features by role

**Seller (Egypt only, governorate required)**
- Create a business with sector, governorate, asking price, annual revenue, annual profit, employees,
  year founded, legal form, sale type (whole or partial) and a description.
- Upload the document set (commercial register, tax card, financial records, an extra document) and
  photos, then submit for review.
- See the listing status, the rejection reason when one is given, and the admin's valuation.

**Admin**
- Review queue with each document, approve (which publishes) or reject with a written reason.
- Valuation badge — غالي / سعر عادل / لقطة — computed from annual profit, with a one-line note.
- Purchase requests, with status changes the buyer can see.

**Buyer (any country)**
- Browse with filters (sector, governorate, price range, whole or partial sale) and pagination; the
  filter state lives in the URL so a search can be shared.
- Listing page with the declared figures, the valuation, and verified-vs-declared document status.
  Buyers never see the documents themselves, only that Safqa checked them.
- Save favourites, send a purchase request (message, optional budget, phone), and follow its status.

**Any visitor** — home, browse, listing, register, login, 404. No payment flow exists anywhere in the app.

## Run it locally
```bash
npm install
cp .env.example .env.local      # then fill the Supabase values
npm run dev                     # http://localhost:3000
```
Environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
`SUPABASE_SERVICE_ROLE_KEY` (server only). Never expose the service role key to the browser.

```bash
npm run build     # production build
npm run lint
node scripts/e2e.mjs   # end-to-end check against a running instance
```

## Notes
- Every table has RLS; a seller sees only their own businesses, an admin sees everything.
- Email sending is wrapped so a mail provider failure never blocks the database change.
- `docs/` holds the delivery material: `LOG.md` (per-phase verified results), `DECISIONS.md`,
  `DELIVERY.md`, the brand manual, the deck and the screenshots.
