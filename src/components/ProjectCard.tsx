import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-2xl border-2 border-transparent bg-secondary p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent hover:shadow-md"
    >
      <div className="mb-4 flex items-center justify-between text-xs font-medium text-ink-soft">
        <span>{project.year}</span>
        <span className="rounded-full bg-primary px-2.5 py-1">{project.category}</span>
      </div>
      <h3 className="font-serif text-2xl font-semibold group-hover:underline group-hover:decoration-accent">
        {project.title}
      </h3>
      <p className="mt-3 flex-1 text-ink-soft">{project.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <li key={t} className="rounded-full bg-primary px-3 py-1 text-xs font-medium">
            {t}
          </li>
        ))}
      </ul>
      <span className="mt-6 text-sm font-semibold">
        View details{" "}
        <span aria-hidden className="inline-block text-ink transition group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
