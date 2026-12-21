# DESIGN DIRECTION — ALOFOQ CCTS Website

## 1. Brand foundation

The visual identity derives from the **official logo** (supplied transparent PNGs, never redrawn):

- **Mark:** stylised "A" swoosh with pixel/data squares — cobalt→azure gradient.
- **Wordmark:** deep navy "ALOFOQ" + bright blue "CCTS".
- **Sampled brand colours** (quantised from the logo pixels): navy `#002060`, royal blue `#0070D0`,
  azure `#0090E0`–`#00B0F0`.

Client preference: **light blue and white base** — satisfied by the token set below.

## 2. Design tokens (implemented in `src/styles/global.css`, Tailwind v4 `@theme`)

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#14213d` | Headings |
| `--color-body` | `#3d4c66` | Body copy |
| `--color-muted` | `#66738c` | Secondary copy |
| `--color-primary` | `#0072ce` | Primary actions, links, icons (royal blue from logo) |
| `--color-primary-dark` | `#0059a6` | Hover |
| `--color-primary-deep` | `#002060` | Logo navy; light-button text |
| `--color-primary-soft` | `#e9f2fc` | Tinted surfaces, icon chips |
| `--color-accent` | `#00a0e8` | Azure highlights on dark surfaces |
| `--color-navy` | `#0a1e46` | Dark sections, footer, hero product panel |
| `--color-surface` | `#f5f8fc` | Alternating section background |
| `--color-line` | `#e2e9f2` | Hairlines, borders |
| `--radius-card` | `0.75rem` | Cards |
| `--radius-btn` | `0.5rem` | Buttons, inputs |

Neutrals: white, soft grey-blue. No neon, no heavy gradients on UI surfaces; the only gradient
echoes are the hero wash and the logo itself.

## 3. Typography

- **Latin:** Inter Variable (self-hosted via Fontsource), optical sizing, weights 400–800.
- **Arabic:** IBM Plex Sans Arabic (self-hosted, weights 400–700), applied via `html[lang="ar"]`.
- Scale: hero `clamp`-free fixed steps (`text-4xl→text-[3.4rem]`), section headings `text-3xl/4xl`,
  body `0.9375–1.125rem`, micro `0.8125rem`. Headings semibold/bold with tight tracking;
  body relaxed leading. No uppercase mono labels, no eyebrow tags.

## 4. Layout & rhythm

- Container: `max-w-6xl` (1152 px) with 20/32 px gutters (`.shell`).
- Section rhythm: `py-16 / md:py-24`; alternating white ↔ `surface` backgrounds with hairline
  borders between major bands.
- Grids: 1 → 2 → 3/4 columns; cards never exceed 3-up for text-heavy sets.
- Hero: two-column (copy / product visual inside a navy panel with a floating credential chip);
  single column below `lg`.

## 5. Components

- **Buttons:** `btn-primary` (solid blue), `btn-secondary` (white + border), `btn-light` /
  `btn-ghost-light` (on navy). 12 px radius-adjacent (`--radius-btn`), 600 weight, arrow icons
  flip in RTL.
- **Cards:** white, 1 px `line` border, 12 px radius, soft shadow; hover lifts 2 px on tappable cards.
- **Icon chips:** 36–44 px rounded squares, `primary-soft` bg, primary-colour stroke icon
  (inline SVG set in `Icon.astro` — single source, no icon font).
- **Nav:** sticky translucent header; dropdowns on hover/focus; mobile `<details>` accordion;
  language switch (EN/AR) with globe icon; phone number + consultation CTA on the right.
- **Footer:** navy, four columns (brand chip + blurb / quick links / solutions / contact),
  trademark attribution line.
- **Forms:** labelled inputs, 44 px touch targets, inline error messages wired by `aria`-friendly
  `hidden` paragraphs, focus rings from global CSS.

## 6. Motion & interaction rules

- Transitions ≤150 ms colour/opacity; card lift 2 px; chevron rotate on dropdown.
- `prefers-reduced-motion` disables smooth scrolling and all animation (global CSS).
- No parallax, no scroll-jacking, no autoplaying media.

## 7. Accessibility baseline

- Semantic landmarks (`header/nav/main/footer`), one `h1` per page, logical heading order.
- Skip-to-content link; visible focus rings; 4.5:1 contrast for body text on white/surface.
- RTL-complete: logical properties (`ms/me/ps/pe`, `start/end`), `dir` on HTML, directional icons
  flipped with `rtl:` variants, `dir="ltr"` locked on phone/email/numeric inputs.
- Images: descriptive alt text in both languages; decorative SVGs `aria-hidden`.

## 8. Imagery rules

- Only genuine assets: product photos extracted from the company's own profile PDF
  (Mitel phone family, Mitel controllers, TeleMatrix hospitality phones), the official logo set,
  and the Mitel authorisation letter scan.
- No stock photography, no invented product renders, no AI-generated imagery.
- Product photos with black backgrounds are placed on navy panels so the seam reads intentionally.

## 9. What this design deliberately avoids

Generic AI-landing tropes: giant rounded glass cards, neon gradients, fake dashboards and KPI
counters, logo marquees of unverifiable brands, oversized hero statistics, repetitive
icon-in-circle-trio rows, and any claim not traceable to `COMPANY_PROFILE_DATA.md`.