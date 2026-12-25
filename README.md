# Abhijit Ghosh: website

Next.js, React, TypeScript, Tailwind CSS and Motion, with a three.js hero.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. It needs Node 20.9 or newer.

## Change the content

Everything you'll edit is in `/content`. No design work is needed.

| To change | Edit |
| --- | --- |
| Name, email, portrait, social links, YouTube channel | `site.ts` |
| Products and prices | `products.ts` |
| Learning Hub subjects | `categories.ts` |
| Free resources | `resources.ts` |
| Featured videos | `videos.ts` |
| Testimonials and milestones (real ones only) | `proof.ts` |
| Audience figures and past collaborations | `collaborate.ts` |
| Privacy, terms, refunds, disclaimer | `legal.ts` |

**YouTube:** set `social.youtube` and `youtubeChannelId` in `site.ts`. New uploads then appear within an hour.

## Switch on the services

Copy `.env.example` to `.env.local`, or add the same names in your host's settings. Restart or redeploy after a change.

**Forms and newsletter (Resend).** Set `RESEND_API_KEY`, `EMAIL_FROM` and `RESEND_AUDIENCE_ID`. Until then the forms offer visitors a ready-written email instead, so no message is lost.

**Payments (Razorpay).**
1. Add `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` (test keys first) and a long random `DOWNLOAD_SECRET`. Turn on automatic capture in the Razorpay dashboard.
2. In Razorpay, create a webhook to `https://<your address>/api/webhooks/razorpay` for the event `order.paid`, and put its secret in `RAZORPAY_WEBHOOK_SECRET`. It emails the buyer a download link, so it needs Resend too.
3. In `products.ts`, set `delivery` and `status: "live"` on a product.
4. Make a test purchase before using live keys.

A product can't be charged for until it is live, has a delivery and the keys exist.

**Analytics.** Set `NEXT_PUBLIC_GA_ID`.

## GitHub Pages

Every push to `main` rebuilds the Pages site through `.github/workflows/pages.yml`. Pages serves plain files only, so there the forms open a ready-written email, and Razorpay checkout can't run. For those, use a host that runs Next.js, as below.

## Publish, then add a domain

Import the repository on Vercel (or any host that runs Next.js). You get a temporary address straight away. When you buy a domain, connect it in the host's settings, set `NEXT_PUBLIC_SITE_URL` to it and redeploy. No code changes.

## Before launch

- Replace the placeholder products and prices.
- Read the About page and policies, and have the policies checked.
- Add a portrait and your YouTube and Instagram links.
