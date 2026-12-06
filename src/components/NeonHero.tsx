import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import photo from "@/assets/yasmin.webp";
import { site } from "@/data/site";

/**
 * Neon-sign hero with Yasmin's cut-out photo as the frame's background.
 * The name flickers on with an indigo radiant halo, a squiggle draws itself
 * underneath and erases, and the title + buttons glow in sync.
 * One 6.3s CSS cycle, looping (keyframes in globals.css). Text and buttons
 * always stay readable; motion stops when the visitor prefers reduced motion.
 *
 * Layout: photo sits behind the content on the right (desktop) and above
 * the text (mobile), with a soft glow behind it and a fade at the bottom.
 */
export default function NeonHero() {
  return (
    <section className="relative isolate py-10 sm:py-14 md:flex md:min-h-[600px] md:items-center md:py-20">
      {/* Ambient jellyfish-style background: soft blurred orbs that morph, pulse and drift.
          Frameless — the container's edges are masked so the glow melts into the page. */}
      <div aria-hidden className="hero-orbs pointer-events-none absolute -inset-x-6 inset-y-0 -z-20">
        <span className="jelly-orb top-[8%] left-[2%] h-64 w-64 bg-accent sm:h-80 sm:w-80" style={{ animationDelay: "0s, -1s" }} />
        <span className="jelly-orb top-[30%] right-[6%] h-80 w-80 bg-accent sm:h-[26rem] sm:w-[26rem]" style={{ animationDelay: "-4s, -3s" }} />
        <span className="jelly-orb bottom-[4%] left-[30%] h-56 w-72 bg-glow/60" style={{ animationDelay: "-8s, -2s" }} />
        <span className="jelly-orb top-[18%] left-[38%] h-40 w-40 bg-glow" style={{ animationDelay: "-6s, -4.5s" }} />
        <span className="jelly-orb top-[55%] left-[8%] h-32 w-40 bg-[#8b5cf6]/60" style={{ animationDelay: "-2s, -5s" }} />
      </div>

      {/* Background photo */}
      <div className="relative -z-10 mx-auto mb-6 h-80 w-56 md:absolute md:inset-y-0 md:right-0 md:mb-0 md:h-full md:w-[44%]">
        <div className="absolute top-[42%] left-1/2 h-[70%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/40 blur-3xl" />
        <div className="absolute top-[42%] left-1/2 h-[55%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow/25 blur-2xl" />
        <Image
          src={photo}
          alt={`Portrait of ${site.name}`}
          fill
          priority
          placeholder="blur"
          sizes="(min-width: 768px) 44vw, 224px"
          className="hero-photo object-contain object-bottom"
        />
      </div>

      {/* Neon content */}
      <div className="relative text-center md:w-[58%] md:text-left">
        <p className="inline-block rounded-full border border-glow/40 bg-accent/15 px-4 py-1.5 text-sm font-bold uppercase tracking-[0.3em] text-glow shadow-[0_0_18px_rgb(99_102_241/0.35)]">
          👋 Hi, I&apos;m
        </p>

        <h1 className="neon-text mt-4 font-script text-5xl leading-tight sm:text-6xl lg:text-7xl">
          {site.name}
        </h1>

        <svg
          aria-hidden
          viewBox="0 0 260 60"
          fill="none"
          className="neon-squiggle mx-auto mt-2 w-64 sm:w-80 md:mx-0"
        >
          <path
            pathLength={1}
            d="M8 34 C 30 8, 52 8, 62 30 S 84 58, 104 34 C 116 18, 132 14, 130 30 C 128 44, 110 40, 118 26 C 128 10, 158 14, 168 32 S 204 54, 222 30 S 248 14, 252 22"
            stroke="currentColor"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <p className="neon-glow mt-4 text-lg font-bold uppercase tracking-[0.2em] text-glow sm:text-xl">
          {/* each part stays on one line; lines only break between parts */}
          {site.role.split(" | ").map((part, i, all) =>
            i < all.length - 1 ? (
              <Fragment key={part}>
                <span className="whitespace-nowrap">{part} |</span>{" "}
              </Fragment>
            ) : (
              <span key={part} className="whitespace-nowrap">{part}</span>
            ),
          )}
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
          <Link
            href="/projects"
            className="neon-button rounded-full border-2 border-accent bg-accent px-7 py-3 font-semibold text-white transition-colors hover:border-accent-hover hover:bg-accent-hover"
          >
            View my work
          </Link>
          <Link
            href="/contact"
            className="neon-button-soft rounded-full border-2 border-glow/50 bg-white/5 px-7 py-3 font-semibold text-ink backdrop-blur-sm transition-colors hover:border-glow hover:bg-accent/20"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
