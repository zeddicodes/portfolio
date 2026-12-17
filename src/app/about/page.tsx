import Image from "next/image";
import type { Metadata } from "next";
import { Timeline } from "@/components/timeline";
import { AnimatedSection } from "@/components/animatedSection";
import { StackList } from "@/components/stack-list";

export const metadata: Metadata = {
  title: "About",
  description:
    "Odugu Emmanuel Chinagorom — full-stack engineer in Nigeria and founder of Zeddicodes.",
};

export default function AboutPage() {
  return (
    <div className="container space-y-10 py-8 sm:space-y-14 sm:py-12 md:space-y-20 md:py-16 lg:py-24">
      <AnimatedSection
        animation="fade"
        className="grid items-center gap-6 sm:gap-8 md:grid-cols-2 md:gap-12"
      >
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <span
              className="h-1.5 w-1.5 rounded-full bg-primary"
              aria-hidden="true"
            />
            Zeddicodes
          </span>
          <h1>About</h1>
          <p className="text-base text-muted-foreground md:text-lg">
            I&apos;m a full-stack engineer based in Nigeria and the founder of
            Zeddicodes, a software studio building web, mobile and desktop
            products for clients and our own projects.
          </p>
          <p className="text-muted-foreground">
            My work spans the whole stack: React and Next.js interfaces, React
            Native apps, Go and Rust services, and Python and Django backends. I
            care about performance, accessibility and shipping software that is
            actually finished.
          </p>
        </div>
        <div className="relative h-[280px] overflow-hidden rounded-2xl border border-border/70 bg-[#0E0E10] sm:h-[340px] md:h-[400px]">
          <Image
            src="/zeddicodes-tile.png"
            alt="Zeddicodes mark — a bone Z with a gold lightning bolt"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-4"
            priority
          />
        </div>
      </AnimatedSection>

      <AnimatedSection
        animation="slide"
        delay={0.1}
        className="space-y-6 sm:space-y-8"
      >
        <h2 className="text-center text-3xl tracking-tight sm:text-4xl">
          Journey so far
        </h2>
        <Timeline />
      </AnimatedSection>

      <AnimatedSection
        animation="slide"
        delay={0.2}
        className="space-y-6 sm:space-y-8"
      >
        <div className="space-y-3 text-center">
          <h2 className="text-3xl tracking-tight sm:text-4xl">Stack</h2>
          <p className="mx-auto max-w-[640px] text-muted-foreground md:text-lg">
            Technologies I&apos;ve worked with in shipped projects — no
            percentage bars, just tools I&apos;ve actually used.
          </p>
        </div>
        <StackList />
      </AnimatedSection>
    </div>
  );
}
