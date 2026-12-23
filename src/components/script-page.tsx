import { type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, Play, ScrollText } from 'lucide-react';
import type { Script, ScriptLine } from '@/lib/agencies';
import type { Language } from '@/lib/content';
import { clock } from '@/lib/cues';
import { pick } from '@/lib/site';
import { KeepNames } from './motion';
import styles from './stage.module.css';

/** Directions inside a line, such as "(بيسكت شوية)", are set quieter than the words to be spoken. The text is unchanged. */
function Said({ text }: { text: string }) {
  return <span className={styles.said}>{text.split(/(\([^)]*\))/).map((part, i) => (i % 2 ? <span key={i} className={styles.aside}><KeepNames text={part} /></span> : <KeepNames key={i} text={part} />))}</span>;
}

function Line({ line, now, read, marked, side, row }: { line: ScriptLine; now: boolean; read: number; marked: boolean; side?: 'one' | 'two'; row?: string }) {
  const look = {
    className: `${styles.line} ${styles[line.kind]}`, 'data-now': now ? '' : undefined, 'data-marked': marked ? '' : undefined, 'data-side': side,
    style: { '--read': read, gridRow: row } as CSSProperties,
  };
  const said = <Said text={line.text} />;
  if (line.kind === 'dialogue') return <p {...look}><b>{line.speaker}:</b> <span>{said}</span></p>;
  if (line.kind === 'direction') return <p {...look}>{said}</p>;
  if (line.kind === 'note') return <p {...look}><b lang="en">Note</b> <span>{said}</span></p>;
  return <div {...look}><b lang="en" dir="ltr">Voice Over</b><p>{said}</p></div>;
}

/** Who sits where when a script for two is read across a table. */
export const sideOf = (cast: string[], line: ScriptLine | undefined) => (line?.kind === 'dialogue' ? (cast.indexOf(line.speaker) ? 'two' : 'one') : undefined);
export const castOf = ({ scenes }: Script) => [...new Set(scenes.flatMap((scene) => scene.lines.flatMap((line) => (line.kind === 'dialogue' ? line.speaker : []))))];

/** A short scene is set large and a long one small, so every scene fills the same page. */
function sizeOf(lines: ScriptLine[]) {
  const amount = lines.reduce((sum, line) => sum + 20 + line.text.length, 0);
  return amount < 170 ? 'largest' : amount < 280 ? 'large' : amount < 450 ? 'medium' : 'small';
}

/**
 * The original script, one scene at a time. Every scene is in the page, so its height never jumps and the whole text is
 * always there to search. As the script plays, ink runs down the margin and a highlighter follows the line being heard.
 */
export function ScriptPage({ script, lang, arabic, scene, starts, filmed, live, running, now, progress, part, onPart, onPlay, onTurn }: {
  script: Script; lang: Language; arabic: string; scene: number;
  /** Where each scene begins, and whether that is a time in a film. */
  starts: (number | undefined)[]; filmed: boolean;
  live: boolean; running: boolean; now: { scene: number; line: number } | undefined; progress: number;
  part: string | null; onPart: (name: string | null) => void; onPlay: (at: number) => void; onTurn: (by: number) => void;
}) {
  const t = (en: string, ar: string) => pick(lang, en, ar);
  const { scenes, language } = script;
  const cast = castOf(script);
  const table = !filmed && cast.length === 2;
  const inked = (s: number, n: number) => {
    if (!live || !now || starts[s] === undefined || s > now.scene) return 0;
    return s < now.scene || n < now.line ? 1 : n > now.line ? 0 : progress;
  };
  return (
    <>
      <ol className={`${styles.scenes} ${language === 'ar' ? arabic : ''}`} lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}
        data-live={running && scene === now?.scene ? '' : undefined} data-part={part ? '' : undefined} data-table={table ? '' : undefined}>
        {scenes.map(({ heading, lines }, s) => {
          const at = filmed ? starts[s] : undefined;
          return (
            <li key={heading} data-size={sizeOf(lines)} data-on={s === scene ? '' : undefined} inert={s !== scene}>
              <header>
                <h4>{heading}</h4>
                {at !== undefined && (
                  <button type="button" lang={lang} onClick={() => onPlay(at)} aria-label={`${t('Play the video from', 'شغّل الفيديو من')} ${heading} ${clock(Math.round(at))}`}>
                    <Play size={11} fill="currentColor" aria-hidden="true" />{clock(Math.round(at))}
                  </button>
                )}
                {filmed && at === undefined && <span lang={lang} dir="auto"><ScrollText size={15} aria-hidden="true" />{t('Only in the script', 'في السكريبت بس')}</span>}
              </header>
              {lines.map((line, n) => (
                <Line key={n} line={line} now={live && now?.scene === s && now.line === n} read={inked(s, n)} marked={line.kind === 'dialogue' && line.speaker === part}
                  // Across a table, an answer starts beside the end of the question.
                  side={table ? sideOf(cast, line) : undefined} row={table ? `${n + 2} / span ${line.kind === 'dialogue' && lines[n + 1]?.kind === 'dialogue' ? 2 : 1}` : undefined} />
              ))}
            </li>
          );
        })}
      </ol>
      <div className={styles.foot}>
        <button type="button" onClick={() => onTurn(-1)} disabled={scene === 0} aria-label={t('Previous scene', 'المشهد السابق')}><ArrowLeft className="flip-rtl" size={18} aria-hidden="true" /></button>
        <div role="group" aria-label={t('Mark a character’s lines', 'علّم على كلام شخصية')}>
          {cast.map((name) => (
            <button key={name} type="button" className={arabic} lang={language} aria-pressed={part === name} onClick={() => onPart(part === name ? null : name)}>{name}</button>
          ))}
        </div>
        <button type="button" onClick={() => onTurn(1)} disabled={scene === scenes.length - 1} aria-label={t('Next scene', 'المشهد التالي')}><ArrowRight className="flip-rtl" size={18} aria-hidden="true" /></button>
      </div>
    </>
  );
}
