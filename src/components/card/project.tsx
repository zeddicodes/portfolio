"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Project } from "@/constants/projectData";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="h-full"
    >
      <Card className="group flex h-full flex-col overflow-hidden border-border/70 bg-card/80 transition-colors hover:border-primary/40">
        <div className="relative h-44 overflow-hidden border-b border-border/70 sm:h-48">
          <Image
            src={project.image}
            alt={`${project.title} project cover`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <CardContent className="flex-1 p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="border-border/80 bg-background/50 px-2.5 py-0.5 font-medium text-muted-foreground"
              >
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 3 && (
              <Badge
                variant="outline"
                className="border-border/80 bg-background/50 px-2.5 py-0.5 font-medium text-muted-foreground"
              >
                +{project.technologies.length - 3}
                <span className="sr-only"> more technologies</span>
              </Badge>
            )}
          </div>
          <h3 className="animated-underline text-lg font-semibold sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {project.description}
          </p>
        </CardContent>
        <CardFooter className="flex items-center justify-between gap-2 border-t border-border/70 bg-background/30 px-4 py-3 sm:px-5">
          {project.demoUrl && (
            <Button variant="ghost" size="sm" asChild>
              <Link
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Demo
              </Link>
            </Button>
          )}
          {project.githubUrl && (
            <Button variant="ghost" size="sm" asChild className="ml-auto">
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code`}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Code
              </Link>
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
