import { Card, CardContent } from "@/components/ui/card";
import { skillCategories } from "@/constants/skill";

export function StackList() {
  return (
    <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
      {Object.entries(skillCategories).map(([key, category]) => (
        <Card key={key} className="border-border/70 bg-card/80">
          <CardContent className="p-5 sm:p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {category.label}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/50 px-3 py-1 text-xs font-medium sm:text-sm"
                >
                  <skill.icon
                    className="h-3.5 w-3.5 text-primary"
                    aria-hidden="true"
                  />
                  {skill.name}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
