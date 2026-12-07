import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const apps = projects.filter((p) => !p.thisSite);
  const thisSite = projects.find((p) => p.thisSite);

  return (
    <>
      <SectionHeading
        title="Projects"
        description="A selection of things I've designed and built. Click any project to see the details."
      />

      <h2 className="sr-only">All projects</h2>
      {/* an odd last card spans both columns on tablets instead of sitting alone */}
      <div className="grid gap-6 md:grid-cols-2 md:*:last:odd:col-span-2 lg:grid-cols-3 lg:*:last:odd:col-span-1">
        {apps.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      {thisSite && (
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-baseline sm:gap-8">
          <h2 className="shrink-0 font-serif text-lg font-semibold">About this site</h2>
          <p className="max-w-[38rem] text-ink-soft">
            {thisSite.summary}{" "}
            <Link
              href={`/projects/${thisSite.slug}`}
              className="font-semibold whitespace-nowrap text-ink underline-offset-4 hover:underline hover:decoration-glow"
            >
              How it&apos;s built →
            </Link>
          </p>
        </div>
      )}

      <section className="mt-20 flex flex-col gap-6 rounded-3xl bg-secondary px-8 py-10 sm:px-10 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">Have a project in mind?</h2>
          <p className="mt-2 text-ink-soft">Tell me about it and I&apos;ll get back to you.</p>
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
