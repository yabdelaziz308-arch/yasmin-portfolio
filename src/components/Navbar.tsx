"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site } from "@/data/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 mx-auto mt-3 w-full max-w-6xl px-4 sm:px-6">
      <div className="rounded-2xl border border-white/10 bg-secondary/70 shadow-sm backdrop-blur-xl">
      <nav className="flex items-center justify-between py-2.5 pr-2.5 pl-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-serif text-lg font-bold text-ink"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-glow text-xs font-bold text-white shadow-[0_0_14px_rgb(99_102_241/0.6)]"
          >
            YA
          </span>
          {site.name}
        </Link>

        <button
          type="button"
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-white/10 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive(pathname, link.href)
                    ? "bg-accent text-ink"
                    : "text-ink-soft hover:bg-white/10 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <ul id="mobile-menu" className="px-3 pb-3 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={`mt-2 block rounded-lg px-4 py-2 font-medium ${
                  isActive(pathname, link.href) ? "bg-accent text-ink" : "hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      </div>
    </header>
  );
}
