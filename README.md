# SRM Digital — Digital Marketing Agency Website

A professional multi-page website for **SRM Digital**, a full-service digital marketing agency based in India. Built with TanStack Start, React 19, Tailwind CSS 4, and deployed on Netlify.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, services overview, stats, why us, testimonials, CTA |
| `/services` | Detailed services with process flow |
| `/about` | Company story, team profiles, values, timeline |
| `/portfolio` | 6 detailed case studies with results |
| `/contact` | Contact form, info, FAQ accordion |

## Tech Stack

- **Framework**: TanStack Start (SSR React)
- **Router**: TanStack Router v1 (file-based routing)
- **Styling**: Tailwind CSS 4 + custom CSS variables
- **Fonts**: Syne (headings) + Outfit (body) via Google Fonts
- **Icons**: Lucide React
- **Build**: Vite 7
- **Deployment**: Netlify

## Brand

- **Primary**: Deep Navy `#050d1a`
- **Accent**: Gold `#f5a623`
- **Font Display**: Syne (bold, geometric)
- **Font Body**: Outfit (clean, contemporary)

## Running Locally

```bash
# Install dependencies
npm install

# Start development server (port 3000)
npm run dev

# Or use Netlify CLI for full feature emulation
netlify dev
```

Visit [http://localhost:3000](http://localhost:3000) (or port 8888 with Netlify CLI).

## Build

```bash
npm run build
```

Output goes to `dist/client/` (configured in `netlify.toml`).
