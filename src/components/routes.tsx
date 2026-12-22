import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { legacyProjects, projects, type Language } from '@/lib/content';
import { pageMetadata, projectImage, structuredData } from '@/lib/seo';
import { asset, pick, route } from '@/lib/site';
import { validateContent } from '@/lib/validate-content';
import { ContactPage } from './contact-page';
import { JsonLd } from './json-ld';
import { PageTransition } from './motion';
import { AboutPage } from './pages/about-page';
import { HomePage } from './pages/home-page';
import { ProjectPage } from './pages/project-page';
import { WorkPage } from './pages/work-page';

// Shared by the English (app/(en)) and Arabic (app/(ar)/ar) route files, which only pass the language.

export const homeMetadata = (lang: Language) => pageMetadata({ lang, path: '' });
export function HomeRoute({ lang }: { lang: Language }) {
  return <><JsonLd data={structuredData(lang, '')} /><PageTransition><HomePage lang={lang} /></PageTransition></>;
}

export const workMetadata = (lang: Language) =>
  pageMetadata({
    lang,
    path: 'work',
    title: pick(lang, 'Selected Work', 'الأعمال'),
    description: pick(lang, 'Scripts, social copy, videos, and the thinking behind them.', 'سكريبتات ومنشورات وفيديوهات، والتفكير اللي وراهم.'),
  });
export function WorkRoute({ lang }: { lang: Language }) {
  return <><JsonLd data={structuredData(lang, 'work')} /><PageTransition><WorkPage lang={lang} /></PageTransition></>;
}

export const aboutMetadata = (lang: Language) =>
  pageMetadata({
    lang,
    path: 'about',
    title: pick(lang, 'About', 'عنّي'),
    description: pick(
      lang,
      'I’m a content creator and scriptwriter based in Banha, Egypt. My work brings together social copy, scripts, and video editing, with a focus on clear messages and relatable ideas.',
      'أنا صانعة محتوى وكاتبة سكريبت من بنها، مصر. شغلي بيجمع بين كتابة محتوى السوشيال والسكريبتات والمونتاج، مع تركيز على الرسائل الواضحة والأفكار القريبة من الجمهور.',
    ),
  });
export function AboutRoute({ lang }: { lang: Language }) {
  return <><JsonLd data={structuredData(lang, 'about')} /><PageTransition><AboutPage lang={lang} /></PageTransition></>;
}

export const contactMetadata = (lang: Language) =>
  pageMetadata({
    lang,
    path: 'contact',
    title: pick(lang, 'Contact', 'تواصل معي'),
    description: pick(lang, 'A new role, a creative project, or an idea you want to bring to life. Tell me what you have in mind.', 'فرصة عمل، مشروع إبداعي، أو فكرة عايز تحوّلها لمحتوى. احكيلي إيه اللي في بالك.'),
  });
export function ContactRoute({ lang }: { lang: Language }) {
  return <><JsonLd data={structuredData(lang, 'contact')} /><PageTransition><ContactPage lang={lang} /></PageTransition></>;
}

export type ProjectParams = { params: Promise<{ slug: string }> };
export function projectParams() {
  validateContent();
  return [...projects.map((project) => project.slug), ...Object.keys(legacyProjects)].map((slug) => ({ slug }));
}
/** Where an old single-post project URL now lives: the design inside its series. */
const legacyTarget = (lang: Language, slug: string) => {
  const target = legacyProjects[slug];
  return target && `${route(lang, `work/${target.slug}`)}#${target.design}`;
};
const findProject = (slug: string) => projects.find((project) => project.slug === slug);

export async function projectMetadata(lang: Language, { params }: ProjectParams): Promise<Metadata> {
  const { slug } = await params;
  const moved = legacyTarget(lang, slug);
  if (moved) return { title: pick(lang, 'This project has moved', 'المشروع اتنقل'), robots: { index: false } };
  const project = findProject(slug);
  if (!project) return {};
  return pageMetadata({ lang, path: `work/${project.slug}`, title: project.title[lang], description: project.summary[lang], image: projectImage(project, lang) });
}
export async function ProjectRoute({ lang, params }: { lang: Language } & ProjectParams) {
  const { slug } = await params;
  const moved = legacyTarget(lang, slug);
  if (moved) {
    return (
      <section className="container page-heading">
        <meta httpEquiv="refresh" content={`0;url=${asset(moved)}`} />
        <h1>{pick(lang, 'This project has moved.', 'المشروع ده اتنقل.')}</h1>
        <p><Link href={moved}>{findProject(legacyProjects[slug].slug)?.title[lang]}</Link></p>
      </section>
    );
  }
  const project = findProject(slug);
  if (!project) notFound();
  return <><JsonLd data={structuredData(lang, `work/${project.slug}`, project)} /><PageTransition><ProjectPage project={project} lang={lang} /></PageTransition></>;
}
