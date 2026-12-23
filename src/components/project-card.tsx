/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ArrowUpRight, Play } from 'lucide-react';
import { captionCount, categories, postCount, reelCount, scriptCount, type Language, type Project } from '@/lib/content';
import { asset, pick, route } from '@/lib/site';

/** '/images/video-04.jpg' → '/images/thumbs/video-04.webp' */
const thumbFor = (cover: string) => cover.replace(/^\/images\/(.+)\.\w+$/, '/images/thumbs/$1.webp');

function deliverables(project: Project, lang: Language) {
  const posts = postCount(project);
  const reels = reelCount(project);
  const scripts = scriptCount(project);
  const captions = captionCount(project);
  // Arabic counts from 3 to 10 take the plural noun, and two is a word of its own.
  const few = (n: number, plural: string, singular: string) => (n >= 3 && n <= 10 ? plural : singular);
  const counts = [
    posts && pick(lang, `${posts} ${posts === 1 ? 'post' : 'posts'}`, `${posts} ${few(posts, 'منشورات', 'منشور')}`),
    reels && pick(lang, `${reels} ${reels === 1 ? 'reel' : 'reels'}`, reels === 2 ? 'فيديوهين' : `${reels} ${few(reels, 'فيديوهات', 'فيديو')}`),
    scripts && pick(lang, `${scripts} ${scripts === 1 ? 'script' : 'scripts'}`, scripts === 2 ? 'سكريبتين' : `${scripts} ${few(scripts, 'سكريبتات', 'سكريبت')}`),
    captions && pick(lang, `${captions} ${captions === 1 ? 'caption' : 'captions'}`, `${captions} كابشن`),
  ].filter(Boolean);
  if (counts.length) return counts.join(' · ');
  if (project.documents) return pick(lang, `${project.documents.length} documents`, `${project.documents.length} ملفات`);
  return '';
}

export function ProjectCard({ project, lang, priority = false, headingLevel = 3 }: { project: Project; lang: Language; priority?: boolean; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  return (
    <Link href={route(lang, `work/${project.slug}`)} className={`project-card ${project.color}`} transitionTypes={['nav-forward']}>
      <div className={`project-art ${project.category}`}>
        {project.agency ? (
          <div className="agency-fan" aria-hidden="true">
            {project.agency.brands.flatMap(brand => brand.posts.find(post => post.kind === 'post') ?? []).slice(0, 3).map(post => (
              <img key={post.id} src={asset(post.preview)} alt="" width={600} height={750} loading={priority ? 'eager' : 'lazy'} />
            ))}
            <img src={asset(project.cover)} alt="" width={360} height={360} />
          </div>
        ) : project.category === 'strategy' ? (
          <div className="strategy-art" aria-hidden="true">
            <div className="paper-sheet">
              <small>CREATIVO / AUDIENCE NOTES</small>
              <span>{pick(lang, 'People first.', 'الجمهور أولًا.')}</span>
              <div className="paper-lines" />
              <div className="persona-row"><i /><i /><i /></div>
              <p>ENGLISH · GERMAN · SPANISH</p>
            </div>
            <span className="paper-stamp">{pick(lang, 'CONTENT PLANNING', 'تخطيط المحتوى')}</span>
          </div>
        ) : (
          <img
            src={asset(thumbFor(project.cover))}
            alt=""
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            width={project.category === 'video' ? 540 : 720}
            height={project.category === 'video' ? 960 : 720}
          />
        )}
        <span className="project-brand">{project.brand}</span>
        <span className="project-open" aria-hidden="true">
          {project.category === 'video' ? <Play size={20} fill="currentColor" /> : <ArrowUpRight size={22} />}
        </span>
        <span className="project-count">{deliverables(project, lang)}</span>
      </div>
      <div className="project-info">
        <p className="project-category">{categories[project.category][lang]}</p>
        <Heading>{project.title[lang]}</Heading>
        <p className="project-role">{project.role[lang]}</p>
      </div>
    </Link>
  );
}
