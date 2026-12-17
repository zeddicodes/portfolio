import {
  Cloud,
  Code,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Package,
  PenTool,
  Server,
  Smartphone,
  Terminal,
  type LucideIcon,
} from "lucide-react";

interface Skill {
  name: string;
  icon: LucideIcon;
}

interface SkillCategory {
  label: string;
  skills: Skill[];
}

/**
 * Only technologies that appear in real projects (Ekwe, Color Cookies,
 * WebTracker, Brailer, HydraShare, IP Locator, NexFilms and real-estate).
 */
export const skillCategories: Record<string, SkillCategory> = {
  frontend: {
    label: "Frontend",
    skills: [
      { name: "React", icon: Code },
      { name: "Next.js", icon: Globe },
      { name: "TypeScript", icon: Code },
      { name: "Tailwind CSS", icon: PenTool },
      { name: "Vite", icon: Layers },
      { name: "HTML/CSS", icon: Code },
    ],
  },
  mobile: {
    label: "Mobile",
    skills: [
      { name: "React Native", icon: Smartphone },
      { name: "Expo", icon: Smartphone },
      { name: "Flutter", icon: Smartphone },
      { name: "Dart", icon: Code },
    ],
  },
  backend: {
    label: "Backend",
    skills: [
      { name: "Go", icon: Server },
      { name: "Rust", icon: Cpu },
      { name: "Python", icon: Terminal },
      { name: "Django", icon: Server },
      { name: "Hono", icon: Cloud },
      { name: "Cloudflare Workers", icon: Cloud },
      { name: "REST APIs", icon: Server },
    ],
  },
  tools: {
    label: "Data & Tools",
    skills: [
      { name: "PostgreSQL", icon: Database },
      { name: "Supabase", icon: Database },
      { name: "SQLite", icon: Database },
      { name: "Drizzle ORM", icon: Database },
      { name: "Prisma", icon: Database },
      { name: "Docker", icon: Package },
      { name: "Git", icon: GitBranch },
      { name: "CI/CD", icon: Layers },
    ],
  },
};
