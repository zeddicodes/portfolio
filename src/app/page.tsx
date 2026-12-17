import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/section/hero";
import { AnimatedText } from "@/components/animatedText";
import { SkillsSection } from "@/components/section/skill";
import { AnimatedSection } from "@/components/animatedSection";
import { ProjectsShowcase } from "@/components/showcase";
import { ContactCta } from "@/components/contact-cta";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />

      <AnimatedSection animation="slide" className="container py-12 md:py-20">
        <div className="flex flex-col items-center space-y-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <span
              className="h-1.5 w-1.5 rounded-full bg-primary"
              aria-hidden="true"
            />
            Stack
          </span>
          <AnimatedText
            text="The stack I build with"
            as="h2"
            className="text-3xl tracking-tight sm:text-4xl md:text-5xl"
          />
          <p className="slide-up max-w-[680px] text-muted-foreground md:text-lg">
            Tools I use across web, mobile and backend — each one exercised in
            projects you can browse here.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <SkillsSection />
        </div>

        <div className="mt-8 flex justify-center">
          <Button variant="outline" className="hover-lift" asChild>
            <Link href="/about">
              More About Me
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </AnimatedSection>

      <AnimatedSection
        animation="fade"
        className="border-y border-border/70 bg-muted py-12 md:py-20"
      >
        <div className="container">
          <div className="flex flex-col items-center space-y-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <span
                className="h-1.5 w-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              Featured Work
            </span>
            <AnimatedText
              text="Selected projects"
              as="h2"
              className="text-3xl tracking-tight sm:text-4xl md:text-5xl"
            />
            <p className="slide-up max-w-[680px] text-muted-foreground md:text-lg">
              A few things I&apos;ve designed, built and shipped — across web,
              mobile and backend.
            </p>
          </div>

          <div className="mt-8 sm:mt-10">
            <ProjectsShowcase />
          </div>

          <div className="mt-8 flex justify-center">
            <Button className="hover-lift" asChild>
              <Link href="/projects">
                View All Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      <ContactCta />
    </div>
  );
}
