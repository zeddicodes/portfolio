import { AnimatedSection } from "@/components/animatedSection";
import { ContactInfo } from "@/components/contact-info";
import { ContactForm } from "@/components/form/contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Odugu Emmanuel Chinagorom at Zeddicodes for project inquiries or collaboration.",
};

export default function ContactPage() {
  return (
    <div className="container space-y-8 py-8 sm:space-y-10 sm:py-12 md:py-20">
      <AnimatedSection
        animation="fade"
        className="flex flex-col items-center space-y-4 text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <span
            className="h-1.5 w-1.5 rounded-full bg-primary"
            aria-hidden="true"
          />
          Contact
        </span>
        <h1 className="text-4xl tracking-tight sm:text-5xl md:text-6xl">
          Get in Touch
        </h1>
        <p className="max-w-[640px] text-muted-foreground md:text-lg">
          Have a project in mind or want to discuss a collaboration? Send a
          message and I&apos;ll get back to you.
        </p>
      </AnimatedSection>

      <div className="mt-6 grid gap-6 md:mt-10 md:grid-cols-2 md:gap-12">
        <AnimatedSection animation="slide" delay={0.1}>
          <ContactInfo />
        </AnimatedSection>
        <AnimatedSection animation="slide" delay={0.2}>
          <ContactForm />
        </AnimatedSection>
      </div>
    </div>
  );
}
