# Shimaa Essam — Content Creator

[View the portfolio](https://shimaa-essaam.github.io/)

A responsive portfolio featuring scripts, social copy, short-form videos, and content planning. Includes English and Arabic pages, light and dark themes, and email and WhatsApp contact options.

## Technology

TypeScript, React, Next.js (static export) and plain CSS. The website is exported as static files and hosted on GitHub Pages. English pages live at `/` and Arabic pages at `/ar/`; each language has its own root layout so `<html lang dir>` is correct in the static HTML.

## Local development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint` to check the source and `npm run build` to generate the website in `out/`.

For a production preview, run `npm run build` then `python -m http.server 4187 --bind 127.0.0.1 --directory out`. On Windows the postbuild script adds dotted filenames for nested Next.js route segments so navigation works on a plain static server. The Linux Pages build needs no aliases.

## Editing content

- `src/lib/content.ts`: projects, services, and contact information. Design series list their designs with a caption and Facebook source per design. Each project has optional `outcome` and `testimonial` fields: they are placeholders and only appear on the case-study page once filled with real, attributable content.
- `src/lib/agencies.ts`: brand accounts, original captions, published previews and dated Facebook links for agency projects.
- `src/lib/sources.ts`: Facebook brand pages and reel source links.
- `src/lib/validate-content.ts`: checks the content data on every build (missing files, duplicate ids, bad source links).
- `src/lib/seo.ts`: page titles, descriptions, social cards and structured data.
- `src/components/pages/`: bilingual page content; `src/components/`: shared UI.
- `src/app/(en)` and `src/app/(ar)/ar`: thin route files for each language.
- `src/app/globals.css`: visual styling, organised in numbered sections with design tokens at the top.
- `public/`: website images, videos, and downloadable documents.

**To add new work, follow [docs/adding-work.md](docs/adding-work.md).** In short: add designs to an existing series, never a new section per post.

After adding or replacing media, regenerate the derived images:

```sh
python scripts/optimize-images.py add <file> <image-id>  # one new design: full size, preview, phone copy
python scripts/optimize-images.py        # card thumbnails and reel posters (Pillow)
python scripts/render-social-images.py   # social preview cards + apple icon (Playwright)
```

The contact form opens an email draft or WhatsApp message for the visitor to send; it does not require a server.

Research notes and the improvement plan behind the current design are in `docs/`.

## Publishing

Pushing to `main` runs `.github/workflows/pages.yml`. GitHub Actions installs dependencies, checks the source, builds the static website, and deploys `out/` to GitHub Pages. In repository Settings → Pages, the publishing source is **GitHub Actions**.

Generated files (`out/`, `.next/`, and `node_modules/`), private environment files, and original working materials (`Data/`) are excluded from version control. Only the source code and prepared public assets belong in this repository.
