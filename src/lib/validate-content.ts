import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { filmOf, type Film, type Script } from './agencies';
import { contentViews, legacyProjects, projects, services, videoTitles } from './content';
import { designImage, designSizes } from './media';
import { brandPages, matchedSources } from './sources';
import { cvFile } from './site';

const publicDir = path.join(process.cwd(), 'public');
const facebook = /^https:\/\/www\.facebook\.com\/\S+$/;

/**
 * Build-time checks for the portfolio data. Runs from generateStaticParams, so `next build`
 * fails with a list of problems instead of publishing a broken image or a link on the wrong design.
 */
export function validateContent() {
  const problems: string[] = [];
  const fileExists = (url: string) => existsSync(path.join(publicDir, url));
  const seen = new Map<string, string>();
  const claim = (id: string, owner: string) => {
    if (seen.has(id)) problems.push(`${id} is used twice (${seen.get(id)} and ${owner})`);
    seen.set(id, owner);
  };

  // The homepage counts portfolio entries. Reject duplicate files even under new names.
  const checkSample = (url: string) => {
    if (!fileExists(url)) return problems.push(`${url} is missing`);
    const hash = createHash('sha256').update(readFileSync(path.join(publicDir, url))).digest('hex');
    claim(hash, url);
  };
  const checkSource = (source: string, owner: string) => {
    if (!facebook.test(source)) return problems.push(`${owner}: invalid Facebook link`);
    const { pathname, searchParams } = new URL(source);
    const id = searchParams.get('story_fbid') ?? searchParams.get('fbid') ?? pathname.split('/').filter(Boolean).pop();
    if (id) claim('facebook/' + id, owner);
  };

  const checkScript = (script: Script, film: Film | undefined, owner: string) => {
    const texts = [script.campaign.en, script.campaign.ar, script.concept, ...script.scenes.flatMap((scene) => [
      scene.heading, ...scene.lines.flatMap((line) => (line.kind === 'dialogue' ? [line.speaker, line.text] : [line.text])),
    ])];
    if (!script.scenes.length || script.scenes.some((scene) => !scene.lines.length) || texts.some((text) => !text.trim())) problems.push(`${owner}: incomplete script`);
    // The page follows the video by these times. They run from scene to scene, and a scene that is in the video has a frame of it.
    let reached = -1;
    for (const { heading, still, lines } of script.scenes) {
      const times = lines.flatMap((line) => line.at ?? []).sort((a, b) => a - b);
      if (!film) {
        if (still || times.length) problems.push(`${owner}, ${heading}: \`still\` and \`at\` belong to a script with a film`);
        continue;
      }
      if (Boolean(still) !== times.length > 0) problems.push(`${owner}, ${heading}: a scene in the film needs both a still and times`);
      if (still) checkSample(still);
      for (const at of times) {
        if (!(at > reached) || !(at < film.video.seconds)) problems.push(`${owner}, ${heading}: ${at} is out of order or past the end of the film`);
        reached = at;
      }
    }
  };

  if (!Number.isInteger(contentViews.total) || contentViews.total < 1 || !(Date.parse(contentViews.counted) <= Date.now())) problems.push('contentViews: needs a whole total and the day it was counted');
  if (!fileExists(cvFile)) problems.push(`${cvFile} is missing: run scripts/export-cv.ps1`);

  for (const project of projects) {
    claim('project/' + project.slug, project.slug);
    for (const doc of project.documents ?? []) {
      checkSample('/documents/' + doc.file);
      const thumb = '/images/thumbs/' + doc.preview.replace(/\.\w+$/, '.webp');
      if (!fileExists(thumb)) problems.push(`${thumb} is missing`);
    }
    if (!fileExists(project.cover)) problems.push(`${project.slug}: cover ${project.cover} is missing`);
    if (project.agency) {
      const { brands, otherAccounts } = project.agency;
      if (!brands.length || !facebook.test(brandPages[project.brand])) problems.push(`${project.slug}: missing brands or agency page`);
      for (const account of [...brands, ...otherAccounts]) {
        if (!account.name.trim() || !facebook.test(account.page)) problems.push(`${project.slug}: invalid account`);
        if (account.logo && !fileExists(account.logo)) problems.push(`${account.logo} is missing`);
        claim(project.slug + account.page, project.slug);
      }
      for (const brand of brands) {
        if (!brand.posts.length) problems.push(`${brand.name}: use otherAccounts for accounts without posts`);
        for (const post of brand.posts) {
          const owner = `${brand.name} #${post.id}`;
          const film = filmOf(post);
          const picture = post.kind === 'post' ? post : film;
          const texts = [post.title, post.note, ...(picture ? [picture.alt] : [])];
          if (texts.some((text) => !text.en.trim() || !text.ar.trim()) || !post.caption.trim() || !Number.isFinite(Date.parse(post.date))) {
            problems.push(`${owner}: incomplete publication`);
          }
          claim(`${project.slug}#${post.id}`, owner);
          // The same caption twice is the same publication, whatever its kind.
          claim('caption/' + post.caption.normalize('NFKC').replace(/\s+/g, ' ').trim(), owner);
          const url = URL.canParse(post.source) ? new URL(post.source) : undefined;
          const reel = url && /^\/reel\/\d+\/$/.test(url.pathname);
          const story = url && (/^\/\d+\/posts\/\d+\/?$/.test(url.pathname) || (url.searchParams.get('id') && url.searchParams.get('story_fbid')));
          if (!facebook.test(post.source) || !(film ? reel : post.kind === 'post' ? story : reel || story)) problems.push(`${owner}: invalid publication URL`);
          else checkSource(post.source, owner);
          if (post.kind === 'script') checkScript(post.script, film, owner);
          // Everything in an entry reaches the browser, so a piece shown as writing may not name an image or video.
          if (!picture && /\/(?:images|videos)\//.test(JSON.stringify(post))) problems.push(`${owner}: this ${post.kind} is shown without an image or video`);
          if (picture) checkSample(picture.preview);
          if (film) {
            checkSample(film.video.file);
            if (!(film.video.seconds > 0)) problems.push(`${owner}: ${film.video.file} needs its length in seconds`);
          }
        }
      }
    }
    for (const design of project.designs ?? []) {
      if (design.source) checkSource(design.source, design.id);
      if (!design.caption.en || !design.caption.ar) problems.push(`${design.id}: caption needs English and Arabic`);
      for (const id of [design.id, ...(design.slides ?? [])]) {
        claim(id, project.slug);
        if (!designSizes[id]) problems.push(`${id}: add its size to designSizes in src/lib/media.ts`);
        const image = designImage(id);
        checkSample(image.full);
        for (const file of [image.thumb, image.large?.src]) {
          if (file && !fileExists(file)) problems.push(`${id}: ${file} is missing`);
        }
      }
    }
    for (const id of project.videos ?? []) {
      claim(id, project.slug);
      if (!videoTitles[id]) problems.push(`${id}: add a title to videoTitles`);
      checkSample(`/videos/${id}.mp4`);
    }
  }
  for (const [id, url] of Object.entries(matchedSources)) {
    if (!id.startsWith('video-')) problems.push(`${id}: design sources belong on the design in content.ts`);
    if (!seen.has(id)) problems.push(`${id}: has a source but is not in any project`);
    checkSource(url, id);
  }
  for (const { sample } of services) {
    const posts = projects.find((item) => item.slug === sample?.slug)?.agency?.brands.flatMap((brand) => brand.posts);
    if (sample && !posts?.some((post) => post.id === sample.post)) problems.push(`service sample ${sample.post} is not in ${sample.slug}`);
  }
  for (const [slug, target] of Object.entries(legacyProjects)) {
    const project = projects.find((item) => item.slug === target.slug);
    if (!project) problems.push(`legacy ${slug}: target project ${target.slug} does not exist`);
    else if (!project.designs?.some((design) => design.id === target.design)) problems.push(`legacy ${slug}: ${target.design} is not in ${target.slug}`);
    if (projects.some((item) => item.slug === slug)) problems.push(`legacy ${slug}: also used by a live project`);
  }

  if (problems.length) throw new Error(`Portfolio content check failed:\n- ${problems.join('\n- ')}`);
}
