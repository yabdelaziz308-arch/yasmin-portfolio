import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectDetailsPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <Link href="/projects" className="text-sm font-semibold text-ink-soft hover:text-ink">
        ← Back to projects
      </Link>

      <header className="hero-panel relative isolate mt-6 overflow-hidden rounded-3xl px-8 py-12 sm:px-12">
        <p className="eyebrow">
          {project.year} · {project.category}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-lg">{project.summary}</p>
        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-8 flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-6 py-2.5 font-semibold text-ink transition hover:bg-accent-hover"
              >
                Live demo ↗
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-glow/50 px-6 py-2.5 font-semibold transition hover:border-glow hover:bg-accent/20"
              >
                Source on GitHub ↗
              </a>
            )}
          </div>
        )}
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <section>
          <h2 className="font-serif text-2xl font-bold">Overview</h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-soft">
            {project.description.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <h2 className="mt-10 font-serif text-2xl font-bold">Key Features</h2>
          <ul className="mt-4 space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-ink-soft">
                <svg aria-hidden viewBox="0 0 20 20" fill="none" className="mt-1 h-4 w-4 shrink-0 text-glow"><path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {f}
              </li>
            ))}
          </ul>
        </section>

        <aside className="h-fit rounded-2xl bg-secondary p-6 shadow-sm">
          <h2 className="font-serif text-xl font-semibold">Tech stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full bg-primary px-3 py-1 text-sm font-medium">
                {t}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {next && next.slug !== project.slug && (
        <div className="mt-16 border-t-2 border-secondary pt-8 text-right">
          <p className="text-sm text-ink-soft">Next project</p>
          <Link
            href={`/projects/${next.slug}`}
            className="font-serif text-2xl font-semibold underline-offset-4 hover:underline hover:decoration-glow"
          >
            {next.title} →
          </Link>
        </div>
      )}
    </article>
  );
}
