# ALOFOQ CCTS Website — Handoff Document

> **Living document.** Every site change update the *Changelog* (and *Design System* if tokens/layout shifted).
> Last updated: **2026-12-26** · Maintained by: Hermes PM agent + client team

---

## 1. Project overview

Official corporate website for **ALOFOQ CCTS** (telecommunications & communications solutions, Jeddah, KSA — est. 1990). Bilingual **English + Arabic** (RTL), fully static output.

| Aspect | Value |
|---|---|
| Framework | Astro 5 (static site output) |
| Styling | Tailwind CSS **v4** (CSS-first config in `src/styles/global.css`) |
| UI libs | None — hand-rolled components, inline SVG icon set |
| i18n | Manual routing: EN at `/…`, AR under `/ar/…`; `trailingSlash: 'never'` |
| Commands | `npm run dev` (port 4321) · `npm run build` (→ `dist/`) · `npm run preview` |

## 2. Repo map

```
src/
  components/        Header, Footer, Icon, SectionHeading, PageHero, CTABand,
                     ProductCarousel, CustomerGrid, LifecycleStrip, ValueGrid …
  components/views/  HomeView, AboutView, CustomersView, ServicesView,
                     SolutionsIndexView, SolutionCategoryView, EnterpriseView,
                     HospitalityView, ContactView
  data/              solutions.ts · customers.ts · services.ts · site.ts · company.ts
                     pages/{home,about,misc,contact,industries}.ts
  layouts/           BaseLayout.astro (head meta, hreflang, JSON-LD, scroll-wash script)
  lib/locale.ts      L<T> = {en, ar}, pick(), getLocaleInfo(), localize()
  styles/global.css  ALL design tokens + component classes + page wash
public/assets/       images/{products,clients,branding}, certifications
```

## 3. Design system (global.css)

- **Fonts**
  - Body: `--font-sans` = Calibri → Inter Variable → IBM Plex Sans Arabic
  - Display (headings): `--font-display` = Inter Variable first (carries weight 800; Calibri caps at 700)
  - Section headings: `font-display font-extrabold`
- **Type scale**: every `--text-*` token overridden **+20%** vs Tailwind defaults (e.g. `--text-base: 1.2rem`, `--text-5xl: 3.6rem`). Line-heights stay ratio-based and scale with size.
- **Palette**: ink `#14213D` · body `#3D4C66` · muted `#66738C` · primary `#0072CE` · primary-soft `#E9F2FC` · accent `#00A0E8` · navy `#0A1E46` · surface `#F5F8FC` · line `#E2E9F2`
- **Shadows**: `--shadow-card` (two-layer, used by `.card`), `--shadow-lift` (hover/floats), `--shadow-glow` / `--shadow-glow-lg` (royal-blue glow on primary buttons & CTA tiles)
- **Royal bands** (2026-12-26): `.band-page` / `.band-cta` layer radial azure/royal glows over a navy→royal linear gradient; always paired with `bg-navy` so the wash-transparency rule skips them. `.band-dots` adds a masked dot-matrix texture. Used by PageHero, home lifecycle section, and CTABand.
- **Component classes**: `.card` (rounded, border, bg, shadow) · `.card-aura` (light-blue hover glow: ring + two soft shadows + tinted border) · `.shell` (container) · `.btn-*` variants · `.pill` (kicker badge) · `.kicker`, `.section`, `.field-*`
- **Page background wash**: body is white; `body::before` = fixed light-blue gradient (`#fff 0% → #fff 9% → #e2f2fd 50% → #b2e2f8 100%`) fading in after 60px scroll (`html.scrolled`); `body::after` = deeper-blue layer whose opacity (`--wash-deep`) ramps 0 → 0.85 with scroll depth. All `main > section` backgrounds are transparent so the wash shows through; `section.bg-navy` (CTA) and footer keep solid fills. Touch devices: wash uses document-scroll attachment.
- **Header**: sticky, translucent (`bg-white/92` + blur), bar `h-20` / `lg:h-24`. Logo sizing differs per language: EN `h-[3.375rem]` / `lg:h-[4.125rem]`; AR `h-[4.5rem]` / `lg:h-[5.5rem]` (Arabic artwork carries more canvas, needs more height).
- Motion: global `prefers-reduced-motion` kill-switch in base layer; motion language = tokens `--dur-micro/standard/reveal/hero` + `--ease-out/standard/soft`; scroll reveals via `src/scripts/motion.ts` (`data-reveal` → `.is-revealed`, once, unobserved); hero entrance via `.hero-in` keyframe; all hidden states gated behind `html.js` + `no-preference` so content is never hidden without JS.

## 4. Key components

- **`ProductCarousel.astro`** — arrow/dot/keyboard gallery. Props: `info`, `slides[{src, width, height, alt: L}]`, optional `label: L`. Pure CSS transitions + ~30 lines of vanilla JS; lazy-loads off-slide images; RTL-aware; reduced-motion safe. Used by: home hero (Mitel 6900 series, 7 slides) and hospitality card (TeleMatrix 3500 family + Mitel 6970, 4 slides).
- **`CustomerGrid.astro`** — static logo-tile grid (shared by Home / Hospitality / Customers).
- **`Icon.astro`** — inline stroke-SVG icon set (no icon font). Add new glyphs here.
- **`SectionHeading.astro`** — display-face extrabold headings + optional subtitle.

## 5. Data patterns

- All copy is bilingual: `type L<T> = { en, ar }` rendered via `pick(value, info.locale)`. **Never hard-code a single language in a view.**
- `data/solutions.ts` — solution categories w/ items + optional `hospitality` & `note` fields.
- `data/customers.ts` — 20 customers (19 documented + Andorra Village); logo/scale only.
- Product imagery rules: white/background-free hero shots, ≤1000px, JPEG q85, stored under `public/assets/images/products/`.

## 6. Changelog (client-requested changes, newest first)

| Date | Change |
|---|---|
| 2026-12-27 | **Canonical domain → live Vercel URL** (client decision: `alofoqccts.com` to be purchased later; Vercel stays as the test deployment meanwhile): `SITE.url` (site.ts), `site` (astro.config.mjs), robots.txt Sitemap line all switched from the parked placeholder `www.alofoqccts.com` (apex 404s on GoDaddy parking) to `https://alofoq-website1.vercel.app`. Feeds canonicals, hreflang, OG/twitter images, JSON-LD, sitemap. TODO comments in both config files document the exact switch-back procedure for domain day. Verified: dist sitemap/canonicals/OG all on new URL, zero old-domain refs in build. |
| 2026-12-27 | **Footer Industries links** (last code-level review item): quick-links filter now keeps dropdown-only groups (`item.href \|\| item.children`); Industries renders as a small uppercase group label + indented child links (`ps-3`, RTL-safe), data-driven from `site.ts` — EN + AR automatic. Solutions children intentionally NOT duplicated (already in "Our Solutions" column). Verified: both locale footers link `/industries/hospitality` + `/industries/enterprise`, build 28 pages. Client-approved before push. |
| 2026-12-27 | **Review LOW-batch (3 of 5)**: ① `TiGER TMS` → `TigerTMS` brand casing in `pages/industries.ts` (innLine + iCharge, EN+AR); ② carousel dot tap targets 20px → **40px** (`after:-inset-[14px]`, visible dot unchanged at 12px — WCAG 2.5.8); ③ hospitality tint-panel link switched to `text-primary-dark` (#0059A6, ~5.7:1, rest of AA). Remaining deferred: footer Industries links, domain decision. |
| 2026-12-27 | **Design-review fixes (top 5)** via opencode `reviewer` (findings) + `engineer` (implementation), PM-verified: ① AR about heading `envers`→`تجاه` (about.ts:15); ② carousel RTL-mirrored — `start-3`/`end-3`, chevrons `rtl:-scale-x-100`, direction-aware arrow keys (ProductCarousel.astro); ③ header phone from `md`, CTA from `sm` (Header.astro); ④ font stack unified — Calibri removed, Inter Variable leads `--font-sans` (global.css); ⑤ contact form — "not configured" warning moved above submit button + validation a11y (`aria-invalid`/`aria-describedby`/focus-first-error, cf-err-* ids). Verified live: build 28 pages, all DOM/computed checks pass. Full report: scratch `design-review/review-report.md`. Remaining known LOWs (footer Industries links, tint-link contrast, dot tap targets, page 5 domain TODO) deliberately deferred. |
| 2026-12-27 | **Hover aura +20%** (client request): `.card-aura:hover` glow intensified — ring 0.20→0.24, azure glow `0 12px 32px -8px`@0.45 → `0 14px 38px -8px`@0.54, deep glow `0 28px 64px -20px`@0.38 → `0 32px 72px -20px`@0.46, border tint 0.45→0.54. Verified via computed `:hover` style in browser. |
| 2026-12-27 | **3D card depth pass**: `--shadow-card` / `--shadow-lift` rebuilt as 4-layer stacks (contact 1–2px → near 4–8px → mid 12–24px → far 32–56px/64px). Mid/far layers switched to a near-black navy tint (`rgb(6 18 44)` / `rgb(4 12 32)`) — the old brand-navy tint was invisible on the navy lifecycle band. `.card-aura` hover glow scaled up to match. Applies site-wide via `.card` + direct token users (customer tiles, product-carousel wrapper, CTA panels, hero floats, nav dropdowns). Verified: computed 4-layer shadow live; light sections read clearly elevated, navy band shows tasteful depth with no mud/halo. |
| 2026-12-26 | **Fluid-smoke background REMOVED** (client directive, pasted the AIDesigner snippet): deleted `src/scripts/smoke-bg.ts`, its `BaseLayout` import, and the `html.smoke-on` wash-fade rules. The original static light-blue page wash (`body::before/::after`) is restored as the page background. Vanta waves hero untouched; typography passes (shadow utilities, muted #4E5B76, contrast fixes) all still apply on the static wash. To restore the smoke later: `git show 087d248:src/scripts/smoke-bg.ts` + re-add import/`smoke-on` rules. Verified: 0 smoke canvases, wash gradient computed live, Vanta canvas healthy. |
| 2026-12-26 | **Divider removal + small-text darkening** (client feedback w/ screenshots): removed all section-separator hairlines — trust band `border-y border-line` and every `section border-t border-line bg-surface/60` across HomeView (3), AboutView (2), HospitalityView, ServicesView, SolutionCategoryView (3) — sections now flow seamlessly over the smoke field (the `main > section { background: transparent }` rule already neutralized their bg fills; only the borders drew lines). Kept: card-internal dividers (hospitality card footer strip), header/footer chrome borders. Small text: `--color-muted` #5B6880 → **#4E5B76** (~6.8:1 on white, ~4.7:1 even on mid smoke veins — AA holds everywhere secondary copy sits). Verified visually: trust strip and solutions section border-free, subtitle readable. |
| 2026-12-26 | **Typography shadow pass**: two shared utilities in `global.css` — `.text-shadow-soft` (ink headings directly on the smoke field) and `.text-shadow-deep` (white headings on navy grounds) — applied to every display heading: `SectionHeading` (auto-switches on its `light` prop), `PageHero` h1, `CTABand` h2, AboutView mission h2, 404 h1 (EN+AR). Hero keeps its dedicated `hero-title/accent/sub` shadows (tuned for the animated Vanta field). Small body text deliberately unshadowed (muddies at low sizes). Visual review on light/mid/CTA/inner-hero: "crisp and slightly lifted", "pops, not muddy", "nothing broken". |
| 2026-12-26 | **Typography contrast pass** (post-smoke-background audit): ran a full WCAG matrix of every text token × every real background (smoke field, white cards, navy bands, Vanta facets, footer depths). Fixes: `--color-muted` #66738C → **#5B6880** (was 4.2–4.8:1 over smoke veins, now 5.0–5.6:1 over white/veil and AA-safe where it matters); form `placeholder:text-muted/70` → `text-muted` (~2.9:1 → 5.6:1); PageHero breadcrumb separators `text-slate-600` (2.1:1 on navy) → `white/30`. Verified untouched-and-safe: white/slate-200/300/400 on all dark grounds (6.4–18:1), ink/body on light (7.7–16:1), accent-on-dark only (5.6:1), muted never actually used on navy. Visual re-review of smoke/breadcrumb/contact: all readable, darkening looks natural. |
| 2026-12-26 | **Fluid-smoke page background** (client-directed, in-house): the static light-blue page wash (`body::before/::after`) is replaced by a self-contained WebGL fluid-smoke canvas (`src/scripts/smoke-bg.ts`) behind all light sections — domain-warped fBM simplex noise, brand palette (white → ice → soft blue, rare deep peaks), scroll-depth tinting (old `--wash-deep` role), subtle pointer parallax. Tuned after first visual review flagged "noisy marble": feature scale 2.4→1.35, contrast 1.22→0.9, palette pushed toward white; second review: calm, readable, ship-quality. Progressive enhancement: wash stays untouched under reduced-motion / no-WebGL / shader failure / context loss; canvas fades in only after its first rendered frame, init on idle (LCP untouched). Budget: ~30 fps cap, DPR 1.5 (1.25 coarse), one-shot resolution auto-degrade, paused in hidden tabs. AIDesigner CDN runtime evaluated & rejected: license phone-home on every pageview + "Made in AIDesigner" watermark without a paid key (API verified returning `{"watermark":true}`). Verified: frames animate, mobile zero overflow, reduced-motion → no canvas + wash kept. |
| 2026-12-26 | **Golden Partner badge repositioned**: moved from card bottom-left (where it clipped the carousel dots) to straddling the card's **top-left corner** — a deliberate "credential seal" look. `-bottom-8 start-4 sm:start-8` → `-top-6 -start-3` (logical props, RTL-safe). Geometrically verified zero intersection with dots/arrows at 390/768/1440; visual review: "premium, balanced, intentional". |
| 2026-12-26 | **Hero text pop pass** (client feedback over Vanta hero): pill badge re-styled from translucent `white/80 + primary text` (washed out over waves) to solid white + ink text + drop shadow; headline & paragraph get layered dark text-shadows so white type never flattens against lighter facets; accent phrase brightened `#00A0E8` → `#38BDF8` (same hue, higher luminance) + own shadow — fixes the weakest-contrast element. `.pill` restyle is safe: single consumer (hero). Utilities live in HomeView's global style block (`hero-title`/`hero-accent`/`hero-sub`). |
| 2026-12-26 | **Vanta.js Waves hero** (client-directed, color `#0A1E46`): homepage hero converts from light wash to the navy band system (`band-page band-dots bg-navy`) with a lazy-initialized Vanta Waves WebGL background. Self-hosted deps in `public/vendor/` (three r134 + vanta 0.5.24, MIT, license file included). Tuned after two visual iterations: facet color `#14386E`, shininess 10, waveHeight 9, waveSpeed 0.55 + a navy scrim overlay (`navy/50→/70`) so the field reads deep navy and text contrast holds. Hero text restyled for dark: white H1, `text-accent` phrase, `text-slate-300` paragraph, `btn-light` + `btn-ghost-light` CTAs; decorative line-graph SVG removed (waves replace it). Perf: scripts inject only via `requestIdleCallback` (LCP untouched; ~156 KB gz, lazily); `prefers-reduced-motion`, no-WebGL, or load failure → static navy gradient + dots fallback. Verified: canvas renders desktop 1425×816 + mobile 390×1057, reduced-motion leaves no canvas + `rgb(10,30,70)` field, visual review confirms readability. Loader: `src/scripts/vanta-hero.ts`, mount: `[data-vanta-hero]` in HomeView. |
| 2026-12-26 | **Mobile polish pass** (Hermes-orchestrated audit @320–390px, EN+AR, 13 pages): (1) header logo capped below `sm` (EN `max-[359px]:h-10`, AR `max-[389px]:h-12`) — fixes 24–44px horizontal overflow at 320/360px without touching the client-requested desktop/tablet sizes; (2) home + PageHero H1 `text-4xl`→`text-3xl` on mobile + `text-balance` (home hero was 43px × 8 lines, burying CTAs); (3) carousel dots: visual 10px→12px with 20px invisible hit area (`after:-inset-1`), gap widened — no adjacent-target overlap; (4) hospitality card footer label stacks on mobile (`flex-col sm:flex-row`); (5) footer nav links `py-1` → 32px tap height (was 21px, below WCAG 24px min); (6) contact grid columns `min-w-0` — fixes 5px select-driven overflow at 320px. Verified: 0 overflow at 320/360/375/390 on all sampled pages EN+AR; menu tap targets 40–47px; form fields 292×53. |
| 2026-12-26 | **Footer logo de-boxed** (client feedback): white rounded box behind the footer logo removed. New inverted variants `logo-{english,arabic}-footer.png` (generated by `scripts/make-footer-logos.py` — only the ink-navy wordmark is recoloured white; emblem, cyan "CCTS"/Arabic mark, and anti-aliasing untouched; originals never modified). Footer logo now sits directly on navy at 60px tall (+50% per client request, was 40px). Verified in Chrome, EN + AR: revealed, loaded, no white box, no glitches. |
| 2026-12-26 | **Performance optimization** (Hermes-orchestrated, opencode engineer+reviewer): WebP image pipeline via new `scripts/optimize_images.py` (Pillow; clients ≤512px q90, products ≤1000px q82; originals kept as source). 20 raster images converted (−58% bytes), references updated in `customers.ts` + `HomeView.astro`; homepage asset payload **1495 → 811 KB (−46%)**. LCP: `fetchpriority="high"` + `decoding="async"` on first carousel slide; hero-image `<link rel="preload">` on EN/AR home. Font audit: all 4 IBM Plex Arabic weights in use — unchanged. 7 unused public assets identified, left in place (see §7). Verified: build 28 pages, 0 missing/stale refs, all images HTTP 200 EN+AR in Chrome. |
| 2026-12-26 | **Dropdown stagger refinement**: nav dropdown items now cascade in on open — 30ms per-item stagger (hover *and* keyboard focus-within), container rise increased 4px→6px, close resets instantly (no reverse cascade). Gated behind `html.js` + `prefers-reduced-motion: no-preference` (reduced-motion users get an instant panel; no-JS keeps the pure-CSS menu fully working). CDP-verified in live Chrome: mid-animation capture showed per-item opacities cascading, keyboard path opens, reduced-motion path = 0s delays. |
| 2026-12-26 | **Premium animation layer** (multi-agent brief, Hermes-orchestrated): scroll-reveal engine `src/scripts/motion.ts` (single IntersectionObserver, threshold .15, reveal-once+unobserve, reduced-motion / no-IO / no-JS fallbacks all show content; zero scroll listeners added), gated hidden-state CSS in `global.css` (`.js [data-reveal]` only under `html.js` + `prefers-reduced-motion: no-preference`), motion tokens (`--dur-micro/standard/reveal/hero`, `--ease-out/standard/soft`), `.hero-in` staggered entrance (HomeView + PageHero), capped staggered section/card reveals across all views (≤420ms), `.nav-dropdown` rise-in (hover + focus-within preserved), micro-interaction retiming (buttons, carousel slides/dots). `transition-all` eliminated site-wide. **No new dependencies** (GSAP/Lenis/Three.js/ClientRouter evaluated & rejected with rationale). Validated in real Chrome via CDP: 52/52 reveals desktop + mobile 390px (footer 4/4), reduced-motion → instant 52/52, JS-disabled → fully visible, zero horizontal overflow, zero console/page errors. Rollback tag: `pre-animation-2026-12-26`. |
| 2026-12-26 | **Wireless fully removed + business-area refill** (client instruction): last on-site 'Wireless Networks' business-area card (`company.ts`) replaced with a **'Hospitality Communications'** card (icon `hotel`; EN+AR copy traceable to profile §8 credential + §7 hotel customers) — feeds Home + About automatically, grid stays 2×2. Docs aligned: README §9 guardrail, `COMPANY_PROFILE_DATA.md` §2 deviation note + §5.4 (now 'not presented on website'). Site contains zero wireless/microwave references. |
| 2026-12-26 | **Solutions menu curation** (client request): removed the 'Wireless & Microwave Networks' solution site-wide (data entry, generated page, nav item, EN+AR SEO meta); added 'MeeraApps EVOA Voice Operations' to the nav dropdown. Note: the header nav is a hardcoded list in `site.ts`, separate from the `SOLUTIONS` array — it does NOT auto-sync, so nav changes must be edited in both places. Solutions set is now 5, consistent across nav / index / home / footer / contact-form. The 'Wireless Networks' *business-area* card (`company.ts`, from the official profile) was intentionally left in place. |
| 2026-12-26 | **MeeraApps EVOA integration** (client-directed): 6th solution — 'MeeraApps EVOA Voice Operations' (`/solutions/meeraapps-evoa-voice-operations`, EN + AR), copy sourced strictly from the vendor site + official brochures (call accounting, Mitel CX wallboards, SNMP emergency alerts, 6900 phone display, Hospitality Portal, Wake-Up Logger); added to the hospitality products grid (4 cards, reflowed to `sm:2 / xl:4`); `COMPANY_PROFILE_DATA.md` §5.5 records the partnership + sources. Auto-flows: solutions index, home grid, footer, nav, contact-form select. |
| 2026-12-26 | **Mitel-inspired polish** (borrowed techniques, ALOFOQ identity kept): two-tone hero headline — bilingual accent phrase via new `HOME.hero.titleAccent`, split-rendered in `HomeView` with graceful fallback; footer navy→near-black depth gradient (`.footer-depth`); hero Mitel credential badge upgraded to outlined card + gradient award chip. Deliberately NOT copied: Mitel's amber accent, stock-photo cards, fabricated stats/quotes, uppercase CTAs, empty-right hero. |
| 2026-12-26 | **Full-site QA sweep + polish**: visually verified all page templates (solutions index/detail, services, customers, contact, industries, 404 — EN + AR); carousel image padding tightened so products fill their cards; 404 page upgraded (search glyph replaces placeholder dot, extrabold display heading) |
| 2026-12-26 | **Royal-depth visual refresh** (pre-redesign state tagged `pre-redesign-2026-12-26` + zip backup on Desktop): navy band system (`.band-page` / `.band-cta` / `.band-dots`), layered radial-glow hero wash, gradient number badges + CTA tile in LifecycleStrip (now 8 cells, no grid hole), navy PageHero + CTA band with dot texture, glow-shadow primary buttons, stronger secondary/ghost button borders, pill hero kicker, Inter-extrabold display headings site-wide, footer text contrast lifted, header scroll shadow, hero headline retuned to 3.7rem, credential chip offset; fixed invisible mobile hamburger in dark-scheme (`dark:hidden` removed) |
| 2026-12-20 | Logo sizes bumped (EN 54/66px, AR 72/88px); header bar raised to `h-20`/`lg:h-24` |
| 2026-12-20 | Top-nav links bold (`font-bold`); nav label synced to "TigerTMS" |
| 2026-12-20 | Contact form labels → "Company / Property" & "Work Email" (+AR) |
| 2026-12-20 | About: mission card navy→royal gradient; white Inter-ExtraBold heading; bigger body; story paragraphs bold @18px |
| 2026-12-20 | Card shadows strengthened (`--shadow-card`); customer tiles matched |
| 2026-12-20 | Page wash: white top → fixed light-blue gradient on scroll; depth-intensifying second layer |
| 2026-12-20 | `.card-aura` hover glow replaces neutral hover shadows site-wide |
| 2026-12-20 | Customers page: disclaimer line removed; logo grid restored (accordion experiment reverted) |
| 2026-12-20 | TigerTMS solution rewritten from tigertms.com (AskTiger AI Suite, iLink 275+ integrations, iCharge, innLine, iPortal; Aspire Software parent) |
| 2026-12-20 | Hospitality card → 4-slide carousel; home hero → 7-slide Mitel 6900-series carousel (incl. official 6970 render) |
| 2026-12-20 | Lifecycle strip widened: `xl:grid-cols-4` (was 7 cramped columns) |
| 2026-12-20 | Site-wide type scale +20% via `--text-*` overrides |
| — | Fixed broken TeleMatrix Arabic placeholder ("CONTENUE...") in solutions data |

## 7. Known open items / suggestions

- **Contact-form backend intentionally deferred** (client decision, 2026-12-27): the form shows its honest "not configured" warning above the submit button, with phone/email fallbacks beside it. Client will revisit after choosing a hosting/form provider. Code is already wired for Web3Forms — setting `PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env` at build time is the only step needed then; do not "fix" the warning in the meantime.
- **Deploy-size cleanup option**: original raster images (~1.4 MB) still ship in `dist/` alongside the WebP versions (originals kept as source). They remain in git history, so deleting them from `public/assets/images/{products,clients}/` post-launch would shrink the deploy artifact ~40% with no repo loss — decide after go-live.
- Two client SVG logos are path-heavy (`doubletree.svg` 94 KB, `anjum-hotel.svg` 41 KB); a designer-simplified redraw would cut ~130 KB from the homepage.
- **Imagery licensing**: Mitel & TeleMatrix product photos were sourced from reseller sites. ALOFOQ is a Mitel Golden Partner — swapping in official partner-portal renders would remove any rights question.
- Mobile nav menu still uses `font-medium` (desktop bar is bold) — align if desired.
- `--wash-deep` cap is `0.85`; tune in `BaseLayout.astro` if bottom-of-page contrast complains.
- 404 page is minimal; could adopt ProjectCarousel-style navigation.

## 8. How to work in this repo (conventions)

1. Edit data files for copy (never views); keep EN+AR in the same object.
2. Tokens & shared classes live in `global.css`; prefer adding a token over magic numbers.
3. Un-layered CSS rules at the bottom of `global.css` intentionally override Tailwind utilities (page wash) — don't "fix" them into layers.
4. After changes: `npm run build` must pass (28 pages), then spot-check `/` and `/ar` in a browser.
5. Update **§6 Changelog** (and §3 if tokens moved) in the same change.
