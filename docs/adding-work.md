# Adding new work

New work almost never needs a new section or a new project. The Work page is one filterable grid of
**series** (a brand × a course, a campaign or a format), and each series page holds its designs or reels.
A new Facebook post usually becomes one more design inside an existing series.

## Agency work and published captions

Use [Zero to One](../src/lib/agencies.ts) as the reference. Keep one Work project per agency, under the existing social copy filter (internal key `design`). Add the agency page in `brandPages`, a square cover, and an `agency` entry in `projects`. Follow the existing field formatting for the social card generator. Its Work card and social card both use the first published preview of the first three brands, with the agency mark.

- Check the public post, page name and author ID. For `/<page-id>/posts/<post-id>/` links, verify the page ID and compare the post ID with `story_fbid` on query-based links. Ignore tracking parameters. A `pfbid…` link and a numeric link can point to the same post, and the build cannot match them, so also compare the date, caption and artwork with the brand’s existing posts. Keep the publication URL, original caption including emoji and line breaks, ISO date, language, local preview and descriptive alt text in both languages. Interface text is translated. The caption stays in its original language.
- Group posts under the verified brand in reading order. Provide the display name, short node label, decorative tint, page and local logo. Use `otherAccounts` for confirmed accounts without samples. A logo is optional there. Never associate a post by list order.
- For this caption reader only, public post previews are context for the writing. Store optimized local WebP copies under `public/images/<agency>/` without altering the artwork. Never depend on expiring CDN links. Use original exports for the existing galleries as described below. Credit Shimaa for copy, not graphic design.
- Run the checks in section 6. Test brand buttons, post selection, keyboard operation, original links, both directions, mobile, desktop and reduced motion. Regenerate social cards using section 7.

Add a short bilingual `title` and `note` for each publication. These are portfolio commentary above “My caption”. The note should point out one writing choice visible in the post, such as how its opening question connects to the invitation at the end. Keep it separate from the original caption. Avoid claims about client briefs, outcomes or design work.

### Reels, scripts and captions

A publication can hold up to three separate pieces, and the page labels each one. Add only what exists:

| Piece | Field | Shown as |
|---|---|---|
| Static artwork, or a Reel’s poster | `preview` | the print, or the poster of the video |
| The published video | `video: { file, seconds }` | Published video |
| Shimaa’s original script | `script` | My script |
| The Facebook text | `caption` | My caption |
| The publication | `source` | Original on Facebook |

- **Match the video first.** Open the Reel from its own `/reel/<id>/` address and check the page ID, caption, date and footage. View counts change, so use them only to find a Reel. Store the link as `https://www.facebook.com/reel/<id>/`.
- **Video:** keep the raw download outside the repository. Publish one 720 × 1280 H.264 file per Reel in `public/videos/<agency>/`, and its poster (540 × 960 WebP, the published thumbnail) in `public/images/<agency>/`, with the same file name. That name is also the link to the publication: `/work/zero-to-one/#the-investigation`. From the best source available:

  ```bash
  ffmpeg -i source.mp4 -vf scale=720:1280:flags=lanczos -c:v libx264 -profile:v high -preset slow -crf 28 \
    -maxrate 1300k -bufsize 2600k -pix_fmt yuv420p -c:a copy -movflags +faststart public/videos/<agency>/<name>.mp4
  ```

- **Script:** add one only when Shimaa’s original text is available, and copy it word for word into `scenes`. Each line is `dialogue` (with its `speaker`), `direction` or `voice-over`. Never use a transcript or automatic subtitles as the script, and never put the script in `caption` or the caption in `script`. A Reel without a script shows only its caption.
- **Scene times:** `at` is the second where the scene starts in the published video. Watch the footage to find it. With times, a scene’s button plays the video from there and the margin fills with ink as the scene plays. Without them, the script is a plain page. Filming often changes some wording, so mark scenes, not single lines.
- **Credit:** the script and caption are Shimaa’s. Do not credit her with filming, acting, design or editing an agency Reel unless she confirms it. Agency Reels must not use `ReelTile` or `videoTitles`, whose label says “Script & edit”.
- **Do not list agency Reels in `videos`, `videoTitles` or `matchedSources`.** They are counted from the agency’s data.
- Two accounts of one brand, such as branches, are separate entries with their own `page`. Give both the same `family` and place them next to each other, so the constellation joins them with a second thread. Put the branch in the `short` label, because the logos are the same.

The reader emphasizes the first line up to the original newline. Preserve the source line breaks, including for a long opening that wraps on a phone. Check the publication date under the brand name, the original link below the copy, the full artwork and its enlargement control. For multi-post brands, test each thumbnail as well as the global pager. Check that the thumbnail strip sits beside the print when the reader has at least 724 px of inner width and below it on narrower layouts. The strip fits five thumbnails per row; check how it wraps from the sixth post onwards. Reels carry a small play mark. The constellation has been checked with seven brands. From the eighth, check the labels at 320 and 390 px, and that the thread to the page (`exit` in `agency-story.tsx`) still leaves through a gap.

### Zero to One source notes (December 2026)

The first eight submitted links gave seven posts. Entries 3 and 4 have identical publication IDs. The author of 3/4, 6 and 5 is صيدلية دكتورة / نورهان حلمي (December 1, 2 and 3 respectively), an additional account identified from the posts. Entries 1, 2, 7 and 8 match Craffle, دكتورة اللحمة د.ورد عيسى, Lumira Clinic and Fit & Lift - طوخ. Full captions and dates were checked in the public post views, including two truncated metadata descriptions.

[I-Swim Academy’s first competition post](https://www.facebook.com/100063707783155/posts/1840649521401956/) was published on 12 December 2026. The full Arabic caption has five numbered points and two closing lines after the advice to parents. The metadata preview cuts off at point four. Use the full post when checking the text. The published image is stored as `first-race.webp`. The existing `i-swim.webp` comes from the owner-supplied `Data/i-swim-academy-logo.png`.

[The pharmacy’s expiry-date post](https://www.facebook.com/61584348549250/posts/122153733015144951/) was published on 15 December 2026 and is the fourth post under the existing صيدلية دكتورة / نورهان حلمي node. The submitted share link redirects to this page ID and post ID. The metadata preview cuts off in the fourth line, so the caption comes from the full post, including the address and phone lines. The 1080 × 1350 single photo is stored at 600 × 750 as `expiry-date.webp`.

Five Reels were added on 22 December 2026. Each was matched by its Reel ID, page ID, full caption and publication time on the public page, and by viewing the footage:

| Reel | Account | Published | File |
|---|---|---|---|
| [1662789924694385](https://www.facebook.com/reel/1662789924694385/) | Fit & Lift - طوخ | 24 November 2026 | `the-investigation` |
| [1149817074510438](https://www.facebook.com/reel/1149817074510438/) | Fit & Lift - طوخ | 14 December 2026 | `training-mistakes` |
| [4593457870927685](https://www.facebook.com/reel/4593457870927685/) | Fit & Lift - طوخ | 17 December 2026 | `every-other-day` |
| [1894170534911914](https://www.facebook.com/reel/1894170534911914/) | Fit & Lift - طوخ | 20 December 2026 | `busy-machines` |
| [2151631385715292](https://www.facebook.com/reel/2151631385715292/) | FIT & LIFT GYM Quwaysna | 22 December 2026 | `el-naddaha` |

The Black Friday script belongs to `the-investigation`: the questioning, the phone shown as evidence, the verdict and the closing offer all appear in that Reel and in no other. The Reel opens with a short exchange that is not in the script, and some lines are worded differently on camera. No scripts were supplied for the other four.

There are now 14 publications (9 posts and 5 Reels) across seven selectable brands. كشري هند فرع فاقوس remains a page link only and does not count.

## 1. Look at the new files

- Open every new file in `Data/` and note what it shows: brand, course language, headline, format.
- Use original exports (PNG, or the largest JPG available), never screenshots or Facebook previews.
- Check the size (`python -c "from PIL import Image; print(Image.open('Data/x.png').size)"`).
- Files that belong together, such as carousel slides, stay together.

## 2. Decide where it goes

| The work is… | Put it in |
|---|---|
| A Creativo Spanish post (promo, tip, timetable, carousel) | `spanish-social-content` |
| A Creativo English post | `english-course-content` |
| A Creativo German post | `german-course-brighter-future` |
| An Espacio course post | `espacio-accounting` |
| A Reel for a Zero to One brand | the brand’s `posts` in `agencies.ts` (see above) |
| Any other reel | the matching video series: `creativo-reels`, `relatable-language-content` or `espacio-space` |
| Audience or planning documents | `language-audience-research` |

Only create a new project when the work is a genuinely new series: a new brand, a new course or a new
format. Categories (`video`, `design`, `strategy`) are fixed; never add one for a single post.

## 3. Match each image to its source

- The source is the exact Facebook post the design was published in. A post can hold several images,
  for example every slide of a carousel.
- Facebook image filenames such as `869797879_1614406060714909_…_n.jpg` contain a photo ID that sits
  next to the post's `fbid`, which is useful evidence.
- Never infer a link from neighbouring designs or upload order. If the post is unknown, leave
  `source` out and the tile simply shows no link.

## 4. Create the web images

```bash
python scripts/optimize-images.py add "Data/new design.png" image-21
```

This writes the full-size WebP (original resolution), the 720 px card preview and, for images wider
than 1600 px, a 1254 px copy for phones. It prints the line to add to `designSizes` in
`src/lib/media.ts`. Use the next free `image-NN` id; the script refuses to overwrite one.

Do not upscale, redraw or retouch artwork as routine. AI upscaling (Real-ESRGAN `realesr-animevideov3`,
2×) was used once for `image-15`–`image-19` after a side-by-side review; it flattens photographic areas,
so it was rejected for `image-20`. Any future use needs the same before/after check. (`image-19` and
`image-20` were later retired from the gallery and their files removed in December 2026. Do not reuse
retired ids: the next new design is `image-24`.)

## 5. Add the content

In `src/lib/content.ts`, append to the series' `designs` list:

```ts
{ id:'image-21', caption:pair('Short English caption', 'وصف عربي قصير'), source:'https://www.facebook.com/photo?fbid=…' },
```

- `caption` describes what the design says or shows, in both languages, and doubles as its alt text.
- A carousel is one entry: `{ id:'image-21', slides:['image-22','image-23'], caption:…, source:… }`.
- Reel sources go in `matchedSources` in `src/lib/sources.ts` and appear with their videos. Reserve `publishedSources` for additional original Facebook posts in the Work page’s “From the Feed” section. Keep reel links out of that list. These extra links do not count as samples.
- Do not invent results, metrics or responsibilities.

## How the counters work

The homepage counts distinct samples in `projects` using `workTotals`. A reel counts once per video, a gallery post once per entry (including a multi-slide carousel), an agency post or Reel once per source publication (a Reel counts as a short-form video, never also as a post, and its script and caption add nothing), and an audience document once per PDF. Repeated featured placements, old redirect URLs, unmatched Facebook links, accounts without posts and the CV do not add to these totals. A portfolio sample can be backed by a local file without a matched public publication URL.

The build rejects identical sample file contents, duplicate media IDs, repeated source IDs and missing PDFs. Verify edited or re-encoded variants visually as different files may still represent the same piece.

## 6. Check it

```bash
npm run lint
npx tsc --noEmit
npm run build
```

`npm run build` runs `validateContent()` (`src/lib/validate-content.ts`). It fails the build if an image
file or size is missing, an image id is used twice, a source is not a Facebook URL, a caption is missing
a language, or a reel source points at media that is not on the site. For agency Reels it also checks the
video file, the `/reel/<id>/` link, that a script is complete, and that its scene times ascend within the video.

Then open the series page in English and Arabic at phone and desktop widths and check that:

- each tile shows the whole design
- "Original" under a tile opens that design's post
- the full-size viewer steps through the designs with the arrow keys.

## 7. Social card (only for a new series or a new cover)

```bash
python scripts/render-social-images.py <project-slug>
```

## Moving or merging a project

Keep old URLs working: add the old slug to `legacyProjects` in `src/lib/content.ts` with the series and
design it now lives in. The build creates a no-index redirect page for it.
