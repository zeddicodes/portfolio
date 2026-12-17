import type React from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/toaster";
import { PageTransition } from "@/components/pageTransition";
import { AnimatedBackground } from "@/components/animatedBackground";
import { EnhancedScrollProgress } from "@/components/enhancedScrollProgress";

const sans = localFont({
  src: [
    {
      path: "./fonts/NotoSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/NotoSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

const display = localFont({
  src: "./fonts/ArchivoBlack-Regular.ttf",
  weight: "400",
  variable: "--font-heading",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://porfolio-ochre-seven.vercel.app";

const description =
  "Zeddicodes is the software studio of Odugu Emmanuel Chinagorom — web, mobile and desktop products built with React Native, Next.js, Go, Rust and Python.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F2EBE0" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0E10" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zeddicodes — Web, mobile & desktop software",
    template: "%s | Zeddicodes",
  },
  description,
  keywords: [
    "Zeddicodes",
    "Odugu Emmanuel Chinagorom",
    "full-stack developer",
    "React Native",
    "Next.js",
    "Go",
    "Rust",
    "Python",
    "software studio Nigeria",
    "portfolio",
  ],
  authors: [{ name: "Odugu Emmanuel Chinagorom" }],
  creator: "Odugu Emmanuel Chinagorom",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Zeddicodes — Web, mobile & desktop software",
    description,
    siteName: "Zeddicodes",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Zeddicodes — web, mobile & desktop software that ships.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@nexGenCodes",
    title: "Zeddicodes — Web, mobile & desktop software",
    description,
    images: ["/og.png"],
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <body className={`${sans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          storageKey="zeddicodes-theme"
        >
          <div className="relative flex min-h-screen flex-col">
            <EnhancedScrollProgress />
            <AnimatedBackground />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground"
            >
              Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <Toaster />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
