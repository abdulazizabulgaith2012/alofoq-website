# ALOFOQ CCTS — Corporate Website

Official website for **ALOFOQ CCTS** (Jeddah, Kingdom of Saudi Arabia — established 1990):
a bilingual (English / Arabic, RTL) corporate site built with **Astro 5 + TypeScript + Tailwind
CSS 4**, statically generated for fast, SEO-friendly delivery anywhere.

- **Source of truth for all company facts:** [`COMPANY_PROFILE_DATA.md`](./COMPANY_PROFILE_DATA.md)
- **Design system:** [`DESIGN_DIRECTION.md`](./DESIGN_DIRECTION.md)
- **Build history & open items:** [`PROJECT_PLAN.md`](./PROJECT_PLAN.md)

---

## 1. Requirements

- Node.js **22+** (tested on Node 26)
- npm 10+

## 2. Getting started

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site → dist/
npm run preview    # serve the production build locally
npm run check      # TypeScript / Astro diagnostics
```

## 3. Project layout

```
src/
  data/            ← ALL company content lives here (edit copy without touching templates)
    site.ts        ← company identity, contact details, navigation
    company.ts     ← story, mission, values, business areas, Mitel credential
    solutions.ts   ← the five solution categories and their offerings
    services.ts    ← delivery lifecycle, service catalogue, support commitments
    customers.ts   ← the 18 documented customer names
    pages/         ← per-page copy (home, about, industries, services, customers, contact)
    ui.ts          ← shared interface strings (buttons, footer, 404)
  components/      ← Header, Footer, ContactForm, Icon set, section components
  components/views/← one view per page template (locale-aware)
  layouts/         ← BaseLayout (SEO head, hreflang, JSON-LD, skip link)
  lib/locale.ts    ← EN/AR routing helpers
  styles/global.css← design tokens (Tailwind v4 @theme) + component classes
  pages/           ← EN routes at /,  AR routes under /ar
public/assets/     ← branding (logo variants, favicons, OG image), product photos, certificate
scripts/           ← asset preparation + Arabic proofreading + link audit helpers
```

## 4. Contact form (Web3Forms) — required configuration

The form validates client-side and posts to **Web3Forms**. It never shows a fake success:
until a key is configured it displays an explicit "not connected yet — call or email us" notice.

1. Create a free account at <https://web3forms.com> and add a form receiving
   `waseem@alofoqccts.com`.
2. Copy the **access key** from the confirmation email / dashboard.
3. Create a file named `.env` in the project root:

   ```
   PUBLIC_WEB3FORMS_ACCESS_KEY=your-access-key-here
   ```

4. Rebuild. Web3Forms keys are public-by-design (safe in client code); the honeypot field and
   rate limiting on their side provide spam protection.

Until step 3 is done the site remains fully functional — enquiries simply route via phone/email.

## 5. Domain & SEO swap

When the production domain is live:

1. `astro.config.mjs` → `site: 'https://your-domain.example'`
2. `src/data/site.ts` → `SITE.url`
3. `public/robots.txt` → sitemap URL
4. Rebuild. Canonical URLs, hreflang, Open Graph tags and the sitemap update automatically.

## 6. Deployment

The build output (`dist/`) is a static site — deploy to any static host:

- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** upload `dist/` (404 handling works out of the box).
- **Any nginx/Apache:** serve `dist/` with directory-index resolution; `/ar/…` mirrors EN routes.

Notes:
- Clean URLs are used (`/contact`, not `/contact/`). Static hosts resolve both; the local
  `astro preview` server enforces the no-trailing-slash form.
- `dist/sitemap-index.xml` and `dist/robots.txt` ship with the build.

## 7. Editing content

- **Contact details / navigation:** `src/data/site.ts`
- **Solution categories & offerings:** `src/data/solutions.ts`
- **Customer names:** `src/data/customers.ts` (keep names exactly as documented; adding one
  automatically updates home, industry and customers pages)
- **All bilingual copy:** each string is an `{ en, ar }` pair — edit both languages together.
- **Branding:** replace files in `public/assets/branding/` keeping the same filenames
  (`logo-english.png`, `logo-arabic.png`, `logo-symbol.png`, favicons, `og-image.png`).
  Run `python scripts/prepare-assets.py` to regenerate favicons/OG image from new logo masters.

## 8. QA helpers

```bash
node scripts/audit-arabic.mjs   # prints every Arabic string for proofreading
node scripts/audit-links.mjs    # verifies all internal links in dist/ after a build
```

## 9. Factual guardrails (do not violate)

- Every claim on the site traces to `COMPANY_PROFILE_DATA.md`; wireless/microwave references were
  removed from the site on client instruction (2026-12-26); customer names carry neutral framing;
  no invented statistics, certifications, partnerships, or product specifications.
- The official logo is used as supplied — never recoloured, redrawn, stretched, or cropped.