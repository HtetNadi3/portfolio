# Htet Nadi — Portfolio

A responsive personal portfolio for Htet Nadi, a final-year Knowledge Engineering student and aspiring Software Engineer. The visual direction combines a restrained cyberpunk aesthetic with clear editorial layouts, subtle motion, and a persistent dark/light theme.

## Getting started

### Requirements

- Node.js 20.9 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├─ app/             # App Router page, root layout, global styles
├─ components/      # Navigation, theme, and reusable motion components
├─ data/            # Typed portfolio content
└─ lib/             # Shared utilities
```

## Update portfolio content

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update the profile, skills, projects, education, and achievements. Replace the sample email, social URLs, and project details with your own before publishing. Add project images under `public/images/projects/` if you want to use custom visuals.

## Theme and motion

The theme switch uses `next-themes`, follows the operating system preference by default, and remembers the visitor's selection. Section reveals use Framer Motion and respect reduced-motion preferences. Theme colors, responsive behavior, and visual tokens are defined in `src/app/globals.css`.

## Tech stack

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui configuration, Framer Motion, Lucide React, and `next-themes`.
