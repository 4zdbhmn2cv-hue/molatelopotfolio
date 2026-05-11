# Molatelo Pholoane — Electrical Engineering Portfolio

A personal portfolio website for Molatelo Pholoane, an N6 Electrical Engineering (Heavy Current) graduate from Crane International Academy. The site showcases qualifications, technical skills, and contact information for potential employers and collaborators.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + custom components |
| Content | Content Collections (type-safe markdown) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |
| Forms | Netlify Forms |

## Pages

- **`/`** — Hero landing page with about section and skills overview
- **`/resume`** — Full resume: career summary, education qualifications, technical skills, and languages
- **`/projects`** — Engineering and academic projects
- **`/contact`** — Contact information and Netlify-powered contact form

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at [http://localhost:3000](http://localhost:3000). For Netlify feature emulation (forms, etc.) use:

```bash
netlify dev
```

This starts the full Netlify environment at [http://localhost:8888](http://localhost:8888).

## Content

Education entries are markdown files in `content/education/`. Each file uses frontmatter fields: `school`, `summary`, `startDate`, `endDate` (optional), `tags`, and a markdown body.

Projects live in `content/projects/` with fields: `title`, `description`, `tags`, `github` (optional), `liveUrl` (optional).
