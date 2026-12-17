"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { skillCategories } from "@/constants/skill";

export function SkillsSection() {
  return (
    <Tabs defaultValue="frontend" className="w-full">
      <div className="flex justify-center overflow-x-auto pb-2">
        <TabsList
          className="grid h-auto w-full max-w-xl grid-cols-2 gap-1 border border-border/70 bg-card/70 p-1.5 sm:grid-cols-4"
          aria-label="Skill categories"
        >
          {Object.entries(skillCategories).map(([category, { label }]) => (
            <TabsTrigger
              key={category}
              value={category}
              className="whitespace-nowrap py-2 text-xs data-[state=active]:bg-background data-[state=active]:text-foreground sm:text-sm"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {Object.entries(skillCategories).map(([category, { skills }]) => (
        <TabsContent key={category} value={category} className="mt-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-3 rounded-lg border border-border/70 bg-card/80 p-3 transition-colors hover:border-primary/50 hover:bg-card sm:p-4"
              >
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10"
                  aria-hidden="true"
                >
                  <skill.icon className="h-4 w-4 text-primary" />
                </div>
                <h3 className="text-xs font-medium sm:text-sm">
                  {skill.name}
                </h3>
              </div>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
