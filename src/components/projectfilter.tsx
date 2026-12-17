"use client";

import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  type Project,
  type ProjectCategory,
  projects,
} from "@/constants/projectData";

const categories: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
  { key: "backend", label: "Backend" },
];

interface ProjectFilterProps {
  onFilterChange?: (filteredProjects: Project[]) => void;
}

export function ProjectFilter({ onFilterChange }: ProjectFilterProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]["key"]>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return projects.filter((project) => {
      const categoryMatch =
        activeCategory === "all" ||
        project.categories.includes(activeCategory);

      const searchMatch =
        query === "" ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) =>
          tech.toLowerCase().includes(query)
        );

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, searchTerm]);

  useEffect(() => {
    onFilterChange?.(filteredProjects);
  }, [filteredProjects, onFilterChange]);

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          placeholder="Search projects..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search projects"
        />
      </div>

      <div className="flex flex-wrap gap-2 pb-2">
        {categories.map((category) => (
          <Button
            key={category.key}
            variant={activeCategory === category.key ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(category.key)}
            className="whitespace-nowrap text-xs sm:text-sm"
            aria-pressed={activeCategory === category.key}
          >
            {category.label}
          </Button>
        ))}
      </div>

      <p className="text-xs text-muted-foreground sm:text-sm">
        {filteredProjects.length === 0
          ? "No projects found."
          : `Showing ${filteredProjects.length} project${
              filteredProjects.length !== 1 ? "s" : ""
            }`}
      </p>
    </div>
  );
}
