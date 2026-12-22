'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { Clapperboard, Maximize, Pause, PenLine, Play, ScrollText, Volume2, VolumeX } from 'lucide-react';
import type { Publication, Script } from '@/lib/agencies';
import type { Language } from '@/lib/content';
import { asset, pick } from '@/lib/site';
import { KeepNames } from './motion';
import styles from './reel-sheet.module.css';

type Reel = Extract<Publication, { video: object }>;
type Status = 'idle' | 'loading' | 'playing' | 'paused' | 'failed';

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

/**
 * A published Reel beside the words Shimaa wrote for it. The video, the original script and the caption are three
 * separate pieces, so each has its own label. When the script's scene times are known, the page follows the video:
 * ink fills the margin as each scene plays, and a scene's time plays the video from there.
 */
export function ReelSheet({ post, lang, intro, caption, original, sequence, arabic }: { post: Reel; lang: Language; intro: ReactNode; caption: ReactNode; original: ReactNode; sequence: ReactNode; arabic: string }) {
  const t = (en: string, ar: string) => pick(lang, en, ar);
  const player = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  // A position chosen before the file has loaded; nothing is downloaded until the visitor presses play.
  const pending = useRef<number | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(post.video.seconds);
  const [muted, setMuted] = useState(false);
  const { script } = post;
  const running = status === 'playing' || status === 'loading';
  const src = asset(post.video.file);
  const scenes = script?.scenes ?? [];

  // Fullscreen hands over to the browser's own controls, clicks included, and leaving the post stops the sound.
  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const sync = () => { video.controls = document.fullscreenElement === video; };
    video.addEventListener('fullscreenchange', sync);
    return () => {
      video.removeEventListener('fullscreenchange', sync);
      video.pause();
    };
  }, []);

  // A rejected play() is reported by the pause and error events below.
  const play = () => { player.current?.play().catch(() => {}); };
  const toggle = () => (running ? player.current?.pause() : play());

  function seek(at: number) {
    const video = player.current;
    if (!video) return;
    setTime(at);
    if (video.readyState > 0) video.currentTime = at;
    else pending.current = at;
  }

  function playScene(at: number) {
    seek(at);
    play();
    // On a phone the video is above the script, so bring it back into view.
    const box = frame.current?.getBoundingClientRect();
    if (box && (box.top < 0 || box.bottom > innerHeight)) frame.current?.scrollIntoView({ block: 'center' });
  }

  function enlarge() {
    const video = player.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (video?.requestFullscreen) video.requestFullscreen().catch(() => {});
    // An iPhone can only enlarge a video that has started loading, and it needs a tap to load one.
    else if (video?.readyState) video.webkitEnterFullscreen?.();
    else play();
  }

  return (
    <div className={styles.reel} data-script={script ? '' : undefined}>
      <div className={styles.intro}>{intro}</div>

      <div className={styles.film}>
        <figure>
          <div ref={frame} className={styles.frame} data-status={status} onClick={() => { if (!player.current?.controls) toggle(); }}>
            <video
              ref={player}
              src={src}
              poster={asset(post.preview)}
              preload="none"
              playsInline
              width="720"
              height="1280"
              aria-label={`${post.title[lang]}. ${post.alt[lang]}`}
              onPlay={(event) => setStatus(event.currentTarget.readyState > 2 ? 'playing' : 'loading')}
              onPlaying={() => setStatus('playing')}
              onWaiting={() => setStatus('loading')}
              onPause={() => setStatus((current) => (current === 'failed' ? current : 'paused'))}
              onError={() => setStatus('failed')}
              onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
              onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
              onLoadedMetadata={(event) => {
                setLength(event.currentTarget.duration);
                if (pending.current !== null) event.currentTarget.currentTime = pending.current;
                pending.current = null;
              }}
            >
              <a href={src}>{t('Open video', 'فتح الفيديو')}</a>
            </video>
            <span className={styles.disc} aria-hidden="true"><Play size={26} fill="currentColor" /></span>
          </div>

          {/* Time runs left to right on a video in both languages. */}
          <div className={styles.controls} role="group" aria-label={t('Video controls', 'التحكم في الفيديو')} dir="ltr">
            <div className={styles.track} style={{ '--at': time / length } as CSSProperties}>
              <input type="range" min={0} max={length} step={0.1} value={Math.min(time, length)} onChange={(event) => seek(Number(event.target.value))}
                aria-label={t('Position in the video', 'مكان التشغيل في الفيديو')} aria-valuetext={`${clock(time)} / ${clock(length)}`} />
              {scenes.map((scene) => scene.at !== undefined && <i key={scene.at} style={{ '--at': scene.at / length } as CSSProperties} />)}
            </div>
            <button type="button" className={styles.play} onClick={toggle} aria-label={running ? t('Pause', 'إيقاف مؤقت') : t('Play the video', 'تشغيل الفيديو')}>
              {running ? <Pause size={18} fill="currentColor" aria-hidden="true" /> : <Play size={18} fill="currentColor" aria-hidden="true" />}
            </button>
            <span className={styles.time}><strong>{clock(time)}</strong> / {clock(length)}</span>
            <button type="button" aria-pressed={muted} aria-label={t('Mute', 'كتم الصوت')} onClick={() => { if (player.current) player.current.muted = !muted; }}>
              {muted ? <VolumeX size={19} aria-hidden="true" /> : <Volume2 size={19} aria-hidden="true" />}
            </button>
            <button type="button" aria-label={t('Full screen', 'ملء الشاشة')} onClick={enlarge}><Maximize size={18} aria-hidden="true" /></button>
          </div>
          <figcaption><Clapperboard size={16} aria-hidden="true" />{t('Published video', 'الفيديو زي ما اتنشر')}</figcaption>
          {original}
          {status === 'failed' && (
            <p role="alert" className={styles.failed}>
              {t('The video didn’t load.', 'الفيديو ماحمّلش.')} <a href={post.source} target="_blank" rel="noopener noreferrer">{t('Watch it on Facebook', 'اتفرج عليه على فيسبوك')}</a>
            </p>
          )}
        </figure>
        {sequence}
      </div>

      <div className={styles.words}>
        {script
          ? <Words lang={lang} caption={caption} script={<ScriptPage script={script} lang={lang} arabic={arabic} time={time} length={length} onPlay={playScene} />} />
          : <><p className={styles.label}><PenLine size={17} aria-hidden="true" />{t('My caption', 'الكابشن بتاعي')}</p>{caption}</>}
      </div>
    </div>
  );
}

/** The script and the caption are different deliverables, so they share the space but never the same label. */
function Words({ lang, script, caption }: { lang: Language; script: ReactNode; caption: ReactNode }) {
  const [panel, setPanel] = useState<'script' | 'caption'>('script');
  const tabs = [
    { id: 'script', label: pick(lang, 'My script', 'السكريبت بتاعي'), icon: <ScrollText size={17} aria-hidden="true" /> },
    { id: 'caption', label: pick(lang, 'My caption', 'الكابشن بتاعي'), icon: <PenLine size={17} aria-hidden="true" /> },
  ] as const;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 'script' : event.key === 'End' ? 'caption' : panel === 'script' ? 'caption' : 'script';
    setPanel(next);
    event.currentTarget.querySelector<HTMLElement>(`#tab-${next}`)?.focus();
  }

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label={pick(lang, 'What I wrote', 'اللي كتبته')} data-panel={panel} onKeyDown={onKeyDown}>
        {tabs.map((tab) => (
          <button key={tab.id} type="button" role="tab" id={`tab-${tab.id}`} aria-selected={panel === tab.id} aria-controls={`panel-${tab.id}`}
            tabIndex={panel === tab.id ? 0 : -1} onClick={() => setPanel(tab.id)}>
            {tab.icon}{tab.label}
          </button>
        ))}
      </div>
      <div key={panel} role="tabpanel" id={`panel-${panel}`} aria-labelledby={`tab-${panel}`} tabIndex={0} className={styles.panel}>
        {panel === 'script' ? script : caption}
      </div>
    </>
  );
}

function ScriptPage({ script, lang, arabic, time, length, onPlay }: { script: Script; lang: Language; arabic: string; time: number; length: number; onPlay: (at: number) => void }) {
  const t = (en: string, ar: string) => pick(lang, en, ar);
  const { scenes } = script;
  return (
    <>
      <dl className={styles.slate}>
        <div><dt>{t('Campaign', 'الحملة')}</dt><dd lang="en" dir="ltr">{script.campaign}</dd></div>
        <div><dt>{t('Creative concept', 'الفكرة')}</dt><dd lang="en" dir="ltr">{script.concept}</dd></div>
      </dl>
      <ol className={`${styles.scenes} ${script.language === 'ar' ? arabic : ''}`} lang={script.language} dir={script.language === 'ar' ? 'rtl' : 'ltr'}>
        {scenes.map(({ heading, at, lines }, i) => {
          const end = scenes[i + 1]?.at ?? length;
          const read = at === undefined ? 0 : Math.min(1, Math.max(0, (time - at) / (end - at)));
          return (
            <li key={heading} data-now={read > 0 && read < 1 ? '' : undefined} style={{ '--read': read } as CSSProperties}>
              <div className={styles.heading}>
                <h4>{heading}</h4>
                {at !== undefined && (
                  <button type="button" onClick={() => onPlay(at)} lang={lang} aria-label={`${t('Play the video from', 'شغّل الفيديو من')} ${heading}, ${clock(at)}`}>
                    <Play size={11} fill="currentColor" aria-hidden="true" />{clock(at)}
                  </button>
                )}
              </div>
              {lines.map((line, n) => line.kind === 'dialogue'
                ? <p key={n} className={styles.dialogue}><b>{line.speaker}:</b> <span><KeepNames text={line.text} /></span></p>
                : line.kind === 'direction'
                  ? <p key={n} className={styles.direction}><KeepNames text={line.text} /></p>
                  : <div key={n} className={styles.voice}><b lang="en" dir="ltr">Voice Over</b><p><KeepNames text={line.text} /></p></div>)}
            </li>
          );
        })}
      </ol>
      <p className={styles.aside}>{t('This is the original script. Some lines are worded differently in the published video.', 'ده السكريبت الأصلي. بعض الجمل اتقالت بصيغة مختلفة في الفيديو المنشور.')}</p>
    </>
  );
}
