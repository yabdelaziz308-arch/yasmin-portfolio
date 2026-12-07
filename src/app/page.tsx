import Link from "next/link";
import LeadProject from "@/components/LeadProject";
import NeonHero from "@/components/NeonHero";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const lead = featured.find((p) => p.lead) ?? featured[0];
  const others = featured.filter((p) => p !== lead);

  return (
    <>
      {/* Hero */}
      <NeonHero />

      {/* Skills: every group from src/data/skills.ts, one column each */}
      <section className="mt-16 rounded-2xl bg-secondary p-6 sm:p-10">
        <h2 className="font-serif text-3xl font-bold sm:text-4xl">What I Do</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="eyebrow border-b border-white/10 pb-3">{group.category}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <li
                    key={s.name}
                    className="rounded-full bg-primary px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-accent/25"
                  >
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="mt-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-4xl font-bold">Featured Projects</h2>
          </div>
          <Link
            href="/projects"
            className="hidden font-semibold underline-offset-4 hover:underline hover:decoration-glow hover:decoration-2 sm:block"
          >
            All projects →
          </Link>
        </div>
        {lead && <LeadProject project={lead} />}
        {others.length > 0 && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        )}
        <Link
          href="/projects"
          className="mt-8 block rounded-full border border-white/15 bg-white/5 py-3 text-center font-semibold transition-colors hover:border-glow/60 hover:bg-accent/20 sm:hidden"
        >
          All projects →
        </Link>
      </section>

      {/* CTA */}
      <section className="mt-24 flex flex-col gap-8 rounded-3xl bg-secondary px-8 py-10 sm:px-10 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-serif text-3xl font-bold">Let&apos;s build something together</h2>
          <p className="mt-3 max-w-xl text-ink-soft">
            I&apos;m open to new opportunities and collaborations. I&apos;d love to hear from you.
          </p>
        </div>
        <Link
          href="/contact"
          className="shrink-0 self-start rounded-full bg-accent px-7 py-3 font-semibold text-ink transition hover:bg-accent-hover md:self-auto"
        >
          Contact me →
        </Link>
      </section>
    </>
  );
}
