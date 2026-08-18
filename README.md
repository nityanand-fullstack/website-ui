# NexaFlow — landing page recreation

Pixel-accurate recreation of the reference landing-page screenshot, built with
Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run

```bash
cd frontend/nexaflow
npm install        # already installed if node_modules exists
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

Type checking only: `npm run typecheck`.

## Structure

```
src/
├── app/
│   ├── layout.tsx          # html shell, next/font (Inter), metadata
│   ├── page.tsx            # section composition only
│   ├── globals.css         # Tailwind v4 @theme tokens + container utility
│   └── icon.svg            # favicon
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # sticky white bar, CSS-only mobile menu (<details>)
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── HeroDashboard.tsx   # dashboard illustration, pure HTML/CSS/SVG
│   │   ├── TrustedTeams.tsx
│   │   ├── WhyNexaFlow.tsx
│   │   ├── Platform.tsx
│   │   ├── CustomerStory.tsx
│   │   └── CTA.tsx
│   └── ui/
│       ├── Button.tsx      # dark / light / ghostLight × sm / md / lg
│       ├── Container.tsx   # 1160px max width, 24px gutters
│       ├── Eyebrow.tsx
│       └── Wordmark.tsx
└── lib/
    └── content.ts          # nav links, logos, features, footer columns
```

## Notes

- Every component is a Server Component — there is no `"use client"` anywhere,
  so beyond the Next.js runtime itself the page ships no application JavaScript.
  The mobile nav is a native `<details>` disclosure, so no state or effects are
  needed for it.
- No images: the hero dashboard, workflow diagram and bar chart are HTML, CSS
  gradients and inline SVG.
- Design tokens (navy / purple / lavender palette) live in the `@theme` block in
  `globals.css`.
- Layout was tuned against the reference screenshot: all eight section
  boundaries land within ~5px of the reference when normalised to the same page
  width, and the total page aspect ratio matches (2.85 vs 2.848).
- Verified with no horizontal overflow at 360–1920px (`scrollWidth ≤ innerWidth`).
