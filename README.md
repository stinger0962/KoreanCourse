# KoreanCourse

KoreanCourse is a modern Vite + React + TypeScript web application for daily Korean study. It includes routed pages for lessons, learner progress, curated resources, and an AI-practice playground.

## Routes

- `/` — landing page and learning overview
- `/learn` — daily lesson session
- `/progress` — learner progress dashboard
- `/resources` — external Korean learning resources
- `/playground` — AI-generated practice area scaffold

## Project structure

```text
src/app                Route-level pages and router composition
src/components         Shared layout and UI primitives
src/features/course    Daily lesson feature components
src/features/progress  Progress dashboard feature components
src/features/ai        AI practice playground feature components
src/lib                Shared types, utilities, and sample data
src/test               Test setup
```

## Scripts

- `npm run dev` — start local development server
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checks
- `npm run test` — run Vitest tests
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
