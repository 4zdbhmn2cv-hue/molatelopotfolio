# AGENTS.md

This document describes the project architecture and conventions for AI agents working on this codebase.

## Project Overview

A personal portfolio site for Molatelo Pholoane, an N6 Electrical Engineering (Heavy Current) graduate. Built with TanStack Start and deployed on Netlify.

## Directory Structure

```
content/
  education/          # Education qualifications as markdown files
  projects/           # Project showcase entries as markdown files
  blog/               # Blog posts as markdown files
src/
  routes/
    __root.tsx        # Root layout: dark nav bar, page title, body wrapper
    index.tsx         # Home: hero section + about + skills overview
    resume.tsx        # Resume: career summary, education, skills, languages
    projects.tsx      # Projects grid page
    contact.tsx       # Contact info + Netlify form
    blog/$slug.tsx    # Blog post detail
  components/ui/      # Radix UI primitives (Badge, Card, Separator, etc.)
  lib/utils.ts        # cn() helper for Tailwind class merging
  styles.css          # Tailwind v4 imports + CSS custom properties
content-collections.ts  # Zod schemas for all content types
```

## Visual Design

The site uses a **dark navy theme**:
- Background: `#0a0f1c`
- Card/nav background: `#111827`
- Border color: `#1f2937`
- Accent color: `#38bdf8` (Tailwind `sky-400`)
- The `<html>` element has `class="dark"` to activate Tailwind dark mode variables.

When adding new pages or components, maintain this color scheme using exact hex values or Tailwind equivalents (`bg-[#111827]`, `text-sky-400`, etc.).

## Content Collections

Schemas are defined in `content-collections.ts` using Zod.

### Education (`content/education/*.md`)
```
school: string        # Institution name
summary: string       # Qualification/degree name
startDate: string     # ISO date
endDate?: string      # ISO date, omit if ongoing
tags: string[]        # Subjects or skills
content: string       # Markdown body (auto-populated)
```

### Projects (`content/projects/*.md`)
```
title: string
description: string
tags: string[]
github?: string
liveUrl?: string
image?: string
content: string
```

### Jobs (`content/jobs/*.md`)
Currently no job entries — Molatelo is a graduate without formal work experience yet. The resume page does not show a Work Experience section. Add job files here when needed and update `resume.tsx` to render `allJobs`.

## Key Conventions

- **No Header component file** — the nav bar is embedded directly in `__root.tsx`
- **No ResumeAssistant** — the AI chat widget is not present in this build
- **Footers** are repeated per page (not in root layout) for flexibility
- All pages add `pt-20` padding-top to account for the fixed nav bar height
- TypeScript strict mode; use `import type` for type-only imports
- Path alias `@/` maps to `src/`

## Adding Content

- New education entry: add a `.md` file to `content/education/` following the schema above
- New project: add a `.md` file to `content/projects/`
- The resume page sorts education by `startDate` descending automatically

## Environment Variables

For AI features (if added later): `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`
