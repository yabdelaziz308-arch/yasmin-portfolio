# Yasmin — Portfolio

Personal portfolio website built with **Next.js**, **React**, **TypeScript** and **Tailwind CSS**.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Me |
| `/skills` | Technical Skills |
| `/projects` | Projects |
| `/projects/[slug]` | Project Details |
| `/contact` | Contact |

## Colour palette — 60-30-10 rule

| Share | Token | Hex | Used for |
| --- | --- | --- | --- |
| 60% | `primary` | `#FFEFD5` (papaya whip) | Page background |
| 30% | `secondary` | `#D3D3D3` (light grey) | Header, footer, cards, panels |
| 10% | `accent` | `#000000` (black) | Buttons, active nav, skill bars, highlights |
| — | `ink` / `ink-soft` | `#1A1A1A` / `#4A4A4A` | Body text / secondary text |

Defined in [`src/app/globals.css`](src/app/globals.css) and used as Tailwind classes, e.g. `bg-primary`, `bg-secondary`, `bg-accent`, `text-ink`. To swap which colour plays which role, change the three hex values there.

## Editing content

All content lives in typed data files — no need to touch the page code:

- [`src/data/site.ts`](src/data/site.ts) — name, role, tagline, email, social links
- [`src/data/skills.ts`](src/data/skills.ts) — skill categories and levels
- [`src/data/projects.ts`](src/data/projects.ts) — projects (each `slug` becomes a details page)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # TypeScript check
```

## Deploying

Push to GitHub, then import the repository at [vercel.com](https://vercel.com) — Next.js is detected automatically.
