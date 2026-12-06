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

## Colour palette — Modern AI Designer (dark)

| Token | Hex | Used for |
| --- | --- | --- |
| `primary` | `#101828` (deep navy) | Page background |
| `secondary` | `#1D2939` (slate) | Header, footer, cards, panels |
| `accent` | `#6366F1` (indigo) | Buttons, active nav, skill bars, borders (`accent-hover` `#4F46E5` on hover) |
| `glow` | `#A5B4FC` (lavender) | Secondary accent: highlighted text, glows, underlines |
| `ink` / `ink-soft` | `#F8FAFC` / `#CBD5E1` | Main / secondary text |

Defined in [`src/app/globals.css`](src/app/globals.css) and used as Tailwind classes, e.g. `bg-primary`, `bg-secondary`, `bg-accent`, `text-glow`, `text-ink`. Indigo is not used for small text on navy (contrast is below 4.5:1); lavender is used instead.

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
