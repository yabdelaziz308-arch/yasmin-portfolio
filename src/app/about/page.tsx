import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About Me" };

const facts = [
  { label: "Location", value: site.location },
  { label: "Focus", value: "AI products & full-stack apps" },
  { label: "Email", value: site.email },
];

export default function AboutPage() {
  return (
    <>
      <SectionHeading eyebrow="Get to know me" title="About Me" />

      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
          <p>
            Hi! I&apos;m <strong className="text-ink">{site.name}</strong>, an AI builder, AI product
            designer and full-stack developer who enjoys turning ideas into clean, useful products.
          </p>
          <p>
            I love the moment where good design and solid engineering meet. I care about the small
            details — readable typography, smooth interactions and code that&apos;s easy for the next
            person to understand.
          </p>
          <p>
            When I&apos;m not coding, I&apos;m learning something new, exploring design inspiration, or
            working on side projects.
          </p>
          <Link
            href="/projects"
            className="inline-block rounded-full bg-accent px-7 py-3 text-base font-semibold text-ink transition hover:bg-accent-hover"
          >
            See my projects →
          </Link>
        </div>

        <aside className="h-fit rounded-2xl bg-secondary p-6 shadow-sm">
          <h2 className="font-serif text-xl font-semibold">Quick facts</h2>
          <dl className="mt-4 divide-y divide-primary">
            {facts.map((f) => (
              <div key={f.label} className="flex justify-between gap-4 py-3 text-sm">
                <dt className="font-semibold">{f.label}</dt>
                <dd className="text-right text-ink-soft">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </>
  );
}
