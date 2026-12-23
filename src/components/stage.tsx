/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { Clapperboard, Pause, PenLine, Play, ScrollText } from 'lucide-react';
import { filmOf, type Film, type Reel, type Script, type ScriptProject } from '@/lib/agencies';
import type { Language } from '@/lib/content';
import { clock, cuesOf, pace, readingLength, type Clock, type Cue } from '@/lib/cues';
import { asset, pick } from '@/lib/site';
import { settle, useFollow } from './follow';
import { Screen, useFilm } from './screen';
import { castOf, ScriptPage, sideOf } from './script-page';
import styles from './stage.module.css';

type Props = { post: Reel | ScriptProject; lang: Language; title: ReactNode; caption: ReactNode; original: ReactNode; arabic: string };

/**
 * Where a script or a Reel is performed: the words and the published video side by side, one scene at a time.
 * A script whose video isn't on the site can be played as a reading instead.
 */
export function Stage(props: Props) {
  const film = filmOf(props.post);
  return film ? <Screening {...props} film={film} /> : props.post.kind === 'script' ? <Reading {...props} script={props.post.script} /> : null;
}

function Screening({ film, ...props }: Props & { film: Film }) {
  const { video, ...player } = useFilm(film.video.seconds);
  const { post, lang } = props;
  const script = post.kind === 'script' ? post.script : undefined;
  const cues = useMemo(() => (script ? cuesOf(script, true) : []), [script]);
  const marks = cues.flatMap((cue, i) => (i > 0 && cue.scene !== cues[i - 1].scene ? cue.at : []));
  return <Floor {...props} script={script} cues={cues} clock={player.film} filmed
    screen={<Screen video={video} player={player} film={film} source={post.source} title={post.title[lang]} lang={lang} marks={marks} />} />;
}

function Reading({ script, ...props }: Props & { script: Script }) {
  const cues = useMemo(() => cuesOf(script, false), [script]);
  const length = readingLength(script);
  const [time, setTime] = useState(0);
  const [on, setOn] = useState(false);
  const [started, setStarted] = useState(false);
  const running = on && time < length;
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const passed = (now - last) / 1000;
      last = now;
      setTime((at) => Math.min(length, at + passed));
    }, 200);
    return () => clearInterval(timer);
  }, [running, length]);
  const play = () => {
    if (time >= length) setTime(0);
    setStarted(true);
    setOn(true);
  };
  const toggle = () => (running ? setOn(false) : play());
  return <Floor {...props} script={script} cues={cues} clock={{ time, length, running, started, play, toggle, seek: setTime }}
    start={
      <div className={styles.start}>
        <button type="button" onClick={toggle}>
          {running ? <Pause size={16} fill="currentColor" aria-hidden="true" /> : <Play size={16} fill="currentColor" aria-hidden="true" />}
          {running ? pick(props.lang, 'Pause', 'إيقاف مؤقت') : pick(props.lang, 'Play the script', 'شغّل السكريبت')} <span dir="ltr">{clock(length)}</span>
        </button>
      </div>
    } />;
}

function Floor({ post, lang, title, caption, original, arabic, script, cues, clock: player, filmed = false, screen, start }: Props & {
  script?: Script; cues: Cue[]; clock: Clock; filmed?: boolean; screen?: ReactNode; start?: ReactNode;
}) {
  const t = (en: string, ar: string) => pick(lang, en, ar);
  const words = useRef<HTMLDivElement>(null);
  const [panel, setPanel] = useState<'script' | 'caption'>(script ? 'script' : 'caption');
  const [part, setPart] = useState<string | null>(null);
  const [way, setWay] = useState(1);

  // A jump can land a hair before the second it was sent to.
  const index = cues.findLastIndex((cue) => cue.at <= player.time + 0.05);
  const now = cues[index];
  const playing = now?.scene ?? 0;
  const [scene, setScene] = useState(playing);
  const [heard, setHeard] = useState(playing);
  // The page follows the scene being played. A scene chosen by hand stays until the next one begins.
  if (playing !== heard) {
    setHeard(playing);
    setWay(playing > scene ? 1 : -1);
    setScene(playing);
  }

  const scenes = script?.scenes ?? [];
  const starts = scenes.map((_, s) => cues.find((cue) => cue.scene === s)?.at);
  const share = (from: number, to: number) => Math.min(1, Math.max(0, (player.time - from) / (to - from)));
  const played = (s: number) => {
    const from = starts[s];
    return player.started && from !== undefined ? share(from, starts.slice(s + 1).find((at) => at !== undefined) ?? player.length) : 0;
  };
  const line = now && script?.scenes[now.scene].lines[now.line];
  // In a reading, the light turns to whoever is speaking.
  const light = script && !filmed && player.running ? sideOf(castOf(script), line) : undefined;
  const progress = now && line ? share(now.at, Math.min(cues[index + 1]?.at ?? player.length, now.at + pace(line))) : 0;
  useFollow(words, { on: panel === 'script', running: player.running, started: player.started, scene, cue: index });

  function choose(next: number) {
    setPanel('script');
    if (next !== scene) setWay(next > scene ? 1 : -1);
    setScene(next);
    settle(words.current);
    const at = starts[next];
    if (at === undefined) return;
    player.seek(at);
    setHeard(next);
  }
  function playFrom(at: number) {
    player.seek(at);
    player.play();
  }

  const number = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en');
  const numbered = scenes.filter((item) => item.heading.startsWith('المشهد'));

  return (
    <div className={styles.stage} data-mode={script ? (filmed ? 'film' : 'reading') : 'reel'} data-started={player.started ? '' : undefined}>
      <div className={styles.head}>
        {title}
        {script && script.concept !== post.title[lang] && script.concept !== post.title.en && <p className={arabic} lang="ar" dir="rtl">{script.concept}</p>}
      </div>
      <p className={styles.premise}>{post.note[lang]}</p>
      {start}
      {screen}

      {script && (
        <nav className={styles.rail} aria-label={t('Scenes', 'المشاهد')}>
          {scenes.map(({ heading, still }, s) => {
            const n = numbered.indexOf(scenes[s]) + 1;
            const at = filmed ? starts[s] : undefined;
            const name = heading.split('–')[1]?.trim();
            return (
              <button key={heading} type="button" aria-current={scene === s && panel === 'script' ? 'true' : undefined} data-leaf={still ? undefined : ''}
                style={{ '--read': played(s) } as CSSProperties} onClick={() => choose(s)}>
                {still && <img src={asset(still)} alt="" width="264" height="176" />}
                <b aria-hidden="true">{n ? number.format(n) : <Clapperboard size={15} />}</b>
                {at !== undefined && <small aria-hidden="true" dir="ltr">{clock(Math.round(at))}</small>}
                {filmed && at === undefined && <small aria-hidden="true"><ScrollText size={15} /></small>}
                {!filmed && name && <small aria-hidden="true" className={arabic} lang="ar">{name}</small>}
                <span className="sr-only">{n ? t(`Scene ${n}`, heading) : t('Opening', heading)}{at !== undefined ? ` ${clock(Math.round(at))}` : filmed ? t(', only in the script', '، في السكريبت بس') : ''}</span>
              </button>
            );
          })}
        </nav>
      )}

      <div ref={words} className={styles.words}>
        {script ? <Tabs lang={lang} panel={panel} onPanel={setPanel} /> : <p className={styles.label}><PenLine size={16} aria-hidden="true" />{t('My caption', 'الكابشن بتاعي')}</p>}
        <div className={styles.board}>
          {script && <span key={`${panel}-${scene}`} className={styles.clap} aria-hidden="true" />}
          <div className={styles.page} data-light={light} style={{ '--way': way } as CSSProperties}>
            {script && (
              <div id="panel-script" role="tabpanel" aria-labelledby="tab-script" inert={panel !== 'script'}>
                <ScriptPage script={script} lang={lang} arabic={arabic} scene={scene} starts={starts} filmed={filmed} live={player.started} running={player.running}
                  now={now} progress={progress} part={part} onPart={setPart} onPlay={playFrom} onTurn={(by) => choose(scene + by)} />
              </div>
            )}
            <div {...(script ? { id: 'panel-caption', role: 'tabpanel', 'aria-labelledby': 'tab-caption', inert: panel !== 'caption' } : {})} className={styles.caption} dir={post.language === 'ar' ? 'rtl' : 'ltr'}>{caption}</div>
          </div>
        </div>
      </div>

      <div className={styles.credits}>
        {script && (
          <p>
            {t('Written by Shimaa Essam in Egyptian Arabic.', 'كتابة شيماء عصام، بالعامية المصرية.')} {t('Campaign:', 'الحملة:')} <bdi>{script.campaign[lang]}</bdi>.
            {filmed && <> {t('Some lines are worded differently in the published video.', 'بعض الجمل اتقالت بصيغة مختلفة في الفيديو المنشور.')}</>}
          </p>
        )}
        {original}
      </div>
    </div>
  );
}

/** The script and the caption are different pieces of writing, so they share the page but never the same label. */
function Tabs({ lang, panel, onPanel }: { lang: Language; panel: 'script' | 'caption'; onPanel: (panel: 'script' | 'caption') => void }) {
  const tabs = [
    { id: 'script', label: pick(lang, 'My script', 'السكريبت بتاعي'), icon: <ScrollText size={16} aria-hidden="true" /> },
    { id: 'caption', label: pick(lang, 'My caption', 'الكابشن بتاعي'), icon: <PenLine size={16} aria-hidden="true" /> },
  ] as const;
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 'script' : event.key === 'End' ? 'caption' : panel === 'script' ? 'caption' : 'script';
    onPanel(next);
    event.currentTarget.querySelector<HTMLElement>(`#tab-${next}`)?.focus();
  }
  return (
    <div className={styles.tabs} role="tablist" aria-label={pick(lang, 'What I wrote', 'اللي كتبته')} data-panel={panel} onKeyDown={onKeyDown}>
      {tabs.map((tab) => (
        <button key={tab.id} type="button" role="tab" id={`tab-${tab.id}`} aria-selected={panel === tab.id} aria-controls={`panel-${tab.id}`} tabIndex={panel === tab.id ? 0 : -1} onClick={() => onPanel(tab.id)}>
          {tab.icon}{tab.label}
        </button>
      ))}
    </div>
  );
}
