# Deadbolt Tech — Zero-Fixed-Cost Cloudflare Pages Deployment Guide

This project is pre-configured for **Stack 1**: **Cloudflare Pages** (free unlimited bandwidth, commercial use permitted) + **Cloudflare Pages Functions** (Workers Free Tier, 100,000 requests/day) + **Stripe Payment Links / PayID**.

## Architecture Summary
- **Static Frontend:** Vite + React 19 + Astryx 0.7.20 compiled to `dist/`
- **Security Headers & Redirects:** `public/_headers` and `public/_redirects` (copied into `dist/` automatically by Vite)
- **Serverless Intake API:** `functions/api/intake.ts` mapped automatically to `POST /api/intake` and `GET /api/intake`
- **CI/CD:** `.github/workflows/deploy-cloudflare-pages.yml`

---

## 1. Local Verification

```bash
npm install
npx tsc --noEmit
npm run build
```

To test the production build + `/api/intake` function locally with Wrangler:

```bash
npx wrangler pages dev dist
```

Then test the intake healthcheck:

```bash
curl http://localhost:8788/api/intake
```

---

## 2. First-Time Cloudflare Pages Setup

1. Create a free Cloudflare account and add your domain (`deadbolttech.com.au` / `deadbolttech.au`) to **Cloudflare DNS**.
2. In **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git** (or deploy via GitHub Actions):
   - **Project name:** `deadbolt-tech`
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Add your custom domain (`deadbolttech.com.au` and `www.deadbolttech.com.au`) under **Custom domains**; Universal SSL provisions automatically.

---

## 3. GitHub Actions Automated Deploys

Add two repository secrets in **GitHub -> Settings -> Secrets and variables -> Actions**:
- `CLOUDFLARE_API_TOKEN` (API Token with `Cloudflare Pages: Edit` permission)
- `CLOUDFLARE_ACCOUNT_ID` (found on your Cloudflare Dashboard overview sidebar)

Every push to `main` will typecheck, build `dist/`, and deploy to Cloudflare Pages.

---

## 4. Optional Environment Variables (Workers Free Tier)

In **Cloudflare Dashboard -> Pages -> deadbolt-tech -> Settings -> Environment variables**, optionally add:
- `TURNSTILE_SECRET_KEY`: Enables server-side Cloudflare Turnstile anti-spam verification in `functions/api/intake.ts`.
- `INTAKE_WEBHOOK_URL`: Sends a JSON notification to your private bench channel (Matrix/Signal bridge/Slack/Discord) when a customer books a Zero-Access Repair or hardening kit.
- `RESEND_API_KEY` + `INTAKE_TO_EMAIL`: Sends formatted intake emails via Resend's free tier (100 emails/day).

---

## 5. Zero-Monthly-Fee AU Payments

- **Stripe Payment Links:** Create one-click Payment Links in Stripe Dashboard (AU domestic cards `1.65% + A$0.30`, Apple Pay, Google Pay, `A$0/mo` fixed fee) and wire their URLs into `src/data/catalog.ts`.
- **PayID Bank Transfer:** Display your business PayID (`pay@deadbolttech.com.au`) on the Quote/Order summary for zero-fee bank transfers on high-ticket laptops, routers, and B2B orders.
