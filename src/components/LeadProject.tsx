import Link from "next/link";
import type { Project } from "@/data/projects";

/**
 * The large lead project on the Home page. The title link stretches over the
 * whole card (so the card is clickable), while "Code" stays its own link to GitHub.
 */
export default function LeadProject({ project }: { project: Project }) {
  return (
    <article className="group relative grid gap-8 rounded-3xl border-2 border-transparent bg-secondary p-7 shadow-sm transition has-[a:focus-visible]:border-glow hover:border-accent hover:shadow-md sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <div className="flex flex-col">
        <h3 className="font-serif text-3xl font-bold sm:text-4xl">
          <Link
            href={`/projects/${project.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-3xl after:content-[''] group-hover:underline group-hover:decoration-glow"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm font-medium text-ink-soft">{project.category}</p>
        <p className="mt-5 max-w-xl text-lg text-ink-soft">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
          {project.tech.slice(0, 3).map((t) => (
            <li key={t} className="rounded-full bg-primary px-3 py-1 text-xs font-medium">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold lg:mt-auto lg:pt-8">
          <span aria-hidden>
            View details{" "}
            <span className="inline-block motion-safe:transition motion-safe:group-hover:translate-x-1">→</span>
          </span>
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 rounded text-glow underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-glow"
            >
              Code on GitHub <span aria-hidden>↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 pt-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
        <h4 className="font-serif text-lg font-semibold">What it does</h4>
        <ul className="mt-4 space-y-3 text-ink-soft">
          {project.features.slice(0, 4).map((f) => (
            <li key={f} className="flex gap-3">
              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-glow" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
