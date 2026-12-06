import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups, type SkillLevel } from "@/data/skills";

export const metadata: Metadata = { title: "Technical Skills" };

const levelWidth: Record<SkillLevel, string> = {
  Advanced: "w-full",
  Intermediate: "w-2/3",
  Learning: "w-1/3",
};

export default function SkillsPage() {
  return (
    <>
      <SectionHeading
        eyebrow="What I work with"
        title="Technical Skills"
        description="How I design and build AI-powered products, from the first prompt and prototype to a working app."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <section key={group.category} className="rounded-2xl bg-secondary p-6 shadow-sm">
            <h2 className="font-serif text-2xl font-semibold">{group.category}</h2>
            <ul className="mt-6 space-y-5">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-ink-soft">{skill.level}</span>
                  </div>
                  <div className="h-2 rounded-full bg-primary">
                    <div className={`h-2 rounded-full bg-accent ${levelWidth[skill.level]}`} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
