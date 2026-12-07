import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-2xl border-2 border-transparent bg-secondary p-6 shadow-sm transition outline-none hover:border-accent hover:shadow-md focus-visible:border-glow motion-safe:hover:-translate-y-1"
    >
      <h3 className="font-serif text-2xl font-semibold group-hover:underline group-hover:decoration-glow">
        {project.title}
      </h3>
      <p className="mt-1.5 text-sm font-medium text-ink-soft">{project.category}</p>
      <p className="mt-4 flex-1 text-ink-soft">{project.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {/* the three main technologies; the full stack is on the project page */}
        {project.tech.slice(0, 3).map((t) => (
          <li key={t} className="rounded-full bg-primary px-3 py-1 text-xs font-medium">
            {t}
          </li>
        ))}
      </ul>
      <span className="mt-6 text-sm font-semibold">
        View details{" "}
        <span aria-hidden className="inline-block text-ink motion-safe:transition motion-safe:group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
