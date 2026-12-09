# Xolent HR: Phase 1 recreation

Astro + React + TypeScript + Tailwind CSS v4. No Wix packages or APIs.

## Run locally
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check + production build
npm run preview
```

## Structure
- `src/components/*.astro`: static sections. `ContactForm.tsx` is the only React island.
- `src/data/`: all copy (`site-content.ts`, `faq.ts`).
- `src/lib/contact-service.ts`: validation + demo submit. Replace `submitEnquiry` in Phase 2 (e.g. Wix Headless); the UI does not change.
- `src/styles/global.css`: design tokens. `[S]` = sampled from the video, `[E]` = estimated.
- `public/images/xolent-logo.png`: temporary raster logo cropped from the video. Replace with the original file.

## Placeholders kept from the original
`[EMAIL]`, `[PHONE]`, `[ADDRESS]`, `[LINKEDIN URL]`, `[FOUNDER NAME]`, `hello@example.com`, founder photo circle, Privacy Policy / Impressum links (`#`).

## Phase D corrections (differences from the reference, by request)
- Hero: the ~270px empty gap is removed; text column is one stack and the screening card is centred against it.
- Trust strip: true 26px circles with SVG glyphs centred exactly; each statement stays on one line from 1024px up.
- Equal card sizes: How it works, Setup and FAQ use `auto-rows-fr` (every card matches the tallest in its group, also when stacked).
- FAQ: now a React accordion (`FAQ.tsx`), all open by default; closed answers keep their space (`reserveSpace` prop; set `false` to collapse).
- How it works: "Step n" pills are single-line for consistency.
