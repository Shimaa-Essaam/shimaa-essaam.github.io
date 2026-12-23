'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Clapperboard, PenLine } from 'lucide-react';
import type { ScriptLine, ScriptProject } from '@/lib/agencies';
import type { Language } from '@/lib/content';
import { pick } from '@/lib/site';
import { KeepNames } from './motion';
import styles from './script-sheet.module.css';

/** Directions inside a line, such as "(بيسكت شوية)", are set quieter than the words to be spoken. The text is unchanged. */
function Speech({ text }: { text: string }) {
  return text.split(/(\([^)]*\))/).map((part, i) => (i % 2 ? <span key={i} className={styles.aside}><KeepNames text={part} /></span> : <KeepNames key={i} text={part} />));
}

function Line({ line, part }: { line: ScriptLine; part: string | null }) {
  if (line.kind === 'dialogue') return <p className={styles.dialogue} data-marked={part === line.speaker ? '' : undefined}><b>{line.speaker}:</b> <span className={styles.speech}><span><Speech text={line.text} /></span></span></p>;
  if (line.kind === 'direction') return <p className={styles.direction}><KeepNames text={line.text} /></p>;
  if (line.kind === 'note') return <p className={styles.note}><b lang="en">Note</b> <span><KeepNames text={line.text} /></span></p>;
  return <div className={styles.voice}><b lang="en" dir="ltr">Voice Over</b><p><KeepNames text={line.text} /></p></div>;
}

/**
 * A script to read on its own. It opens on a slate, then runs as a screenplay page. The scene bar and the margin fill
 * with ink as the visitor reads, and choosing a character marks their lines the way an actor marks a part.
 */
export function ScriptSheet({ post, lang, title, caption, arabic }: { post: ScriptProject; lang: Language; title: ReactNode; caption: ReactNode; arabic: string }) {
  const t = (en: string, ar: string) => pick(lang, en, ar);
  const { script } = post;
  const pages = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(-1);
  const [part, setPart] = useState<string | null>(null);
  const number = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en');
  const cast = [...new Set(script.scenes.flatMap((scene) => scene.lines.flatMap((line) => (line.kind === 'dialogue' ? line.speaker : []))))];
  const numbered = script.scenes.filter((scene) => scene.heading.startsWith('المشهد'));
  const original = script.concept !== post.title[lang] && script.concept !== post.title.en;
  const inArabic = script.language === 'ar';

  // Reading position. The styles are written straight to the elements, so scrolling never re-renders the script.
  useEffect(() => {
    const root = pages.current;
    if (!root) return;
    const sections = [...root.querySelectorAll<HTMLElement>('[data-section]')];
    const marks = [...root.querySelectorAll<HTMLElement>('nav button')];
    let frame = 0;
    const measure = () => {
      frame = 0;
      // A little below where a chosen scene comes to rest: under the header and the scene bar.
      const line = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 80;
      let current = -1;
      sections.forEach((section, i) => {
        const { top, height } = section.getBoundingClientRect();
        const read = Math.min(1, Math.max(0, (line - top) / height)).toFixed(3);
        section.style.setProperty('--read', read);
        marks[i].style.setProperty('--read', read);
        if (top <= line) current = i;
      });
      setNow(current);
    };
    const queue = () => { frame ||= requestAnimationFrame(measure); };
    queue();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);

  const sections = [
    ...script.scenes.map((scene) => {
      const n = numbered.indexOf(scene);
      return { name: scene.heading, mark: n < 0 ? <Clapperboard size={16} aria-hidden="true" /> : number.format(n + 1) };
    }),
    { name: t('My caption', 'الكابشن بتاعي'), mark: <PenLine size={16} aria-hidden="true" /> },
  ];
  const go = (index: number) => pages.current?.querySelectorAll('[data-section]')[index].scrollIntoView({ block: 'start' });

  return (
    <div className={styles.script}>
      <header className={styles.slate}>
        <span className={styles.clap} aria-hidden="true" />
        <div className={styles.name}>
          {title}
          {original && <p className={`${styles.original} ${arabic}`} lang="ar" dir="rtl">{script.concept}</p>}
          <p className={styles.premise}>{post.note[lang]}</p>
        </div>
        <dl>
          <div><dt>{t('Written by', 'كتابة')}</dt><dd>{t('Shimaa Essam', 'شيماء عصام')}</dd></div>
          <div><dt>{t('Campaign', 'الحملة')}</dt><dd><bdi>{script.campaign[lang]}</bdi></dd></div>
          <div><dt>{t('Scenes', 'المشاهد')}</dt><dd>{number.format(numbered.length)}</dd></div>
          <div><dt>{t('Language', 'اللغة')}</dt><dd>{t('Egyptian Arabic', 'عامية مصرية')}</dd></div>
        </dl>
      </header>

      <div ref={pages} className={styles.pages}>
        <nav className={styles.bar} aria-label={t('Scenes', 'المشاهد')}>
          {sections.map(({ name, mark }, i) => (
            <button key={name} type="button" aria-label={name} title={name} aria-current={now === i ? 'true' : undefined} onClick={() => go(i)}>{mark}</button>
          ))}
        </nav>

        <div className={styles.cast} role="group" aria-label={t('Mark a character’s lines', 'علّم على كلام شخصية')}>
          <span aria-hidden="true">{t('Mark a part', 'علّم على دور')}</span>
          {cast.map((name) => (
            <button key={name} type="button" aria-pressed={part === name} onClick={() => setPart(part === name ? null : name)}><bdi className={arabic} lang={script.language}>{name}</bdi></button>
          ))}
        </div>

        <ol className={`${styles.scenes} ${inArabic ? arabic : ''}`} lang={script.language} dir={inArabic ? 'rtl' : 'ltr'} data-part={part ? '' : undefined}>
          {script.scenes.map((scene, i) => (
            <li key={scene.heading} data-section data-now={now === i ? '' : undefined}>
              <h4>{scene.heading}</h4>
              {scene.lines.map((line, n) => <Line key={n} line={line} part={part} />)}
            </li>
          ))}
        </ol>

        <section className={styles.caption} data-section aria-label={t('My caption', 'الكابشن بتاعي')} style={{ '--read': 0 } as CSSProperties}>
          {caption}
        </section>
      </div>
    </div>
  );
}
