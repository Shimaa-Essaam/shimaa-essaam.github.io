---
name: add-portfolio-work
description: Add new designs, carousels, reels, scripts or Facebook posts to the Shimaa Essam portfolio. Use when the user supplies new files in Data/, new Facebook post or Reel links, or an original script to show on the site.
---

# Add portfolio work

Follow `docs/adding-work.md` step by step. It is the source of truth; this skill only adds the rules that
are easy to forget.

For agency work (Zero to One) follow **Agency work and published captions** and **Choose how a piece is shown** in that guide. Keep original writing and published previews separate from the design gallery. In short:

- Pick the `kind` first: `post` (caption with artwork), `reel` (caption with a playable video), `caption` (the caption alone) or `script` (the original script with its caption, and its video in `film` if the owner wants it shown). If the user has not said whether a video should be shown, ask.
- Every piece has a `source` link to its original publication. A `caption`, or a `script` without a `film`, names no image or video. The data file is public, so keep unused media in `private/` and tell the user where.
- The video, the script and the caption are different things. Never fill one from another, and never publish a transcript or automatic subtitles as a script.
- A script with a `film` also needs `at` on each line that is heard and a `still` for each filmed scene. Take the times from the video, then play every scene to check them.
- Match a Reel by its ID, page, caption, date and footage. View counts and list order are only hints.
- Copy scripts word for word, spelling included, keep them in their original language, and compare the rendered text with the source.
- Credit Shimaa for the script and caption only, unless she confirms filming, acting, design or editing.
- Update the counts written in the guide, and check the homepage totals: videos, posts with artwork, scripts, captions, planning files.
- `contentViews` is one verified total. Recount every piece on one day, never estimate, and never write a single piece’s count in the repository.
- Test playback in installed Chrome with a server that supports byte ranges. `python -m http.server` does not, so seeking fails there even when the page is correct.

The numbered rules below apply to gallery assets and Creativo or Espacio reels.

1. **Look before deciding.** View every new image (contact sheet or Read) and note brand, course
   language, headline and format. Use original exports from `Data/`, never screenshots or Facebook copies.
2. **Add to an existing series.** A new post is a new entry in a project's `designs` list, not a new
   project, category or page section. Use the table in the doc. Create a project only for a genuinely
   new brand, course or format, and ask the user first.
3. **Map sources explicitly.** Each design entry carries its own `source`. Only use a URL the user gave
   for that exact design, or one supported by evidence such as the photo ID in a Facebook filename.
   Never infer it from order or neighbours. If unsure, omit it and tell the user which design lacks a source.
4. **Images:** run `python scripts/optimize-images.py add <file> <next image id>` and paste the printed
   `designSizes` line. No AI upscaling or retouching without a reviewed before/after comparison.
5. **Copy:** a short bilingual caption per design describing what it shows (it is also the alt text).
   Do not invent results, metrics, client details or responsibilities.
6. **Verify:** run `npm run lint`, `npx tsc --noEmit` and `npm run build` (the build validates the content
   data), then check the series page in English and Arabic at 390 px and 1440 px: whole design visible,
   correct "Original" link under each tile, viewer arrows work.
7. **Commit only the new assets and data changes.** Never commit `Data/`, `.claude/settings.json` or
   scratch files. Push to `main` only when the user approves; GitHub Actions deploys it.
