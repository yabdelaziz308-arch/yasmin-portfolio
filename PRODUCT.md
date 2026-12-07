# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: freelance clients (businesses or individuals) looking for someone to design and build an AI product, app or website. They arrive from a shared link, CV or social profile and decide quickly whether Yasmin can do the job they have in mind.

Secondary (not yet confirmed as a target): employers hiring full-time, since Yasmin is open to both freelance work and a full-time role.

## Product Purpose

The personal portfolio of Yasmin Abdelaziz, AI Builder, AI Product Designer and Full-Stack Developer, based in Mansoura & Cairo, Egypt. It exists to win freelance work (and, secondarily, a job).

Success means a visitor looks through the projects: the primary action is exploring the work (project pages and their public GitHub code). Contacting Yasmin through the contact form or email follows from that.

## Positioning

One person who covers the whole path of an AI product: designing the experience (AI UX, prototyping, conversational UI) and building it end to end (React, Next.js, TypeScript, Python, Node.js, Electron), shipping finished, working apps rather than mockups.

## Operating Context

- Visitors read the site on desktop and on phones.
- Routes: Home (hero, "What I Do" skills, featured projects, contact call to action), About Me, Projects (list and detail pages), Contact (form sent through Resend).
- Each project links to its public GitHub repository.
- Hosted on Vercel; content lives in `src/data/` (site, skills, projects).

## Capabilities and Constraints

- Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4.
- Skills are grouped as AI Builder, AI Product Designer, Full-Stack and Tools & Workflow. Skill levels are recorded in data but not shown.
- The contact form needs a Resend API key held only in local and Vercel environment variables; it must never be committed.
- Undecided: whether the projects are licensed as open source (no LICENSE file yet), and the wording that describes SpeedPulse as simulated.

## Brand Commitments

- Name: Yasmin Abdelaziz. Title: "AI Builder | AI Product Designer | Full-Stack Developer".
- The colour palette is Yasmin's own choice and is binding: navy background #101828, slate cards #1D2939, blue accent #3B82F6 (hover #2563EB), light blue #93C5FD, text #F8FAFC. She asked to replace the earlier purple/indigo accent with blue.
- Hero: her cut-out photo, and her name in a handwritten script with a neon flicker-and-glow effect, which she explicitly prefers to keep.
- No emoji in the hero and no "Hi, I'm" label.

## Evidence on Hand

- Four real projects with public repositories (`src/data/projects.ts`): E-Reader, Focus Timer and SpeedPulse (Electron desktop apps), and this portfolio site.
- Portrait photo: `src/assets/yasmin.webp`.
- Not yet available, and never to be fabricated: AI projects, screenshots of the apps, a CV PDF, testimonials, client names, results or metrics, and a fuller About story.

## Product Principles

1. The work is the proof: every section should lead visitors to the projects.
2. Show, don't claim: only real projects, real code and real skills; no invented results or testimonials.
3. Speak to clients: frame skills and projects as what Yasmin can build for someone.
4. Keep the identity she chose: her palette, photo and neon name are fixed points.
5. Make the next step obvious: from any project, getting in touch is one click away.
