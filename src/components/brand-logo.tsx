import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

function BrandMark({ priority = false }: { priority?: boolean }) {
  return (
    <span className="relative h-8 w-8 shrink-0 sm:h-9 sm:w-9" aria-hidden="true">
      <Image
        src="/brand/mark-onlight.png"
        alt=""
        fill
        sizes="36px"
        className="object-contain dark:hidden"
        priority={priority}
      />
      <Image
        src="/brand/mark-onink.png"
        alt=""
        fill
        sizes="36px"
        className="hidden object-contain dark:block"
        priority={priority}
      />
    </span>
  );
}

function BrandWordmark({ priority = false }: { priority?: boolean }) {
  return (
    <span
      className="relative h-6 w-[102px] shrink-0 sm:h-7 sm:w-[119px]"
      aria-hidden="true"
    >
      <Image
        src="/brand/wordmark-onlight.png"
        alt=""
        fill
        sizes="119px"
        className="object-contain object-left dark:hidden"
        priority={priority}
      />
      <Image
        src="/brand/wordmark-onink.png"
        alt=""
        fill
        sizes="119px"
        className="hidden object-contain object-left dark:block"
        priority={priority}
      />
    </span>
  );
}

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Zeddicodes — home"
      className={cn("inline-flex items-center gap-2.5 group", className)}
    >
      <BrandMark priority={priority} />
      <BrandWordmark priority={priority} />
    </Link>
  );
}
