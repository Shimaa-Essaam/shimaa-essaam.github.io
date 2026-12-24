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

### Choose how a piece is shown

Every publication in `agencies.ts` has a `kind`. It decides the layout, the fields and what the totals count. Give each piece a short `id`, which is also its link: `/work/zero-to-one/#procrastination-clinic`. Keep an `id` once it has been published.

| `kind` | Use it for | Fields besides `id`, `date`, `language`, `source`, `title`, `note` and `caption` | Counted as |
|---|---|---|---|
| `post` | A caption beside the artwork it was published with | `preview`, `alt` | post with artwork |
| `reel` | A caption beside a video that plays on the site | `preview` (the poster), `alt`, `video: { file, seconds }` | video |
| `caption` | A caption shown on its own | none | caption |
| `script` | An original script, one scene at a time, with its caption | `script`, and an optional `film: { preview, alt, video }` | script, plus a video if it has a `film` |

- **Ask the owner which kind to use.** A piece published as a Reel can be shown as a script or a caption. The owner decides which videos appear.
- **Every piece links to its original publication** through `source`. The build checks the link and rejects a repeated publication ID.
- **A `caption`, or a `script` without a `film`, names no image or video.** `agencies.ts` is sent to the browser, so anything written there is public even when the page does not show it. The build rejects these entries if they contain one. Keep unused media in `private/`, never in this repository.
- **A `film` puts the published video beside the script.** While it plays, the page opens each scene, highlights the line being heard, and lets the visitor jump to any scene. That needs two more fields:
  - `at` on every line that is heard or seen: the seconds when it begins, as a list, because a line can be split or repeated (`at: [19.6, 21.8]`). Take the times from the published video and check them by playing every scene. Leave `at` out of a line the video skips.
  - `still` on every scene that is in the video: one 264 × 176 WebP frame of it in `public/images/<agency>/<id>/`. A scene that is only in the script has no `still` and no `at`. The page marks it as only in the script, and the video passes over it.
- Published videos often shorten or change a script, so never edit the script to match. The page says that some lines are worded differently.
- **A script without a `film`** gets a “Play the script” button. It is read at an even pace, worked out from the length of each line (`src/lib/cues.ts`), so it takes no `at` or `still`. If it has two characters, a wide screen seats them across a table.
- **Check the publication first,** whatever its kind: open its own page and check the ID, page name, caption and date. View counts and list order are only hints. Store a Reel link as `https://www.facebook.com/reel/<id>/`.
- **Video:** keep the raw download outside the repository. Publish one 720 × 1280 H.264 file per Reel in `public/videos/<agency>/`, and its poster (540 × 960 WebP, the published thumbnail) in `public/images/<agency>/`. From the best source available:

  ```bash
  ffmpeg -i source.mp4 -vf scale=720:1280:flags=lanczos -c:v libx264 -profile:v high -preset slow -crf 28 \
    -maxrate 1300k -bufsize 2600k -pix_fmt yuv420p -c:a copy -movflags +faststart public/videos/<agency>/<name>.mp4
  ```

- **Script:** use Shimaa’s original text only, word for word, with its own spelling and punctuation. Never use a transcript or automatic subtitles. Each scene has its original `heading` and `lines`. A line is `dialogue` (with its `speaker`), `direction`, `note` or `voice-over`. Leave directions written inside a line, such as “(بيسكت شوية)”, in the text; the page sets them apart. A heading that starts with «المشهد» is numbered in the row of scenes, and the words after its dash name the scene there. Anything else, such as «في أول الفيديو:», is shown as the opening. Headings must differ within a script.
- **`campaign` and `concept`** appear on the page: the campaign under the script, and the concept under the title when the two differ. Take the campaign from the script or the caption. Leave a figure out of it if the script and the video disagree.
- **Compare the rendered script with the source** after adding it. Read the text back from the page, not from the data file.
- **Credit:** the script and caption are Shimaa’s. Do not credit her with filming, acting, design or editing an agency Reel unless she confirms it. Agency Reels must not use `ReelTile` or `videoTitles`, whose label says “Script & edit”.
- **Do not list agency Reels in `videos`, `videoTitles` or `matchedSources`.** They are counted from the agency’s data.
- Two accounts of one brand, such as branches, are separate entries with their own `page`. Give both the same `family` and place them next to each other, so the constellation joins them with a second thread. Put the branch in the `short` label, because the logos are the same.

The reader emphasizes the first line up to the original newline. Preserve the source line breaks, including for a long opening that wraps on a phone. Check the publication date under the brand name, the original link below the copy, the full artwork and its enlargement control. A caption of 90 characters or fewer is set larger. For brands with several pieces, test each tile in the row under the toolbar as well as the global pager. The row has been checked with six tiles from 320 to 1920 px. A long Arabic name beside five or more tiles takes two lines on laptop widths, with its arrow after the last word. Look at both again from the seventh tile. For a script, play it from start to end on a phone and on a desktop. Check that the highlighted line is the one being heard, that each scene opens at its time, and that on a phone the video and its scenes stay on the screen. Then try every scene, the character buttons and both tabs. The constellation has been checked with seven brands. From the eighth, check the labels at 320 and 390 px, and that the thread to the page (`exit` in `agency-story.tsx`) still leaves through a gap.

### Zero to One source notes (December 2026)

The first eight submitted links gave seven posts. Entries 3 and 4 have identical publication IDs. The author of 3/4, 6 and 5 is صيدلية دكتورة / نورهان حلمي (December 1, 2 and 3 respectively), an additional account identified from the posts. Entries 1, 2, 7 and 8 match Craffle, دكتورة اللحمة د.ورد عيسى, Lumira Clinic and Fit & Lift - طوخ. Full captions and dates were checked in the public post views, including two truncated metadata descriptions.

[I-Swim Academy’s first competition post](https://www.facebook.com/100063707783155/posts/1840649521401956/) was published on 12 December 2026. The full Arabic caption has five numbered points and two closing lines after the advice to parents. The metadata preview cuts off at point four. Use the full post when checking the text. The published image is stored as `first-race.webp`. The existing `i-swim.webp` comes from the owner-supplied `Data/i-swim-academy-logo.png`.

[The pharmacy’s expiry-date post](https://www.facebook.com/61584348549250/posts/122153733015144951/) was published on 15 December 2026 and is the fourth post under the existing صيدلية دكتورة / نورهان حلمي node. The submitted share link redirects to this page ID and post ID. The metadata preview cuts off in the fourth line, so the caption comes from the full post, including the address and phone lines. The 1080 × 1350 single photo is stored at 600 × 750 as `expiry-date.webp`.

Three posts were added on 24 December 2026, each checked by page ID, post ID, full caption, publication time and its single photo. The pharmacy published [the kids’ moisturizer post](https://www.facebook.com/61584348549250/posts/122154178005144951/) on 19 December (`kids-moisturizer.webp`) and [the hand cream post](https://www.facebook.com/61584348549250/posts/122154501045144951/) on 22 December (`hand-cream.webp`). Lumira Clinic published [the dandruff post](https://www.facebook.com/61579814931252/posts/122187427730993831/) on 24 December (`dandruff.webp`). Its caption keeps the blank lines and the spacing around the phone numbers.

[The every-other-day Reel](https://www.facebook.com/reel/4593457870927685/) was published by Fit & Lift - طوخ on 17 December 2026 and is stored as `every-other-day`. It was matched by its Reel ID, page ID, full caption, publication time and footage.

The two scripts are the owner’s original texts. *The Investigation* (24 November 2026) belongs to the Black Friday campaign, and عيادة علاج التأجيل (22 December 2026) to the New Year offer. Both were written for Fit & Lift - طوخ. Their captions and the three standalone captions were checked against the publications. The clinic’s video plays beside its script. It is stored as `procrastination-clinic` and was matched by its Reel ID, publication time, length and footage. The Investigation and the three standalone captions link to Facebook and show no video or thumbnail.

There are 18 publications across seven selectable brands: 12 posts, 1 Reel, 2 scripts (one with its video) and 3 captions. The project card counts two reels: the Reel and the clinic’s video. كشري هند فرع فاقوس remains a page link only and does not count.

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
| A post, Reel, script or caption for a Zero to One brand | the brand’s `posts` in `agencies.ts` (see above) |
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

The homepage counts distinct samples in `projects` using `workTotals`, and keeps what can be played, seen and read apart. A video counts once if it plays on the site. A gallery post counts once per entry (including a multi-slide carousel). An agency publication counts once, under its `kind`: a script’s own caption, a post’s caption and a Reel’s caption add nothing. An audience document counts once per PDF. Repeated featured placements, old redirect URLs, unmatched Facebook links, accounts without posts and the CV do not add to these totals. A portfolio sample can be backed by a local file without a matched public publication URL.

### Total content views

`contentViews` in `src/lib/content.ts` holds one number and the day it was counted. The homepage rounds it down to the thousand.

- Count only Shimaa’s own published pieces that are in this portfolio, including those shown without their video. Use the count each platform shows to everyone, signed out. Leave out other posts on the same pages.
- Count a publication once. If a piece was uploaded to Facebook and to Instagram separately, add both counts. For a Reel cross-posted from Instagram to Facebook, Instagram can show one number for both, so use that number alone.
- Never estimate. A post without a public count adds nothing, and the text on the site keeps the word “verified” and says so.
- Read every count again on the same day, replace the total, and change `counted`. Do not add new views to the old total.
- **Never write a single piece’s count in this repository or on the site.** Keep the list with its links and method in `private/`.

The build rejects identical sample file contents, duplicate media IDs, repeated source IDs, repeated agency captions and missing PDFs. Verify edited or re-encoded variants visually as different files may still represent the same piece.

## 6. Check it

```bash
npm run lint
npx tsc --noEmit
npm run build
```

`npm run build` runs `validateContent()` (`src/lib/validate-content.ts`). It fails the build if an image
file or size is missing, an image id is used twice, a source is not a Facebook URL, a caption is missing
a language, or a reel source points at media that is not on the site. For agency work it also checks the
video file and `/reel/<id>/` link of a Reel, that a script is complete, that the times of a filmed script run in order and
end inside its video, that each filmed scene has its still, and that writing shown without a video names no image or video.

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
