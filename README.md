# Shaik Masud — Portfolio

Bold, cinematic personal portfolio for **Shaik Masud**, a 2nd-year CSE diploma
student at Anurag Engineering College, Kodad — CapCut short-form editor and
builder of web/software projects.

Built as a **static site**: React + TypeScript + Vite + Tailwind CSS v4 +
Framer Motion + Lucide React.

---

## Quick start

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + static build to dist/
npm run preview    # serve the built dist/ locally
```

Node 22+ recommended.

---

## Edit your content (one file)

Everything lives in **`src/data/portfolio.ts`**:

- `identity` — name, monogram, role, headline, availability, location, education
- `nav` — navbar links
- `hero` — headline lines, CTAs, metadata strip
- `reels` — title, category, tool, public URL, Instagram embed URL
- `builds` — summary, role, stack, optional links, preview style
- `skills` — the two toolkit panels
- `about` — story paragraphs
- `contact` — phone, WhatsApp, and optional social links
- `seo` — site URL and metadata

**Common edits**

| Task | What to change |
| --- | --- |
| Rename a reel | `reels[].title` / `category` |
| Add a project | Add an object to `builds`; use `preview: "campus" \| "framesync" \| "utility"` |
| Add project links | Fill `builds[].links` — empty arrays render no buttons |
| Add a social | Fill `contact.email` / `instagram` / `github` / `linkedin` — empty values are hidden |
| Update phone | `contact.phoneLabel`, `contact.phoneHref`, `contact.whatsappHref` |
| Change headline | `hero.titleLines` (one line per array item) |

The reel categories are a TypeScript union in `src/types/portfolio.ts`, so the
filter pills and cards stay in sync automatically.

---

## Reels & Instagram

- Cards are CSS-only poster frames (no image downloads, nothing to break).
- The Instagram iframe is **lazy-loaded**: it only mounts when the reel modal
  opens, so the initial page load stays fast.
- Instagram embeds can be blocked by privacy settings, browser extensions, or
  networks. The modal always shows an **Open on Instagram ↗** button as a
  fallback.

---

## Deploy (Cloudflare Workers build)

This repo is connected to **Cloudflare Workers** for automatic builds.

- **Live URL:** https://msk-portfolio.msk063481.workers.dev
- Every push to `main` triggers a build and deploy.
- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22`

### Before going live with a real domain

If you add a custom domain, update these to the new URL:

- `index.html` — `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`
- `public/robots.txt` — `Sitemap:`
- `public/sitemap.xml` — `<loc>`
- `src/data/portfolio.ts` — `seo.siteUrl`
- Replace `public/og-image.svg` with a **1200×630 PNG** for best social preview
  support, then point `og:image` / `twitter:image` at it.

### Hosting alternatives

- **Vercel:** import the repo, framework **Vite**, build `npm run build`,
  output `dist`.
- **Cloudflare Pages:** same settings as above (build `npm run build`,
  output `dist`, `NODE_VERSION=22`).

---

## Project structure

```
src/
├── data/portfolio.ts        # single source of truth
├── types/portfolio.ts       # typed content model
├── lib/                     # cn, motion tokens, clipboard, scroll lock
├── styles/globals.css       # Tailwind v4 theme, grain, vignette
└── components/
    ├── layout/              # Navbar, drawer, container, section, footer
    ├── motion/              # reveal, text reveal, atmosphere
    ├── sections/            # Hero, Reels, Builds, Toolkit, About, Contact
    ├── reels/               # cards, filter, lightbox, lazy embed
    ├── builds/              # cards + CSS/SVG preview mockups
    ├── contact/             # contact panel + copy-number
    └── ui/                  # button, pill, badge, card, heading, toast
```

---

## Notes

- **Motion:** transform/opacity only, with `prefers-reduced-motion` respected
  across reveals, hovers, the drawer, and the lightbox.
- **Accessibility:** skip link, landmarks, focus-visible rings, labelled
  controls, dialog focus trap, Escape to close, and an `aria-live` copy toast.
- **No database, no accounts, no server** — deployable to any static host.
