export type ProjectCategory = "web" | "mobile" | "backend";

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  categories: ProjectCategory[];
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
    categories: ["mobile"],
    demoUrl: "https://ekwe.pages.dev",
    githubUrl: "https://github.com/zeddicodes/ekwe",
    featured: true,
  },
  {
    id: "color-cookie",
    title: "Color Cookies",
    description:
      "Colour palette generator and manager — create, preview and save palettes in a clean, fast interface built with React and Vite.",
    image: "/projects/color-cookie.png",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    categories: ["web"],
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
    categories: ["web", "backend"],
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
    categories: ["backend"],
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
    categories: ["mobile", "backend"],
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
    categories: ["web"],
    demoUrl: "https://euphonious-sable-affca9.netlify.app",
    githubUrl: "https://github.com/zeddicodes/ip-locator",
    featured: false,
  },
  {
    id: "nexfilms",
    title: "NexFilms",
    description:
      "Movie, series and animation discovery app built with Next.js, TypeScript, Prisma and Tailwind CSS.",
    image: "/projects/nexfilms.png",
    technologies: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS"],
    categories: ["web", "backend"],
    demoUrl: "https://nexfilms.vercel.app",
    githubUrl: "https://github.com/zeddicodes/nexfilms",
    featured: false,
  },
];
