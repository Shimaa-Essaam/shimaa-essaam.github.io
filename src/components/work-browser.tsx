'use client';
import { startTransition, useState, ViewTransition } from 'react';
import { categories, inCategory, projects, type Category, type Language } from '@/lib/content';
import { pick } from '@/lib/site';
import { ProjectCard } from './project-card';

type Filter = Category | 'all';
const filters = Object.keys(categories) as Filter[];

export function WorkBrowser({ lang }: { lang: Language }) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = projects.filter((project) => filter === 'all' || inCategory(project, filter));
  const count = (key: Filter) => (key === 'all' ? projects.length : projects.filter((project) => inCategory(project, key)).length);
  return (
    <section className="container work-section" aria-label={pick(lang, 'Projects', 'المشاريع')}>
      <div className="filter-bar" role="group" aria-label={pick(lang, 'Filter projects', 'تصفية المشاريع')}>
        {filters.map((key) => (
          <button type="button" key={key} onClick={() => startTransition(() => setFilter(key))} className={filter === key ? 'active' : ''} aria-pressed={filter === key}>
            {categories[key][lang]}
            <span>{count(key)}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} {pick(lang, 'projects', 'مشاريع')}</p>
      <div className="project-grid work-grid">
        {/* Filtering is a transition, so cards that stay glide to their new place and the rest fade. */}
        {visible.map((project, index) => (
          <ViewTransition key={project.slug} enter="card-in" exit="card-out" update="card-move" default="none">
            <ProjectCard project={project} lang={lang} priority={index < 2} headingLevel={2} />
          </ViewTransition>
        ))}
      </div>
    </section>
  );
}
