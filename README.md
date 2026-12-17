# Portfolio

Personal portfolio and project showcase for **Odugu Emmanuel Chinagorom** — full-stack engineer and founder of [Zeddicodes](https://github.com/zeddi-codes).

**Live:** [porfolio-ochre-seven.vercel.app](https://porfolio-ochre-seven.vercel.app/)

Built with Next.js 15, React 19, Tailwind CSS, Framer Motion and Three.js.

## What's inside

- Animated hero, skills and project sections
- Project showcase with filtering
- About, projects and contact pages
- Light/dark theming via `next-themes`
- Motion and scroll effects with Framer Motion
- Three.js background scene
- Contact form with React Hook Form + Zod validation
- Radix UI primitives (tabs, select, toast, dropdown, label)

## Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS, `tailwindcss-animate`, `clsx`, `tailwind-merge` |
| UI | Radix UI, Lucide icons, shadcn-style components |
| Motion | Framer Motion, Three.js |
| Forms | React Hook Form, Zod |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home — hero, skills, featured work, testimonials, contact CTA |
| `/about` | Background and experience |
| `/projects` | All projects |
| `/contact` | Contact |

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
  app/            routes, layout, global styles
  components/     sections, UI and motion components
  components/ui/  shadcn-style primitives
  constants/      skills, projects, socials, themes, Three.js scene
  hooks/          shared hooks
  lib/            utilities
```

## Contact

- GitHub: [@zeddicodes](https://github.com/zeddicodes)
- LinkedIn: [odugu-chinagorom](https://www.linkedin.com/in/odugu-chinagorom)
- Email: [emmanuelforchinagorom@gmail.com](mailto:emmanuelforchinagorom@gmail.com)
