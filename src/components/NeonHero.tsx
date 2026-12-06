import Link from "next/link";
import { site } from "@/data/site";

/**
 * Neon-sign hero, frameless on the page background: the name flickers on
 * with a white radiant halo, a squiggle draws
 * itself underneath and erases, and the title + buttons glow in sync.
 * One 6.3s CSS cycle, looping (keyframes in globals.css). Text and buttons
 * always stay readable; motion stops when the visitor prefers reduced motion.
 */
export default function NeonHero() {
  return (
    <section className="py-12 text-center sm:py-20">
      <p className="neon-glow text-sm font-semibold uppercase tracking-[0.3em] text-ink-soft">
        👋 Hi, I&apos;m
      </p>

      <h1 className="neon-text mt-4 font-script text-5xl leading-tight sm:text-7xl lg:text-8xl">
        {site.name}
      </h1>

      <svg aria-hidden viewBox="0 0 260 60" fill="none" className="neon-squiggle mx-auto mt-2 w-64 sm:w-96">
        <path
          pathLength={1}
          d="M8 34 C 30 8, 52 8, 62 30 S 84 58, 104 34 C 116 18, 132 14, 130 30 C 128 44, 110 40, 118 26 C 128 10, 158 14, 168 32 S 204 54, 222 30 S 248 14, 252 22"
          stroke="currentColor"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <p className="neon-glow mt-4 text-base font-semibold uppercase tracking-[0.2em] text-ink sm:text-xl">
        {site.role}
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/projects"
          className="neon-button rounded-full border-2 border-accent bg-accent px-7 py-3 font-semibold text-primary transition-colors hover:bg-accent/75"
        >
          View my work
        </Link>
        <Link
          href="/contact"
          className="neon-button-soft rounded-full border-2 border-accent px-7 py-3 font-semibold text-ink transition-colors hover:bg-secondary"
        >
          Get in touch
        </Link>
      </div>
    </section>
  );
}
