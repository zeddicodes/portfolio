export interface TimelineItem {
  period: string;
  title: string;
  company: string;
  description: string;
}

export const timeline: TimelineItem[] = [
  {
    period: "2026 — Now",
    title: "Founder",
    company: "Zeddicodes",
    description:
      "Running a software studio building web, mobile and desktop products for clients and our own projects — from first sketch to deployed and maintained.",
  },
  {
    period: "2025 — 2026",
    title: "Product engineering",
    company: "Ekwe · Color Cookies · Brailer",
    description:
      "Built and shipped a voice translation app for Android and iOS, a colour palette tool, and a deterministic design compiler in Rust.",
  },
  {
    period: "2022",
    title: "IP Locator",
    company: "Personal project",
    description:
      "Built a React and Leaflet app that looks up any IP address and pinpoints it on an interactive map with multiple basemaps.",
  },
  {
    period: "2020",
    title: "Started on GitHub",
    company: "Open source",
    description:
      "Created my GitHub account and began building and publishing projects in public, learning across web, mobile and backend.",
  },
];
