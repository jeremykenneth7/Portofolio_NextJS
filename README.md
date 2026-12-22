# jeremykenneth.com

Personal website of Jeremy Kenneth. One static page built with Next.js (App Router), React and TypeScript, styled with plain CSS.

## Run it

Needs Node.js 26.

```bash
npm ci
npm run dev      # http://localhost:3000
npm run verify   # lint, type check and production build
```

## Where things live

| Change | File |
| --- | --- |
| Name, contact links, page title and description | `src/content/site.ts` |
| Projects, and which ones open in the hero | `src/content/projects.ts` |
| Testimonials, experience, certificates, FAQ | the matching file in `src/content/` |
| Section text and order | `src/components/sections.tsx`, `src/app/page.tsx` |
| Styles and motion | `src/app/globals.css` |
| Security headers and redirects | `next.config.ts` |
| Data search engines read | `src/lib/structured-data.ts` |

To add a project, put its screenshot in `src/images/work/` (1440 × 900) and add an entry to `projects.ts`. The grid, the button count and the structured data follow from there.

## Motion

Scroll animations are CSS only (`animation-timeline: view()`). Browsers without support show the finished page, and `prefers-reduced-motion` turns all motion off.
