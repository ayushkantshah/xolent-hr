# Responsive audit: Xolent HR

Scope: make the site fluid from 280px phones to 3840px ultra-wide screens without changing the 1366x768 desktop design.

## 1. Findings (before)
**Fixed dimensions (about 285 hard-coded px values in components, 18 in global.css)**
- Fixed heights: hero card `h-[297px]`, comparison card `h-[253px]`, buttons `h-[54px]/[60px]/[69px]/[43px]/[46px]`, form inputs `h-[42px]`, textarea `h-[91px]`, header `h-[72px]/[104px]`.
- Fixed widths: hero buttons 190/211px, header CTA 161px, logo 196px, founder avatar 168px, step pill 70px, trust items 237/352/240px, How it works grid `w-[1196px]`.
- Fixed grid tracks: hero `1fr 472px`, comparison `1fr 659px`, contact `537px 596px` (tracks could not shrink, so they relied on breakpoints to avoid overflow).
- Fixed line-heights in px on headings and body text.

**Overflow risks**
- No horizontal overflow was measured at any of 23 widths (280 to 3840px), but several fixed tracks (above) only avoided overflow because breakpoints switched layouts at the right moment.
- Long unbroken strings (emails, URLs) had no `overflow-wrap` fallback.

**Non-responsive or rigid components**
- Hero buttons stayed two fixed-width pills on narrow phones.
- Trust strip on mobile was centred item by item, so icons were ragged.
- Mobile menu had no height limit, so it could exceed short landscape screens.
- Contact form card stretched to full width at tablet widths.
- Fixed-height cards could clip if text grew (browser text zoom).

**Typography and spacing**
- Heading sizes jumped at breakpoints (28px to 32px at 640px) instead of scaling smoothly.
- Section padding and heading gaps were fixed px on desktop and a separate fixed set on mobile.

**Ultra-wide**
- Content was capped at 1216px, which is correct, but on 2560px and 3440px screens it occupied only 47% and 35% of the width and looked small.
- Header and footer content were capped at 1348px.

## 2. Changes made
- **Units:** all arbitrary px values (213 in components, plus shadows, radii and container) converted to rem. At the default 16px root this is numerically identical to before.
- **Fluid type and spacing:** `--text-fl-*` and `--spacing-fl-*` tokens in `global.css` use `clamp(min, linear interpolation 375px to 1250px, max)`; the max equals the original desktop value, so at 1250px and above the design is unchanged.
- **Ultra-wide:** `html { font-size: max(1rem, min(0.85vw, 1.5rem)) }`. Root stays 16px up to about 1880px, then the whole layout scales to a 24px cap (content about 52-63% of the viewport at 2560-3840px). Backgrounds stay full-bleed.
- **Fixed heights to min-heights:** hero card, comparison card, buttons, header, inputs, textarea.
- **Fixed widths to flexible:** buttons use `min-w` plus padding; hero/comparison/contact grids use `minmax(0, Npx)`; How it works grid uses `calc(100% + 10px)`; logo width is `auto`; avatar is fluid.
- **Gutters:** container side padding is fluid from 16px (280px) to 20px (375px).
- **Mobile-first details:** hero buttons are full width below 640px; trust items align as a left-aligned block on phones; contact form is capped at 596px in single-column layouts.
- **dvh:** mobile menu uses `max-h-[calc(100dvh-72px)]` with `overflow-y-auto`, so it scrolls on short or landscape phones and when mobile browser toolbars change size.
- **Safety nets (in `@layer base`/body):** `overflow-x: clip`, `overflow-wrap: break-word`, `img/svg { max-width:100%; height:auto }`, `text-size-adjust`.
- Breakpoints unchanged and content-driven: 640 (steps in 2 columns), 768 (FAQ and setup in 2 columns), 1024 (desktop nav, 2-column hero/comparison/contact), 1280 (exact desktop widths).

## 3. Verification
- `astro check`: 0 errors, 0 warnings. `npm run build`: succeeds.
- No horizontal overflow at 280, 320, 360, 375, 390, 430, 600, 768, 820, 844, 1024, 1194, 1280, 1351, 1366, 1440, 1920, 2560, 3440, 3840px.
- Pixel diff against the pre-refactor 1351px and 1366px renders: 0.022% of pixels differ; page height identical (5160px).
- Mobile menu, form validation and demo submit, and anchor scrolling re-tested and working.

## 4. Known limits
- Root scaling above about 1880px is a deliberate design decision; set the `html` font-size rule to `1rem` to disable it.
- The 2560/3440px and landscape-phone results were checked visually in screenshots, not against any reference (the video is desktop-only).
- Tablet landscape (1024 to 1279px) uses the desktop layout at reduced sizes; the hero H1 wraps to two lines there.
