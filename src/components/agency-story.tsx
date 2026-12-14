/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, PenLine } from 'lucide-react';
import { Readex_Pro } from 'next/font/google';
import type { Agency } from '@/lib/agencies';
import type { Project, Language } from '@/lib/content';
import { asset, pick, route } from '@/lib/site';
import { brandPages } from '@/lib/sources';
import { useArtworkPreview } from './media-viewer';
import styles from './agency-story.module.css';

const arabic = Readex_Pro({ subsets: ['arabic'], preload: false, display: 'swap' });
const external = { target: '_blank', rel: 'noopener noreferrer' };
const open = <ArrowUpRight size={16} aria-hidden="true" />;

// Keep the targets still when selection changes. Only the ink trace moves.
function point(index: number, count: number) {
  const angle = (index / count - 0.25) * Math.PI * 2;
  return {
    x: +(48 + 37 * Math.cos(angle)).toFixed(3),
    y: +(46 + 37 * Math.sin(angle)).toFixed(3),
  };
}

function Branches({ count, selected }: { count: number; selected: number }) {
  const points = Array.from({ length: count }, (_, i) => point(i, count));
  const { x, y } = points[selected];
  return (
    <>
      <svg className={styles.orbit} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="48" cy="46" r="37" />
        <circle cx="48" cy="46" r="31" strokeDasharray="1 5" />
        {points.map((p, i) => <path key={i} d={`M48 46 L${p.x} ${p.y}`} />)}
        <path key={selected} className={`${styles.trace} ${styles.connector}`}
          d={`M48 46 L${x} ${y} A37 37 0 0 ${y < 46 ? 1 : 0} 84.33 39 H100`} />
        <path key={`spoke-${selected}`} className={`${styles.trace} ${styles.spoke}`} d={`M48 46 L${x} ${y}`} />
        <g fill="currentColor" stroke="none">
          <circle className={styles.connector} cx="84.33" cy="39" r=".9" />
          <circle cx="48" cy="15" r=".8" />
          <path d="M13 18 Q13 22 17 22 Q13 22 13 26 Q13 22 9 22 Q13 22 13 18 M77 76 Q77 79 80 79 Q77 79 77 82 Q77 79 74 79 Q77 79 77 76" />
        </g>
      </svg>
      <svg className={styles.fan} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {points.map((_, i) => {
          const end = (i + .5) * 100 / count;
          return <path key={i} d={`M50 0 C50 46 ${end} 32 ${end} 100`} className={selected === i ? styles.trace : undefined} />;
        })}
      </svg>
    </>
  );
}

export function AgencyStory({ project, agency, lang }: { project: Project; agency: Agency; lang: Language }) {
  const t = (en: string, ar: string) => pick(lang, en, ar);
  const { brands, otherAccounts } = agency;
  const all = brands.flatMap(brand => brand.posts);
  const story = useRef<HTMLElement>(null);
  const reader = useRef<HTMLElement>(null);

  // Keep the existing floating contact link clear of the reader and the account links.
  useEffect(() => {
    const link = document.querySelector<HTMLElement>('.floating-whatsapp');
    if (!link || !story.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      link.hidden = entry.isIntersecting && document.activeElement !== link;
    });
    observer.observe(story.current);
    return () => {
      observer.disconnect();
      link.hidden = false;
    };
  }, []);

  const [index, select] = useState(0);
  const showArtwork = useArtworkPreview();
  const post = all[index];
  const [opening, ...body] = post.caption.split('\n');
  const brand = brands.find(item => item.posts.includes(post))!;
  const date = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' });
  const step = (delta: number) => select((index + delta + all.length) % all.length);

  function chooseBrand(item: typeof brand) {
    if (item !== brand) select(all.indexOf(item.posts[0]));
    if (window.matchMedia('(max-width: 1000px)').matches) {
      reader.current?.scrollIntoView({ block: 'start' });
    }
  }

  return (
    <article ref={story} className={`container ${styles.story}`}>
      <div className={styles.kicker}>
        <Link href={route(lang, 'work')} className="back-link"><ArrowLeft className="flip-rtl" size={17} aria-hidden="true" />{t('Back to all work', 'الرجوع لكل الأعمال')}</Link>
        <p className="eyebrow">{project.subtitle[lang]}</p>
      </div>
      <header className={styles.header}>
        <h1 lang="en" dir="ltr">{project.brand.split(' ').slice(0, -1).join(' ')} <em>{project.brand.split(' ').at(-1)}.</em></h1>
        <p>{t('Choose a brand to read my captions alongside the published artwork.', 'اختار براند واقرأ النصوص اللي كتبتها جنب صور المنشورات زي ما اتنشرت.')}</p>
      </header>

      <div className={styles.spread} style={{ '--tint': brand.tint } as CSSProperties}>
        <div className={styles.map}>
          <div className={styles.root}>
            <svg viewBox="0 0 160 160" aria-hidden="true">
              <defs><path id="seal" d="M80 80 m-67 0 a67 67 0 1 1 134 0 a67 67 0 1 1 -134 0" /></defs>
              <text><textPath href="#seal" textLength="418">✳ SHIMAA ESSAM ✳ CONTENT CREATOR </textPath></text>
            </svg>
            <a href={brandPages[project.brand]} {...external} aria-label={`${project.brand} · Facebook`}>
              <span><img src={asset(project.cover)} alt="" width="112" height="112" /></span>
              {open}
            </a>
          </div>
          <Branches count={brands.length} selected={brands.indexOf(brand)} />
          <div className={styles.nodes} role="group" aria-label={t('Choose a brand', 'اختار براند')}>
            {brands.map((item, i) => {
              const { x, y } = point(i, brands.length);
              return (
                <button key={item.page} style={{ insetInlineStart: x + '%', top: y + '%' }} aria-pressed={item === brand} aria-controls="publication"
                  onClick={() => chooseBrand(item)}>
                  <span className={styles.badge}><img src={asset(item.logo)} width="112" height="112" alt="" /></span>
                  <bdi className={arabic.className}>{item.short}</bdi>
                </button>
              );
            })}
          </div>
        </div>

        <section ref={reader} id="publication" className={styles.paper} aria-labelledby="brand-name">
          <div className={styles.toolbar}>
            <div>
              <h2 id="brand-name"><a href={brand.page} {...external} aria-label={`${brand.name} · Facebook`}><bdi dir="auto">{brand.name}</bdi> {open}</a></h2>
              <time dateTime={post.date}>{date.format(new Date(post.date))}</time>
            </div>
            <div className={styles.pager} role="group" aria-label={t('Browse all posts', 'تصفّح كل المنشورات')}>
              <button onClick={() => step(-1)} aria-label={t('Previous post', 'المنشور السابق')}><ArrowLeft className="flip-rtl" size={18} /></button>
              <span dir="ltr"><strong>{String(index + 1).padStart(2, '0')}</strong> / {String(all.length).padStart(2, '0')}</span>
              <button onClick={() => step(1)} aria-label={t('Next post', 'المنشور التالي')}><ArrowRight className="flip-rtl" size={18} /></button>
            </div>
          </div>
          <p className="sr-only" role="status"><bdi>{brand.name}</bdi> · {index + 1} / {all.length} · {post.title[lang]} · <bdi lang={post.language}>{post.caption}</bdi></p>
          <div className={styles.sheet}>
            <div key={post.source} className={styles.copy}>
              <div className={styles.intro}>
                <h3>{post.title[lang]}</h3>
                <p>{post.note[lang]}</p>
              </div>
              <p className={styles.byline}><PenLine size={17} aria-hidden="true" />{t('My caption', 'النص اللي كتبته')}</p>
              <blockquote className={post.language === 'ar' ? arabic.className : ''} lang={post.language} dir={post.language === 'ar' ? 'rtl' : 'ltr'} cite={post.source}>
                <strong>{opening}</strong>{body.length > 0 && '\n' + body.join('\n')}
              </blockquote>
              <a className={styles.original} href={post.source} {...external}>{t('Original on Facebook', 'المنشور على فيسبوك')} {open}</a>
            </div>
            <div className={styles.art}>
              <button className={styles.print} onClick={() => showArtwork(post.preview, post.alt[lang], post.source)}
                aria-haspopup="dialog" aria-label={t('Enlarge artwork', 'تكبير الصورة')}>
                <img key={post.preview} src={asset(post.preview)} width="600" height="750" alt={post.alt[lang]} />
                <span><Maximize2 size={14} aria-hidden="true" />{t('Enlarge artwork', 'تكبير الصورة')}</span>
              </button>
              {brand.posts.length > 1 && (
                <div className={styles.sequence} role="group" aria-label={t('Posts by this brand', 'منشورات البراند')}>
                  {brand.posts.map((item, i) => (
                    <button key={item.source} aria-pressed={item === post} onClick={() => select(all.indexOf(item))}>
                      <img src={asset(item.preview)} alt="" width="32" height="40" />
                      <span className="sr-only">{t('Post', 'منشور')} {i + 1}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {otherAccounts.length > 0 && (
        <section className={styles.others} aria-labelledby="account-title">
          <div>
            <p className="eyebrow"><span aria-hidden="true" />{project.brand}</p>
            <h2 id="account-title">{t('Other accounts', 'صفحات تانية')} <em>{t('I worked on.', 'اشتغلت عليها.')}</em></h2>
          </div>
          <div className={styles.accounts}>
            {otherAccounts.map(item => (
              <a key={item.page} href={item.page} {...external}>
                <span className={styles.accountMark} aria-hidden="true">
                  {item.logo ? <img src={asset(item.logo)} alt="" width="140" height="140" /> : open}
                </span>
                <span className={styles.accountText}>
                  <bdi>{item.name}</bdi>
                  <span className={styles.pageLink}>{t('Facebook page', 'صفحة فيسبوك')} {open}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
