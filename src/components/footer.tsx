import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import socials from "@/constants/socials";

export function Footer() {
  return (
    <footer
      className="border-t border-border/80 py-6 sm:py-8 md:py-12"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <BrandLogo />
          <p className="text-xs sm:text-sm text-muted-foreground text-center md:text-left">
            Web, mobile & desktop software that ships.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2">
          <div className="flex gap-3 sm:gap-4">
            {socials.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name} Profile`}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full p-1.5 sm:p-2 hover:bg-muted transition-colors"
              >
                <social.icon className="h-4 w-4 sm:h-5 sm:w-5 text-foreground hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Zeddicodes. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
