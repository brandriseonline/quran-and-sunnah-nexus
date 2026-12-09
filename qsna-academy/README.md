# Quran & Sunnah Nexus Academy — Stage 1 review build

Public-facing Next.js website for client review. This is **Stage 1 only**: no LMS, backend, database, authentication, user dashboards, saved bookings, payments or messaging service is included.

## Scope

Implemented public routes:

- `/`, `/about`, `/courses`, `/courses/[slug]`
- `/explore-islam`, `/learning-paths`, `/learning-paths/[slug]`
- `/global-classes`, `/global-classes/[slug]`
- `/teachers`, `/teachers/[slug]`
- `/pricing`, `/free-trial`, `/how-it-works`, `/testimonials`
- `/blog`, `/blog/[slug]`, `/student-resources`, `/faq`, `/contact`
- `/privacy-policy`, `/terms`
- `/sitemap.xml`, `/robots.txt`, plus custom `not-found` and `error` pages

All content is either confirmed from the supplied specification or clearly marked as demo/provisional. Demo forms validate inputs and show an honest confirmation; they do not send, save or book anything.

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Configuration

- WhatsApp: `src/data/site-config.ts` — currently `+92 323 2740545` → `https://wa.me/923232740545`. Verify before launch.
- Base URL for `sitemap.xml`: set `NEXT_PUBLIC_SITE_URL` to the deployed URL. It falls back to `http://localhost:3000`.
- `robots.txt` disallows all crawlers for this review build. Change it only after client approval.
- Social URLs and email are placeholders until supplied by the client.

## Structure

- `src/app`: App Router pages and route metadata
- `src/components`: layout, content cards, forms and UI primitives
- `src/data`: typed local demo data and central site config
- `src/lib`: data access, WhatsApp and metadata helpers
- `docs`: specification, reference audit, content inventory and progress log

## Deployment

Deploy to Vercel on a Hobby plan using the default preview subdomain. Do not connect a production domain or allow indexing until the client approves the review and supplies final content, legal text and contact details.

## Before public launch

- Replace demo courses, paths, profiles, testimonials and articles with approved content.
- Confirm the WhatsApp number, email and social URLs.
- Decide whether to publish pricing.
- Obtain legal review of `privacy-policy` and `terms`.
- Remove demo notices and noindex review metadata only after approval.
- Complete accessibility and responsive QA.
