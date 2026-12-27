# Duckilot portfolio

Personal portfolio of Tran Hai Duc: https://pfduckilot.vercel.app

Built with Next.js 15, React 19 and TypeScript. The home page and project pages are static.

## Edit the content

| What | Where |
| --- | --- |
| Projects, experience, skills, links | `src/lib/portfolio.ts` |
| Home page | `src/app/page.tsx` |
| Project pages | `src/app/project/[slug]/page.tsx` |
| Portfolio styles | `src/app/site.css` |
| CV | `public/tran-hai-duc-cv.pdf` (no phone number) |
| Share image | `public/og.png` |

To add a project, add an entry to `projects` in `src/lib/portfolio.ts`. Its page and sitemap entry are created from it.

## Run it

```bash
npm install
npm run dev
```

Before pushing, run `npm run lint` and `npm run build`. Pushing `main` deploys to Vercel.
