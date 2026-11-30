# achrefbenmehrez.vercel.app

Personal portfolio of Achref Ben Mehrez. Next.js (App Router) + TypeScript + Tailwind CSS 4, exported as a fully static site (`out/`), English and French.

## Edit content

All text lives in typed data files; components never need to change for content edits.

| File | What it holds |
|---|---|
| `content/site.ts` | Name, email, profile links, site URL, CV PDF paths |
| `content/en.ts` | English copy: hero, case studies, experience, skills, education, languages, UI labels |
| `content/fr.ts` | French copy, same shape (TypeScript fails the build if a key is missing) |
| `content/types.ts` | The content shape and the list/order of case studies (`caseSlugs`) |

Images go in `public/work/`; CV PDFs go in `public/cv/` with the names set in `content/site.ts`.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000/en/
npm run build   # static export to out/
npm start       # serve out/ locally
```

## Deploy

- **Vercel:** import the repo; the Next.js preset works as is.
- **Cloudflare Pages:** build command `npm run build`, output directory `out`.

`/` is a small static page (`public/index.html`) that sends visitors to `/fr/` or `/en/` based on browser language.
