// Edit this file to update your personal details across the whole site.

export const site = {
  name: "Yasmin Abdelaziz",
  firstName: "Yasmin",
  role: "AI Builder | AI Product Designer | Full-Stack Developer",
  tagline:
    "AI Builder, AI Product Designer and Full-Stack Developer based in Mansoura & Cairo, Egypt. Explore my projects, skills and ways to get in touch.",
  location: "Mansoura & Cairo, Egypt",
  email: "yabdelaziz308@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/yabdelaziz308-arch" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yasmin-abdelaziz/" },
  ],
};

/**
 * Public site URL, used for social previews, sitemap and robots.txt.
 * On Vercel, VERCEL_PROJECT_PRODUCTION_URL is set automatically to the
 * production domain; locally it falls back to the dev server.
 */
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Me" },
  { href: "/skills", label: "Technical Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;
