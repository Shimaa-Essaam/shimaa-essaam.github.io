'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Clapperboard, Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { Film, Publication } from '@/lib/agencies';
import type { Language } from '@/lib/content';
import { asset, pick } from '@/lib/site';
import styles from './reel-sheet.module.css';

type Status = 'idle' | 'loading' | 'playing' | 'paused' | 'failed';

export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

/** A published video beside the caption Shimaa wrote for it. The words come first; the video plays only when asked. */
export function ReelSheet({ post, lang, copy }: { post: Film & Pick<Publication, 'title' | 'source'>; lang: Language; copy: ReactNode }) {
  const t = (en: string, ar: string) => pick(lang, en, ar);
  const player = useRef<HTMLVideoElement>(null);
  // A position chosen before the file has loaded; nothing is downloaded until the visitor presses play.
  const pending = useRef<number | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(post.video.seconds);
  const [muted, setMuted] = useState(false);
  const running = status === 'playing' || status === 'loading';
  const src = asset(post.video.file);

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

  function enlarge() {
    const video = player.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (video?.requestFullscreen) video.requestFullscreen().catch(() => {});
    // An iPhone can only enlarge a video that has started loading, and it needs a tap to load one.
    else if (video?.readyState) video.webkitEnterFullscreen?.();
    else play();
  }

  return (
    <div className={styles.reel}>
      {copy}

      <div className={styles.film}>
        <figure>
          <div className={styles.frame} data-status={status} onClick={() => { if (!player.current?.controls) toggle(); }}>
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
          {status === 'failed' && (
            <p role="alert" className={styles.failed}>
              {t('The video didn’t load.', 'الفيديو ماحمّلش.')} <a href={post.source} target="_blank" rel="noopener noreferrer">{t('Watch it on Facebook', 'اتفرج عليه على فيسبوك')}</a>
            </p>
          )}
        </figure>
      </div>
    </div>
  );
}
