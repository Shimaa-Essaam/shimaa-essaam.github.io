/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clapperboard, Image as Picture, Maximize2, PenLine, Play, ScrollText } from 'lucide-react';
import { Readex_Pro } from 'next/font/google';
import { filmOf, type Agency, type Post, type Publication } from '@/lib/agencies';
import type { Project, Language } from '@/lib/content';
import { asset, pick, route } from '@/lib/site';
import { brandPages } from '@/lib/sources';
import { useArtworkPreview } from './media-viewer';
import { KeepNames } from './motion';
import { Stage } from './stage';
import styles from './agency-story.module.css';

const arabic = Readex_Pro({ subsets: ['arabic'], preload: false, display: 'swap' });
const external = { target: '_blank', rel: 'noopener noreferrer' };
const open = <ArrowUpRight size={16} aria-hidden="true" />;
const kinds = {
  post: { en: 'Post', ar: 'منشور', Icon: Picture },
  reel: { en: 'Reel', ar: 'ريل', Icon: Clapperboard },
  caption: { en: 'Caption', ar: 'كابشن', Icon: PenLine },
  script: { en: 'Script', ar: 'سكريبت', Icon: ScrollText },
};
const kindOf = (post: Publication) =>
  post.kind === 'script' && post.film ? { en: 'Script and video', ar: 'سكريبت وفيديو', Icon: ScrollText } : kinds[post.kind];
/** A short caption is set large, so the words fill the space a long one would. */
const isShort = (post: Publication) => post.caption.length <= 90;

// Keep the targets still when selection changes. Only the ink trace moves.
// The list runs clockwise from the upper right and ends at the top, where a long label has the most room.
function point(index: number, count: number, radius = 37) {
  const angle = ((index + 1) / count - 0.25) * Math.PI * 2;
  return {
    x: +(48 + radius * Math.cos(angle)).toFixed(3),
    y: +(46 + radius * Math.sin(angle)).toFixed(3),
  };
}

/** Where the thread leaves the ring for the page: the gap between the first brand's label and the second brand. */
const exit = { x: 84.78, y: 42 };

/** A link such as /work/zero-to-one/#the-investigation opens that publication first. */
const onHash = (notify: () => void) => {
  addEventListener('hashchange', notify);
  return () => removeEventListener('hashchange', notify);
};

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const graphemes = (text: string) =>
  typeof Intl.Segmenter === 'function' ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)].map(part => part.segment) : Array.from(text);

/**
 * When a reader turns to another post, its title is written out again. The whole title is always in the
 * heading, so its wrapping never changes and screen readers hear it at once; the unwritten part is only
 * transparent until the caret reaches it. Whole graphemes keep Arabic letters and emoji intact.
 */
function TypedTitle({ text, animate }: { text: string; animate: boolean }) {
  const parts = useMemo(() => graphemes(text), [text]);
  const [count, setCount] = useState<number | null>(() => (animate && !reducedMotion() ? 0 : null));
  useEffect(() => {
    if (count === null) return;
    const delay = Math.max(14, Math.min(36, 850 / parts.length));
    const timer = setTimeout(() => setCount(count >= parts.length ? null : count + 1), count === 0 ? 120 : delay);
    return () => clearTimeout(timer);
  }, [count, parts.length]);
  if (count === null) return <h3>{text}</h3>;
  return (
    <h3 className={styles.typing}>
      {parts.slice(0, count).join('')}<span className={styles.caret} aria-hidden="true" /><span className={styles.unwritten}>{parts.slice(count).join('')}</span>
    </h3>
  );
}

function Branches({ brands, selected }: { brands: Agency['brands']; selected: number }) {
  const count = brands.length;
  const points = brands.map((_, i) => point(i, count));
  const { x, y } = points[selected];
  return (
    <>
      {/* The dotted ring and its travelling dot turn as one layer, so the browser can animate it without repainting.
          Its box is clipped, or the turning corners would make a phone page wider than the screen. */}
      <span className={styles.drift} aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <circle cx="48" cy="46" r="31" strokeDasharray="1 5" />
          <circle className={styles.comet} cx="48" cy="9" r=".75" />
        </svg>
      </span>
      <svg className={styles.orbit} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="48" cy="46" r="37" />
        {points.map((p, i) => <path key={i} d={`M48 46 L${p.x} ${p.y}`} />)}
        {/* Branches of one brand sit side by side, joined by a second thread outside the ring. */}
        {brands.map((brand, i) => {
          if (!brand.family || brand.family !== brands[i + 1]?.family) return null;
          const [from, to] = [point(i, count, 41), point(i + 1, count, 41)];
          return <path key={brand.page} className={styles.family} d={`M${points[i].x} ${points[i].y} L${from.x} ${from.y} A41 41 0 0 1 ${to.x} ${to.y} L${points[i + 1].x} ${points[i + 1].y}`} />;
        })}
        <path key={selected} className={`${styles.trace} ${styles.connector}`}
          d={`M48 46 L${x} ${y} A37 37 0 0 ${y < exit.y ? 1 : 0} ${exit.x} ${exit.y} H100`} />
        <path key={`spoke-${selected}`} className={`${styles.trace} ${styles.spoke}`} d={`M48 46 L${x} ${y}`} />
        <g fill="currentColor" stroke="none">
          <circle className={styles.connector} cx={exit.x} cy={exit.y} r=".9" />
          <circle cx="48" cy="15" r=".8" />
          <path d="M30.2 5 Q30.2 9 34.2 9 Q30.2 9 30.2 13 Q30.2 9 26.2 9 Q30.2 9 30.2 5 M84 73 Q84 76 87 76 Q84 76 84 79 Q84 76 81 76 Q84 76 84 73" />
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

  const hash = useSyncExternalStore(onHash, () => location.hash.slice(1), () => '');
  const [chosen, setIndex] = useState<number | null>(null);
  const linked = all.findIndex(item => item.id === hash);
  // Scriptwriting comes first: without a link to a piece, the page opens on a script beside its video.
  const index = chosen ?? (linked < 0 ? Math.max(0, all.findIndex(item => item.kind === 'script' && item.film)) : linked);
  // Which way the reader last turned (1 forward, -1 back), and whether the visitor has turned at all.
  const [turn, setTurn] = useState(0);
  const select = (next: number) => {
    if (next === index) return;
    setTurn(next > index ? 1 : -1);
    setIndex(next);
  };
  const showArtwork = useArtworkPreview();
  const post = all[index];
  const [opening, ...body] = post.caption.split('\n');
  const brand = brands.find(item => item.posts.includes(post))!;
  const kind = kindOf(post);
  const date = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' });
  const step = (delta: number) => {
    setTurn(delta);
    setIndex((index + delta + all.length) % all.length);
  };

  /** The print grows into the lightbox where the browser supports view transitions. */
  function enlarge(event: MouseEvent<HTMLButtonElement>, post: Post) {
    const print = event.currentTarget.querySelector('img');
    const open = (morph: boolean) => showArtwork(post.preview, post.alt[lang], post.source, morph);
    if (!print || !document.startViewTransition || reducedMotion()) return open(false);
    print.style.viewTransitionName = 'artwork';
    document.documentElement.classList.add('artwork-shift');
    const transition = document.startViewTransition(() => {
      print.style.viewTransitionName = '';
      flushSync(() => open(true));
    });
    const done = () => document.documentElement.classList.remove('artwork-shift');
    transition.ready.catch(() => {});
    transition.finished.then(done, done);
  }

  function chooseBrand(item: typeof brand) {
    if (item !== brand) select(all.indexOf(item.posts[0]));
    if (window.matchMedia('(max-width: 1000px)').matches) {
      reader.current?.scrollIntoView({ block: 'start' });
    }
  }

  const title = <TypedTitle key={post.id} text={post.title[lang]} animate={turn !== 0} />;
  const intro = (
    <div className={styles.intro}>
      {title}
      <p>{post.note[lang]}</p>
    </div>
  );
  const caption = (
    <blockquote className={post.language === 'ar' ? arabic.className : ''} lang={post.language} dir={post.language === 'ar' ? 'rtl' : 'ltr'} data-short={isShort(post) ? '' : undefined}>
      <strong><KeepNames text={opening} /></strong>{body.length > 0 && <>{'\n'}<KeepNames text={body.join('\n')} /></>}
    </blockquote>
  );
  const byline = <p className={styles.byline}><PenLine size={17} aria-hidden="true" />{t('My caption', 'الكابشن بتاعي')}</p>;
  const original = <a className={styles.original} href={post.source} {...external}>{t('Original on Facebook', 'المنشور على فيسبوك')} {open}</a>;

  return (
    <article ref={story} className={`container ${styles.story}`}>
      <div className={styles.opening}>
        <div className={styles.kicker}>
          <Link href={route(lang, 'work')} className="back-link" transitionTypes={['nav-back']}><ArrowLeft className="flip-rtl" size={17} aria-hidden="true" />{t('Back to all work', 'الرجوع لكل الأعمال')}</Link>
          <p className="eyebrow">{project.subtitle[lang]}</p>
        </div>
        <header className={styles.header}>
          <h1 lang="en" dir="ltr">{project.brand.split(' ').slice(0, -1).join(' ')} <em>{project.brand.split(' ').at(-1)}.</em></h1>
          <p>{t('Choose a brand to read the captions and scripts I wrote for it.', 'اختار براند واقرأ الكابشن والسكريبتات اللي كتبتها.')}</p>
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
            <Branches brands={brands} selected={brands.indexOf(brand)} />
            <div className={styles.nodes} role="group" aria-label={t('Choose a brand', 'اختار براند')}>
              {brands.map((item, i) => {
                const { x, y } = point(i, brands.length);
                return (
                  <button key={item.page} style={{ insetInlineStart: x + '%', top: y + '%', '--i': i } as CSSProperties} aria-pressed={item === brand} aria-controls="publication"
                    onClick={() => chooseBrand(item)}>
                    <span className={styles.badge}><img src={asset(item.logo)} width="112" height="112" alt="" /></span>
                    <bdi className={arabic.className}>{item.short}</bdi>
                  </button>
                );
              })}
            </div>
          </div>

          <section ref={reader} id="publication" className={styles.paper} aria-labelledby="brand-name">
            {all.map(item => <span key={item.id} id={item.id} className={styles.anchor} />)}
            <div className={styles.toolbar}>
              <div>
                <h2 id="brand-name"><a href={brand.page} {...external} aria-label={`${brand.name} · Facebook`}><bdi dir="auto">{brand.name}</bdi> {open}</a></h2>
                <p className={styles.meta}>
                  <time dateTime={post.date}>{date.format(new Date(post.date))}</time>
                  <span><kind.Icon size={14} aria-hidden="true" />{kind[lang]}</span>
                </p>
              </div>
              {brand.posts.length > 1 && (
                <div className={styles.sequence} role="group" aria-label={t('Work for this brand', 'شغل البراند')}>
                  {brand.posts.map((item, i) => {
                    const { Icon, [lang]: label } = kindOf(item);
                    const video = filmOf(item);
                    const picture = item.kind === 'post' ? item : video;
                    return (
                      <button key={item.id} aria-pressed={item === post} onClick={() => select(all.indexOf(item))}>
                        {picture ? <img src={asset(picture.preview)} alt="" width="32" height="40" /> : <span className={styles.leaf}><Icon size={17} aria-hidden="true" /></span>}
                        {video && <Play size={10} fill="currentColor" aria-hidden="true" />}
                        <span className="sr-only">{label} {i + 1}: {item.title[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              )}
              <div className={styles.pager} role="group" aria-label={t('Browse all work', 'تصفّح كل الشغل')}>
                <button onClick={() => step(-1)} aria-label={t('Previous piece', 'القطعة السابقة')}><ArrowLeft className="flip-rtl" size={18} /></button>
                <span dir="ltr"><strong key={index}>{String(index + 1).padStart(2, '0')}</strong> / {String(all.length).padStart(2, '0')}</span>
                <button onClick={() => step(1)} aria-label={t('Next piece', 'القطعة التالية')}><ArrowRight className="flip-rtl" size={18} /></button>
              </div>
            </div>
            <p className="sr-only" role="status"><bdi>{brand.name}</bdi> · {index + 1} / {all.length} · {kind[lang]} · {post.title[lang]} · <bdi lang={post.language}>{post.caption}</bdi></p>
            <div key={post.id} className={styles.sheet} data-kind={post.kind} style={{ '--turn': turn } as CSSProperties}>
              {(post.kind === 'script' || post.kind === 'reel') && <Stage post={post} lang={lang} title={title} caption={caption} original={original} arabic={arabic.className} />}
              {post.kind === 'caption' && <div className={styles.copy}>{intro}{byline}{caption}{original}</div>}
              {post.kind === 'post' && (
                <>
                  <div className={styles.copy}>{intro}{byline}{caption}{original}</div>
                  <div className={styles.art}>
                    <button className={styles.print} onClick={event => enlarge(event, post)}
                      aria-haspopup="dialog" aria-label={t('Enlarge artwork', 'تكبير الصورة')}>
                      <img src={asset(post.preview)} width="600" height="750" alt={post.alt[lang]} />
                      <span><Maximize2 size={14} aria-hidden="true" />{t('Enlarge artwork', 'تكبير الصورة')}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>
      </div>

      {otherAccounts.length > 0 && (
        <section className={styles.others} aria-labelledby="account-title">
          <div>
            <p className="eyebrow"><span aria-hidden="true" />{project.brand}</p>
            <h2 id="account-title">{otherAccounts.length > 1 ? t('Other accounts', 'صفحات تانية') : t('Another account', 'صفحة تانية')} <em>{t('I worked on.', 'اشتغلت عليها.')}</em></h2>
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
