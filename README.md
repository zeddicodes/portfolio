# Zeddicodes Portfolio

Portfolio and project showcase for **Odugu Emmanuel Chinagorom** — full-stack engineer and founder of [Zeddicodes](https://github.com/zeddicodes).

**Live:** [porfolio-ochre-seven.vercel.app](https://porfolio-ochre-seven.vercel.app/)

Built with Next.js 15, React 19, Tailwind CSS and Framer Motion.

## What's inside

- Branded hero, stack and selected-project sections
- Project list with category filters and search
- About page with journey timeline and an honest stack list
- Projects and contact pages
- Light/dark theming via `next-themes` with the Zeddicodes ink, bone and gold palette
- Local Archivo Black (display) and Noto Sans (body) fonts
- Motion and scroll effects with Framer Motion
- Contact form with React Hook Form + Zod validation that opens the visitor's email app with a pre-filled message
- Radix UI primitives (tabs, toast, label, slot)

## Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS, `tailwindcss-animate`, `clsx`, `tailwind-merge` |
| UI | Radix UI, Lucide icons, shadcn-style components |
| Motion | Framer Motion |
| Forms | React Hook Form, Zod |

## Brand

| Token | Value |
| --- | --- |
| Ink | `#0E0E10` |
| Bone | `#F2EBE0` |
| Gold | `#C9A227` |
| Gold / light | `#8A6A12` |
| Surface | `#17171A` |
| Line | `#2A2A2E` |
| Muted | `#8C8578` |

Brand marks, wordmarks, font files and the Open Graph image live in `public/brand`, `public/og.png` and `src/app/fonts`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home — hero, stack, selected projects, contact CTA |
| `/about` | Bio, journey timeline and stack |
| `/projects` | All projects with filters and search |
| `/contact` | Contact details and email form |

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
npm run lint
```

## Structure

```
src/
  app/            routes, layout, metadata, local fonts, global styles
  components/     sections, cards, timeline and motion components
  components/ui/  shadcn-style primitives
  constants/      projects, skills, timeline, contacts and socials
  hooks/          shared hooks
  lib/            utilities
public/
  brand/          Zeddicodes marks and wordmarks
  projects/       project cover images
```

## Contact

- GitHub: [@zeddicodes](https://github.com/zeddicodes)
- LinkedIn: [odugu-chinagorom](https://www.linkedin.com/in/odugu-chinagorom)
- X: [@zeddicodes](https://x.com/zeddicodes)
- Instagram: [@zeddicodes](https://instagram.com/zeddicodes)
- Email: [emmanuelforchinagorom@gmail.com](mailto:emmanuelforchinagorom@gmail.com)
