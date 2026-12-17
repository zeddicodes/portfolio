"use client";

import { Project, projects as allProjects } from "@/constants/projectData";
import { ProjectFilter } from "./projectfilter";
import { ProjectCard } from "./card/project";
import { useState } from "react";

export default function ProjectsPageClient() {
  const [filteredProjects, setFilteredProjects] =
    useState<Project[]>(allProjects);

  return (
    <div className="container space-y-8 py-12 md:py-20">
      <div className="flex flex-col items-center space-y-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <span
            className="h-1.5 w-1.5 rounded-full bg-primary"
            aria-hidden="true"
          />
          Portfolio
        </span>
        <h1 className="text-4xl tracking-tight sm:text-5xl md:text-6xl">
          Projects
        </h1>
        <p className="max-w-[680px] text-muted-foreground md:text-lg">
          Real projects I&apos;ve built — apps, tools and experiments across
          web, mobile and backend.
        </p>
      </div>

      <ProjectFilter onFilterChange={setFilteredProjects} />

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <h3 className="text-xl font-medium">No projects found</h3>
          <p className="mt-2 text-muted-foreground">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
}
