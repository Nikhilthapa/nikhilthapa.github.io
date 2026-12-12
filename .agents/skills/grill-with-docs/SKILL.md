---
name: grill-with-docs
description: >-
  Same round-based interview as grill-me, but reads this portfolio repo and
  writes shared vocabulary to GLOSSARY.md and hard decisions to docs/adr/. Use
  when the user invokes grill-with-docs or /grill-with-docs for UI, content, or
  deploy changes in nikhil-thapa-portfolio.
disable-model-invocation: true
---

# grill-with-docs (portfolio)

## Start here

**Before the first question**, read and follow [../grilling/SKILL.md](../grilling/SKILL.md).

While interviewing in **rounds**, align the idea with **this codebase**. Resolve facts from the repo; ask the user only for product and design trade-offs.

Also follow [../domain-modeling/SKILL.md](../domain-modeling/SKILL.md) when terms or ADRs crystallize (use [../domain-modeling/GLOSSARY-FORMAT.md](../domain-modeling/GLOSSARY-FORMAT.md) and [../domain-modeling/ADR-FORMAT.md](../domain-modeling/ADR-FORMAT.md) on write).

Interview until the **frontier is empty**. **Do not implement or edit source** unless the user explicitly ends grilling.

Based on [AI Hero grill-with-docs](https://www.aihero.dev/skills-grill-me) (stateful sibling to grill-me).

## When to use

| Use `grill-with-docs` | Use `grill-me` instead |
|-----------------------|-------------------------|
| Change touches **this repo** (sections, routes, components, assets, deploy) | Idea is not code-specific, or repo does not matter yet |
| You want **GLOSSARY.md** / **ADRs** as you decide | Stateless interview only; no files |
| After optional `grill-me` in the **same chat** (carry decisions forward) | Starting cold on a non-code idea |

Skip when the change is a one-line copy tweak or obvious duplicate of an existing section pattern.

## Repo map (read before asking the user)

| Area | Role |
|------|------|
| `src/pages/index.tsx` | Single **landing page** composing all sections |
| `src/App.tsx` | Providers (React Query, tooltip, toasters), **react-router** (`/` + `NotFound`) |
| `src/components/` | **Section** components: Navbar, Hero, Skills, Projects, Achievements, Certifications, Blogs, Contact, Footer, SectionHeading |
| `src/components/ui/` | **shadcn/ui** primitives (Radix + Tailwind); add via shadcn conventions |
| `src/lib/motion.ts` | Shared **Framer Motion** variants (`fadeInUp`, `staggerContainer`, `viewport`) |
| `src/index.css` | Global styles and **CSS variables** (theme tokens) |
| `public/` | Static assets (PDFs, favicon, resume); served at site root |
| `vite.config.js` | Dev server **port 8080**, `@` → `src` |
| `package.json` | **gh-pages** deploy: `npm run build` then `npm run deploy` → `dist` |

There is **no backend** in this repo: contact/forms are UI-only unless the user explicitly adds an integration.

## Exploration rules

1. Before grilling, skim the files most likely touched by the idea (section component, `index.tsx`, related `public/` assets).
2. Do not ask the user for facts obvious from code (section order, existing routes, which UI kit is used).
3. When motion or layout is in scope, check whether siblings use patterns from `src/lib/motion.ts` and `SectionHeading`.
4. Content-heavy changes: note whether data is **hardcoded in TSX** vs loaded later (there is no CMS today unless code says otherwise).

## Interview rules

Same frontier rounds as `grill-me`: user owns scope; prefer **one vertical slice** (e.g. one section + its assets). Stop on **ungrillable** visual feel — suggest a quick UI prototype in Agent mode after grilling, not more questions.

## Artifacts (write as you go)

| Resolved | Action |
|----------|--------|
| Project term (tight definition, no implementation) | Append to repo root **`GLOSSARY.md`** when the term settles |
| Hard-to-reverse decision with real trade-off | New file under **`docs/adr/`** (create folder on first ADR) |
| Everything else | Stays in chat — hand to implementation in the same conversation |

**GLOSSARY.md**: vocabulary only — not specs, file paths, or step-by-step implementation.

**ADR**: title, context, decision, consequences; link related glossary terms.

Most sessions update glossary and write **zero** ADRs; that is normal.

## Portfolio alignment checklist

Confirm in interview or from code:

- **Surface**: new **section** on `index.tsx` vs new **route** in `App.tsx` vs change inside an existing section component.
- **Content**: copy, links, PDFs/cert paths (`public/` vs mistaken `src/` duplicates — prefer `public/` for deploy).
- **Design system**: Tailwind + shadcn/ui; reuse `@/components/ui/*` before bespoke markup.
- **Motion**: reuse `src/lib/motion.ts` for scroll reveals unless the decision tree excludes animation.
- **Responsive / a11y**: Navbar mobile behavior, heading hierarchy, contrast (match existing sections).
- **Deploy**: GitHub Pages via `gh-pages`; `vite` `base` is `/` — flag if the live URL requires a subpath.
- **Dependencies**: avoid new packages unless the trade-off is explicit (bundle size, maintenance).

## Session end

After user confirms shared understanding:

1. Summarize decisions; point to `GLOSSARY.md` and any ADRs.
2. Recommend **implementation** in Agent mode (`npm run dev` to verify).
3. Warn if expected glossary/ADR updates were skipped without reason.

## Starter prompt

See [prompt-template.md](prompt-template.md).