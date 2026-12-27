# PROJECT PLAN — ALOFOQ CCTS Corporate Website

Status: **EXECUTED** — all phases complete as of 2026-12-20. This file records the plan that was
approved during planning and the outcome of each phase, so future maintainers can see what was
decided and why.

## Approved decisions (client-confirmed)

| Decision | Outcome |
|---|---|
| Language | Bilingual EN + AR (RTL), manual i18n routing (`/` + `/ar`) |
| Stack | Astro 5 + TypeScript + Tailwind CSS 4, static output |
| Contact form | Hosted service: Web3Forms (client creates key; never faked success) |
| Logo | Official transparent PNGs from `Downloads\ALOFOQ logo` (4 variants) |
| Contacts | Waseem only: waseem@alofoqccts.com / +966 50 926 2394 / +966 12 683 6126 |
| Credential | Mitel Golden Partnership letter scan published (About page + hero badge) |
| Domain | Canonical origin: `https://alofoq-website1.vercel.app` (test deployment). Custom domain `alofoqccts.com` planned for later — swap `astro.config.mjs` + `src/data/site.ts` + `public/robots.txt` when purchased |

## Phase outcomes

1. **Inspection** — workspace was empty (greenfield). Profile PDF fully read (10 pages); two PDF
   variants found to differ only in contact page (flagged, resolved). Logo files located and
   verified as genuine transparent PNGs (≤427 px wide — resolution caveat recorded).
2. **Research & brand** — palette sampled from logo pixels; design direction documented in
   `DESIGN_DIRECTION.md`; skill orchestration: `design-taste-frontend` as lead design skill;
   clone-oriented `replica-*` skills deliberately not used (original corporate site).
3. **UX & architecture** — 12 route templates (24 locale pages incl. 404s), centralised data layer
   (`src/data/*`), view/component split, manual i18n with hreflang alternates.
4. **Design implementation** — token system (Tailwind v4 `@theme`), header/footer/hero/cards/forms,
   bilingual component set using logical properties.
5. **Content integration** — all copy authored EN+AR from `COMPANY_PROFILE_DATA.md`; Arabic
   machine-proofed line-by-line via `scripts/audit-arabic.mjs` output review.
6. **Functionality** — contact form with client validation + Web3Forms POST + honest
   "not configured" state; mobile menu; dropdown nav; language switcher; tel/mailto links.
7. **Testing** — `astro build` clean (28 pages), `astro check` 0 errors, internal-link audit clean
   (28 pages, 0 broken), browser pass: EN hero/footer/mid sections, AR RTL render, contact-form
   validation behaviour verified live.
8. **Delivery** — README with build/deploy/form configuration; open items listed below.

## Open items requiring client input

1. **Web3Forms access key** — create free account at web3forms.com, paste key into `.env`
   as `PUBLIC_WEB3FORMS_ACCESS_KEY` (see README §Contact form).
2. **Production domain** — replace placeholder in `astro.config.mjs` (`site`) and `src/data/site.ts`
   (`SITE.url`), then rebuild (canonical/OG/sitemap update automatically).
3. **Native-speaker review of Arabic copy** — recommended before launch.
4. **Higher-resolution logo masters** — optional upgrade; current files are sufficient for screen.
5. **Mitel letter publication consent** — assumed granted (client approved publishing the scan);
   withdraw from `src/data/company.ts` `CREDENTIAL.image` if ever revoked.

## Known constraints (by design)

- Microwave products (Mini Link E, Mini Link Traffic Node, Marconi Long Haul) are presented as
  historical references with an explicit notice — availability unverified.
- Customer list is text-only with neutral framing; no third-party logos.
- No invented metrics, certifications, or project claims anywhere on the site.