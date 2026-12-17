"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AnimatedText } from "./animatedText";
import { AnimatedSection } from "./animatedSection";

export function ContactCta() {
  return (
    <AnimatedSection
      animation="slide"
      className="border-t border-border/70 bg-muted py-12 sm:py-16 md:py-20"
    >
      <div className="container">
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <AnimatedText
            id="cta-heading"
            text="Have a project in mind?"
            as="h2"
            className="text-3xl tracking-tight sm:text-4xl md:text-5xl"
          />
          <p className="slide-up text-base text-muted-foreground sm:text-lg md:text-xl">
            Tell me what you&apos;re building. I&apos;ll reply with honest
            thoughts on scope, stack and timeline.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.45 }}
          >
            <Button size="lg" className="hover-lift" asChild>
              <Link href="/contact">Start a conversation</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
