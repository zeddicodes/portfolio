export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "ekwe",
    title: "Ekwe",
    description:
      "Cross-platform voice translation app for Android and iOS — speak or type, translate across 31 languages, and share translated audio to any app.",
    image: "/projects/ekwe.png",
    technologies: ["React Native", "Expo", "TypeScript", "Cloudflare Workers"],
    demoUrl: "https://ekwe.pages.dev",
    githubUrl: "https://github.com/zeddicodes/ekwe",
    featured: true,
  },
  {
    id: "color-cookie",
    title: "Color Cookies",
    description:
      "Colour palette generator and manager — create, preview and save palettes in a clean, fast interface.",
    image: "/projects/color-cookie.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    demoUrl: "https://color-cookie-app.netlify.app",
    githubUrl: "https://github.com/zeddicodes/color-cookie",
    featured: true,
  },
  {
    id: "web-tracker",
    title: "WebTracker",
    description:
      "International logistics and shipment tracking platform with WhatsApp updates and AI-powered manifest parsing.",
    image: "/projects/web-tracker.png",
    technologies: ["Next.js", "Go", "PostgreSQL", "Supabase"],
    demoUrl: "https://web-tracker-iota.vercel.app",
    featured: true,
  },
  {
    id: "brailer",
    title: "Brailer",
    description:
      "A deterministic design compiler: semantic JSON in, verified SVG and PNG out — no browser, no Inkscape, no headless Chrome.",
    image: "/projects/brailer.png",
    technologies: ["Rust", "SVG", "CLI"],
    githubUrl: "https://github.com/zeddicodes/brailer",
    featured: false,
  },
  {
    id: "hydrashare",
    title: "HydraShare",
    description:
      "End-to-end encrypted peer-to-peer file sharing across devices on the same network, with QR/PIN pairing and SHA-256 verification.",
    image: "/projects/hydrashare.png",
    technologies: ["Rust", "Flutter", "AES-256-GCM"],
    githubUrl: "https://github.com/zeddicodes/hydrashare",
    featured: false,
  },
  {
    id: "ip-locator",
    title: "IP Locator",
    description:
      "IP geolocation lookup on an interactive map — search any IP address and fly to its location on OpenStreetMap, satellite or dark tiles.",
    image: "/projects/ip-locator.png",
    technologies: ["React", "TypeScript", "Vite", "Leaflet"],
    githubUrl: "https://github.com/zeddicodes/ip-locator",
    featured: false,
  },
  {
    id: "nexfilms",
    title: "NexFilms",
    description:
      "Movie, series and animation discovery app — front end built with Next.js, TypeScript and Tailwind CSS.",
    image: "/projects/nexfilms.png",
    technologies: ["Next.js", "TypeScript", "Prisma", "NextAuth"],
    demoUrl: "https://nexfilms.vercel.app",
    githubUrl: "https://github.com/zeddicodes/nexfilms",
    featured: false,
  },
];
