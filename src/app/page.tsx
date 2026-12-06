import Link from "next/link";
import NeonHero from "@/components/NeonHero";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const topSkills = skillGroups.flatMap((g) => g.skills).slice(0, 8);

  return (
    <>
      {/* Hero */}
      <NeonHero />

      {/* Skills strip */}
      <section className="mt-16 rounded-2xl bg-secondary p-6">
        <ul className="flex flex-wrap justify-center gap-3">
          {topSkills.map((s) => (
            <li key={s.name} className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium">
              {s.name}
            </li>
          ))}
        </ul>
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
      </section>

      {/* CTA */}
      <section className="mt-24 rounded-3xl bg-secondary px-8 py-14 text-center">
        <h2 className="font-serif text-3xl font-bold sm:text-4xl">Let&apos;s build something together</h2>
        <p className="mx-auto mt-4 max-w-xl text-ink-soft">
          I&apos;m open to new opportunities and collaborations. I&apos;d love to hear from you.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-semibold text-primary transition hover:bg-accent/75"
        >
          Contact me
        </Link>
      </section>
    </>
  );
}
