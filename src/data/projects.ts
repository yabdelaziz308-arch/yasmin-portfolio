// Add, remove or edit projects here. Each `slug` becomes a page at /projects/<slug>.
// Content below is based on the code in each GitHub repository.

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  tech: string[];
  features: string[];
  year: string;
  /** Short label shown on cards, e.g. "Desktop app · Productivity" */
  category: string;
  featured?: boolean;
  /** The one featured project shown large on the Home page (move this flag to change it) */
  lead?: boolean;
  /** This website: shown as a short note under the project grid instead of a full card */
  thisSite?: boolean;
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "e-reader",
    title: "E-Reader — My Digital Library",
    summary:
      "A desktop e-book app for building a personal library, reading comfortably and downloading books as text files.",
    description: [
      "E-Reader is a desktop application that turns a simple library into a calm reading space. Users browse their book collection, add new books with a title, author, description and full text, and open any book in a focused reading view.",
      "The reading view lets readers adjust the text size to suit them, and any book can be downloaded as a plain-text file. The app is built with React and Vite and wrapped in Electron so it runs as a native desktop app, with installers configured for Windows and Linux.",
    ],
    tech: ["React", "Vite", "Electron", "JavaScript", "CSS", "electron-builder"],
    features: [
      "Library dashboard listing every book with its author and description",
      "Form to add new e-books to the library",
      "Distraction-free reading view with A− / A+ text-size controls",
      "Download any book as a .txt file",
      "Packaged as a desktop app (Windows, Linux AppImage and .deb)",
    ],
    year: "2026",
    category: "Desktop app · Reading",
    featured: true,
    lead: true,
    repoUrl: "https://github.com/yabdelaziz308-arch/e-reader-app",
  },
  {
    slug: "focus-timer",
    title: "FocusTimer",
    summary:
      "A Pomodoro desktop app that pairs 25/5-minute focus sessions with a task tracker and native notifications.",
    description: [
      "FocusTimer is a small, focused desktop companion for deep work. It runs the Pomodoro technique: 25-minute work sessions followed by 5-minute breaks, switching automatically between the two.",
      "A built-in task tracker lets users list what they're working on, pick the active task and tick tasks off as they go. When a session ends, the app sends a native desktop notification, and closing the window tucks it into the system tray so the timer keeps running in the background. App state is managed with Zustand.",
    ],
    tech: ["React", "Electron", "Zustand", "Vite", "JavaScript", "electron-builder"],
    features: [
      "25-minute work / 5-minute break cycle with start, pause and reset",
      "Task tracker: add, complete, delete and highlight the active task",
      "Native desktop notifications when a session ends (Electron IPC)",
      "Minimises to the system tray instead of quitting",
      "Packaged for Linux (AppImage and .deb)",
    ],
    year: "2026",
    category: "Desktop app · Productivity",
    featured: true,
    repoUrl: "https://github.com/yabdelaziz308-arch/focus-timer-app",
  },
  {
    slug: "speedpulse",
    title: "SpeedPulse",
    summary:
      "A desktop internet speed-test dashboard with a live throughput chart and download, upload, ping and jitter results.",
    description: [
      "SpeedPulse is a desktop speed-test dashboard designed to make network results easy to read at a glance. One button launches a test, a live line chart plots throughput second by second, and the results appear as clear cards for download, upload, ping and jitter.",
      "The interface is built with React 19, Tailwind CSS and Recharts, with Lucide icons, and runs as a desktop app through Electron. The current version demonstrates the full test flow with simulated measurements; connecting it to a real speed-test engine is the next step.",
    ],
    tech: ["React 19", "Tailwind CSS", "Recharts", "Lucide", "Electron", "Vite"],
    features: [
      "One-click test with live progress status",
      "Real-time line chart of throughput (Mbps)",
      "Result cards for download, upload, ping and jitter",
      "Detects and shows the user's operating system",
      "Packaged as a Linux AppImage with custom app icons",
    ],
    year: "2026",
    category: "Desktop app · Network tools",
    featured: true,
    repoUrl: "https://github.com/yabdelaziz308-arch/speed-test-app",
  },
  {
    slug: "portfolio-site",
    title: "Personal Portfolio",
    summary:
      "This website, designed and built end to end: a neon-sign hero, statically generated pages and content driven by typed data files.",
    description: [
      "My personal portfolio, designed around a dark navy, blue and light blue palette, with an animated neon hero and floating particles.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "Animated neon-sign hero and floating-particle background",
      "Statically generated pages",
      "Content driven by typed data files",
      "Responsive navigation",
    ],
    year: "2026",
    category: "Website · Personal brand",
    thisSite: true,
    repoUrl: "https://github.com/yabdelaziz308-arch/yasmin-portfolio",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
