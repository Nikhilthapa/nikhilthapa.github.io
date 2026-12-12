# Glossary — nikhil-thapa-portfolio

Vocabulary for this site. Definitions only — not implementation specs. Updated during `grill-with-docs` sessions and when terms settle.

## Site structure

| Term | Definition |
|------|------------|
| **Landing page** | The single scroll experience at route `/`, built by composing section components in order. |
| **Section** | A major block on the landing page (e.g. Hero, Projects, Contact), usually its own component under `src/components/`. |
| **Page route** | A separate URL handled in `App.tsx` (today: `/` and the catch-all Not Found). |

## Presentation

| Term | Definition |
|------|------------|
| **Section heading** | Shared title pattern for sections (component `SectionHeading`), distinct from in-card titles. |
| **shadcn component** | Reusable UI primitive from the shadcn/ui set living under `src/components/ui/`, styled with Tailwind and CSS variables. |
| **Motion preset** | Named Framer Motion variant or container from `src/lib/motion.ts` used for consistent scroll-in behavior. |

## Content

| Term | Definition |
|------|------------|
| **Static asset** | File served unchanged from `public/` (PDFs, images, favicon), referenced by URL path on the deployed site. |
| **Portfolio content** | Copy, lists, and media that represent skills, projects, achievements, certifications, and blog links — today authored in source, not from a CMS. |
| **Portfolio content file** | Single canonical JSON describing person, lists, and asset paths; not presentation markup. |
| **Content layer** | Data under `content/` consumed by the site at build time and by the backend from disk; section components remain presentation-only. |
| **Portfolio API** | FastAPI service that exposes validated **Portfolio content** and a chat endpoint grounded in chunked portfolio text. |
| **Content chunk** | A retrieval-sized slice of **Portfolio content** (e.g. one project or job) with stable `id` and type metadata for chat sources. |
| **Portfolio fetch** | Runtime `GET /api/portfolio` call that supplies the landing page **Section** copy and lists (replacing build-time JSON import for the site). |
| **Portfolio buddy** | The on-site chat assistant (“Nikhil's Buddy”) that answers via the **Portfolio API** chat endpoint using portfolio-grounded context. |