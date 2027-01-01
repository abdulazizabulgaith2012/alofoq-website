# DESIGN DIRECTION: ALOFOQ CCTS Website

Approved by the client on 2026-12-31. Direction: **bright and minimal** (white, spacious, precise),
in the client's preferred light blue and white. Replaces the earlier navy/card/Vanta design.

## Foundations (`src/styles/global.css`)

- **Colour:** white base; `--color-sky` is the only tint; `--color-navy` is used for the
  delivery process band and the footer; `--color-primary` (logo blue) marks actions, the selected state,
  and one full band: support (`WhyUs.astro`), the company's main strength.
- **Type:** Readex Pro for English and Arabic, self-hosted in `public/assets/fonts` (OFL).
  Medium-weight headings, no uppercase labels.
- **Layout:** `.wrap` (max 1520 px), `.section` (vertical rhythm), `.split` (heading / content).
- **Shape:** 4 px corners, hairlines instead of cards, no icon chips, gradients or glows.

## Components

`PageHero`, `Items` (text lists and link rows), `Process`, `HotelViewer`, `CustomerGrid` (logo wall),
`FeatureCards` (solution features with small pictures, data in `feature-visuals.ts`), `EvoaDemo`,
`HybridDiagram` (hotel phone system), `OfficeDemo` (animated offices, text in `enterprise-demo.ts`),
`RackDemo` (Services page cabinet, one stage per service),
`CTABand`, `Header`, `Footer`. Homepage-only styles live in `HomeView.astro`.

## Imagery

- Real product photos and real photos of customers' buildings. No AI images or invented renders.
- Openly licensed photos (Unsplash, Pexels, Wikimedia Commons) are allowed; credits are in the footer
  via `PHOTO_CREDITS`. Do not take photos from hotel or booking sites without written permission.
- Name a hotel in a caption only when the building is confirmed. Hotels without a photo show their logo.
- To add a hotel photo, follow the note at the top of `src/data/customers.ts`.

## Motion and accessibility

- Motion lives in `styles/motion.css` and `scripts/motion.ts`: headline build, scroll reveals, photo wipe,
  pointer depth, iLink signals. Nothing loops. `OfficeDemo` and `HybridDiagram` (player: `Story.astro`) play their four moments once while on screen,
  with a Pause button. All motion is off under `prefers-reduced-motion`.
- Blue heading words: wrap them in `*asterisks*` in the data file and render with `Accent.astro`.
- One `h1` per page, visible focus rings, 44 px main touch targets, full RTL with logical properties.
- Every claim must trace to `COMPANY_PROFILE_DATA.md`.
