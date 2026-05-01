# AGENTS.md — SRM Digital Website

## Project Overview

Multi-page marketing website for **SRM Digital**, a digital marketing agency. Built with TanStack Start (SSR React) and deployed on Netlify. This is NOT a template anymore — it is a complete, production website.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS in `src/styles.css` |
| Icons | Lucide React |
| Fonts | Syne + Outfit (Google Fonts, imported in styles.css) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
├── components/
│   ├── Header.tsx       # Fixed nav bar with scroll-aware opacity, mobile menu
│   └── Footer.tsx       # 4-column footer with CTA band
├── routes/
│   ├── __root.tsx       # HTML shell — renders Header + {children} + Footer
│   ├── index.tsx        # / — Home page
│   ├── services.tsx     # /services — 6 services with process section
│   ├── about.tsx        # /about — story, team, values, timeline
│   ├── portfolio.tsx    # /portfolio — 6 detailed case studies
│   └── contact.tsx      # /contact — form, info, FAQ accordion
├── data/
│   └── products.ts      # Legacy template file — not used by SRM Digital pages
├── styles.css           # Tailwind import + custom brand CSS classes
└── router.tsx           # TanStack Router setup with scroll restoration
```

## Key Conventions

### Colors (always use inline styles, not Tailwind arbitrary values)
- Deep Navy: `#050d1a`, `#0d1f36`, `#1a3352`
- Gold accent: `#f5a623`, `#fbbf24`
- Muted text: `#64748b`, `#94a3b8`

### CSS Classes (defined in `src/styles.css`)
- `.srm-btn-primary` — gold gradient CTA button
- `.srm-btn-outline` — transparent outlined button
- `.srm-section-tag` — gold left-border label above headings
- `.srm-card-hover` — card lift on hover
- `.srm-hero-grid` — subtle dot grid background pattern
- `.srm-stat-number` — large gold metric display
- `.srm-fade-up-1` through `.srm-fade-up-4` — staggered entrance animations

### Typography
- Headings: `fontFamily: "'Syne', sans-serif"` — bold, geometric
- Body: `fontFamily: "'Outfit', sans-serif"` — clean, contemporary
- Both fonts loaded via `@import url(...)` in `styles.css`

### Layout
- Max content width: `1200px` with `margin: 0 auto`
- `__root.tsx` wraps `<main>` with `paddingTop: '72px'` to offset fixed header

## Adding a New Page

1. Create `src/routes/[name].tsx`
2. Export `Route = createFileRoute('/name')({ component: Page })`
3. Add the link to `navLinks` in `Header.tsx` and the company links array in `Footer.tsx`
4. TanStack Router plugin auto-generates the route tree on next dev server start

## Non-Obvious Decisions

- **Header active state**: Uses `useLocation()` + manual `isActive()` helper (not TanStack Router's `activeProps`) to support prefix-based path matching.
- **Contact form**: Uses local React state with a `submitted` flag for success state. No actual server submission — wire up Netlify Forms or a server function if real submission is needed.
- **Content as data**: All page content (services, team, case studies, etc.) lives as TypeScript arrays near the top of each route file — no CMS or markdown. Update content by editing those arrays directly.
- **No AI features**: The original template's AI/product features were removed. The `src/data/products.ts` file remains but is unused.

## Development Commands

```bash
npm run dev      # Dev server on port 3000
npm run build    # Production build to dist/client/
netlify dev      # Full Netlify emulation on port 8888
```
