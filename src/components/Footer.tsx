import Link from "next/link";
import { navLinks, site } from "@/data/site";

const linkClass = "text-ink-soft transition-colors hover:text-ink";

export default function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-6xl px-4 pb-6 sm:px-6">
      <div className="footer-card rounded-3xl px-6 py-10 sm:px-10">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="font-serif text-lg font-bold">{site.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">{site.tagline}</p>
            <p className="eyebrow mt-5">Based in</p>
            <p className="mt-1 text-sm text-ink-soft">{site.location}</p>
          </div>

          <div>
            <p className="eyebrow">Navigation</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Connect</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label} ↗
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-xs text-ink-soft">
          © {new Date().getFullYear()} {site.name}. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
