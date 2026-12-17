import ProjectsPageClient from "@/components/projectsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Zeddicodes — web, mobile and backend work built by Odugu Emmanuel Chinagorom.",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
