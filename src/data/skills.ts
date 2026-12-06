export type SkillLevel = "Advanced" | "Intermediate" | "Learning";

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
}

// Grouped to match the title "AI Builder | AI Product Designer | Full-Stack Developer".
// Every group and skill is shown in the Home page's "What I Do" section.
// (Levels are kept for reference; they are not displayed.)
export const skillGroups: SkillGroup[] = [
  {
    category: "AI Builder",
    skills: [
      { name: "Prompt Engineering", level: "Advanced" },
      { name: "LLM APIs (Claude, OpenAI)", level: "Intermediate" },
      { name: "AI Agents & Tool Use", level: "Intermediate" },
      { name: "AI-Assisted Coding", level: "Advanced" },
      { name: "RAG & Embeddings", level: "Learning" },
      { name: "Automation Workflows", level: "Intermediate" },
    ],
  },
  {
    category: "AI Product Designer",
    skills: [
      { name: "AI UX Design", level: "Advanced" },
      { name: "Figma", level: "Intermediate" },
      { name: "Prototyping", level: "Advanced" },
      { name: "User Research", level: "Intermediate" },
      { name: "Conversational UI", level: "Intermediate" },
      { name: "Design Systems", level: "Intermediate" },
    ],
  },
  {
    category: "Full-Stack",
    skills: [
      { name: "Python", level: "Intermediate" },
      { name: "JavaScript", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "React", level: "Advanced" },
      { name: "Next.js", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "Electron", level: "Intermediate" },
      { name: "Node.js & REST APIs", level: "Intermediate" },
    ],
  },
  {
    category: "Tools & Workflow",
    skills: [
      { name: "Git & GitHub", level: "Advanced" },
      { name: "VS Code", level: "Advanced" },
      { name: "Vercel", level: "Intermediate" },
    ],
  },
];
