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
| 60% | `primary` | `#696969` (dim grey) | Page background |
| 30% | `secondary` | `#D3D3D3` (light grey) | Header, footer, cards, panels |
| 10% | `accent` | `#000000` (black) | Buttons, active nav, skill bars, highlights |
| — | `ink` / `ink-soft` | adapts to the surface | White / `#ECECEC` on dim grey and black; `#1A1A1A` / `#4A4A4A` on light grey |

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

## Contact form → email (Resend)

The Contact page form posts to [`/api/contact`](src/app/api/contact/route.ts), which sends the message to `CONTACT_TO` through the [Resend](https://resend.com) API. Replying to that email replies to the visitor.

Built-in protection: input validation and length limits, a hidden honeypot field against bots, HTML escaping, and a rate limit of 5 messages per visitor per 10 minutes.

Setup:

1. Sign up at <https://resend.com> using the address that should receive messages (yabdelaziz308@gmail.com).
2. Create an API key at <https://resend.com/api-keys> (permission: "Sending access").
3. Copy `.env.example` to `.env.local` and paste the key into `RESEND_API_KEY`.
4. Restart `npm run dev`.

Without a verified domain, emails are sent from Resend's test sender `onboarding@resend.dev`, which can only deliver to the Resend account's own email — fine for a personal contact form. To send from your own address, verify a domain in Resend and set `CONTACT_FROM`.

When deploying (e.g. Vercel), add `RESEND_API_KEY`, `CONTACT_TO` (and `CONTACT_FROM` if used) in the project's Environment Variables settings.

## Deploying

Push to GitHub, then import the repository at [vercel.com](https://vercel.com) — Next.js is detected automatically.
