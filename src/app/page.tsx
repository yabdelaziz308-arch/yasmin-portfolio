import Link from "next/link";
import Jellyfish from "@/components/Jellyfish";
import NeonHero from "@/components/NeonHero";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { homeSkillGroups } from "@/data/skills";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <NeonHero />

      {/* Skills (AI Builder / AI Product Designer / Full-Stack) with morphing jellyfish */}
      <section className="mt-16 overflow-hidden rounded-2xl bg-secondary p-6 sm:p-10">
        <div className="grid items-center gap-6 md:grid-cols-[220px_1fr] md:gap-10">
          <Jellyfish className="mx-auto w-40 sm:w-52" />
          <div className="text-center md:text-left">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">What I Do</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-accent md:mx-0" />
            <div className="mt-6 space-y-5">
              {homeSkillGroups.map((group, gi) => (
                <div key={group.category}>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">
                    {group.category}
                  </h3>
                  <ul className="mt-2 flex flex-wrap justify-center gap-2.5 md:justify-start">
                    {group.skills.map((s, i) => (
                      <li
                        key={s.name}
                        className="skill-float rounded-full bg-primary px-4 py-1.5 text-sm font-medium shadow-sm"
                        style={{ animationDelay: `${((gi * 4 + i) * -0.55).toFixed(2)}s` }}
                      >
                        {s.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link
              href="/skills"
              className="mt-6 inline-block text-sm font-semibold underline-offset-4 hover:underline hover:decoration-accent hover:decoration-2"
            >
              All skills →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="mt-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-ink-soft">Selected work</p>
            <h2 className="mt-2 font-serif text-4xl font-bold">Featured Projects</h2>
          </div>
          <Link
            href="/projects"
            className="hidden font-semibold underline-offset-4 hover:underline hover:decoration-accent hover:decoration-2 sm:block"
          >
            All projects →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <Link
          href="/projects"
          className="mt-8 block rounded-full border-2 border-accent py-3 text-center font-semibold transition-colors hover:bg-accent hover:text-white sm:hidden"
        >
          All projects →
        </Link>
      </section>

      {/* CTA */}
      <section className="mt-24 rounded-3xl bg-secondary px-8 py-14 text-center">
        <h2 className="font-serif text-3xl font-bold sm:text-4xl">Let&apos;s build something together</h2>
        <p className="mx-auto mt-4 max-w-xl text-ink-soft">
          I&apos;m open to new opportunities and collaborations. I&apos;d love to hear from you.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-semibold text-ink transition hover:bg-accent/75"
        >
          Contact me
        </Link>
      </section>
    </>
  );
}
