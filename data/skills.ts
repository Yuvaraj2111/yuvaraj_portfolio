import type { SkillGroup } from "@/types";

const s = (...names: string[]) => names.map((name) => ({ name }));

/** Same groups and order as the Technical Skills block on the resume. */
export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "layout",
    blurb: "Interfaces for dashboards, internal tools and product sites.",
    skills: s("React", "React Native", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "PrimeReact"),
  },
  {
    title: "Backend & Data",
    icon: "server",
    blurb: "APIs, services and the data behind them.",
    skills: s("Python", "FastAPI", "Django REST Framework", "REST APIs", "Node.js fundamentals", "MongoDB", "SQLite", "SQL"),
  },
  {
    title: "Automation & CI/CD",
    icon: "workflow",
    blurb: "Execution pipelines for regulated medical software.",
    skills: s("Jenkins", "Python automation", "Ruby", "Test automation frameworks", "TestRail", "HDF5", "Git"),
  },
  {
    title: "Tools",
    icon: "wrench",
    blurb: "Day-to-day engineering kit.",
    skills: s("GitHub", "JIRA", "P4V", "Docker", "VS Code", "MongoDB Compass"),
  },
];
