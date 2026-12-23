'use client';

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { Film } from '@/lib/agencies';
import type { Language } from '@/lib/content';
import { clock, type Clock } from '@/lib/cues';
import { asset, pick } from '@/lib/site';
import styles from './stage.module.css';

type Status = 'idle' | 'loading' | 'playing' | 'paused' | 'failed';

/** The video's state, read from its own events. Nothing downloads or plays until the visitor asks. */
export function useFilm(seconds: number) {
  const video = useRef<HTMLVideoElement>(null);
  // A position chosen before the file has loaded.
  const pending = useRef<number | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(seconds);
  const [muted, setMuted] = useState(false);
  const running = status === 'playing' || status === 'loading';

  // Fullscreen hands over to the browser's own controls, clicks included, and leaving the post stops the sound.
  useEffect(() => {
    const film = video.current;
    if (!film) return;
    const sync = () => { film.controls = document.fullscreenElement === film; };
    film.addEventListener('fullscreenchange', sync);
    return () => {
      film.removeEventListener('fullscreenchange', sync);
      film.pause();
    };
  }, []);

  // A rejected play() is reported by the pause and error events below.
  const play = () => { video.current?.play().catch(() => {}); };
  const seek = (at: number) => {
    const film = video.current;
    if (!film) return;
    setTime(at);
    if (film.readyState > 0) film.currentTime = at;
    else pending.current = at;
  };
  const film: Clock = { time, length, running, started: status !== 'idle', play, seek, toggle: () => (running ? video.current?.pause() : play()) };

  return {
    video, film, status, muted,
    mute() {
      const film = video.current;
      if (film) film.muted = !film.muted;
    },
    enlarge() {
      const film = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
      if (film?.requestFullscreen) film.requestFullscreen().catch(() => {});
      // An iPhone can only enlarge a video that has started loading, and it needs a tap to load one.
      else if (film?.readyState) film.webkitEnterFullscreen?.();
      else play();
    },
    events: {
      onPlay: () => setStatus((video.current?.readyState ?? 0) > 2 ? 'playing' : 'loading'),
      onPlaying: () => setStatus('playing'),
      onWaiting: () => setStatus('loading'),
      onPause: () => setStatus((current) => (current === 'failed' ? current : 'paused')),
      onError: () => setStatus('failed'),
      // While the video jumps it can still report the time it is leaving.
      onTimeUpdate: () => { if (video.current && !video.current.seeking) setTime(video.current.currentTime); },
      onVolumeChange: () => setMuted(video.current?.muted ?? false),
      onLoadedMetadata() {
        const film = video.current;
        if (!film) return;
        setLength(film.duration);
        if (pending.current !== null) film.currentTime = pending.current;
        pending.current = null;
      },
    },
  };
}

/** The light of the film on the room around it: its poster at first, then the frame being played. */
function Glow({ video, poster, running }: { video: RefObject<HTMLVideoElement | null>; poster: string; running: boolean }) {
  const light = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const paint = light.current?.getContext('2d');
    if (!running || !paint || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Each frame is laid thinly over the last, so a cut in the video changes the light softly.
    paint.globalAlpha = 0.22;
    const timer = setInterval(() => { if (video.current) paint.drawImage(video.current, 0, 0, 18, 32); }, 90);
    return () => clearInterval(timer);
  }, [video, running]);
  return <span className={styles.glow} aria-hidden="true" style={{ backgroundImage: `url("${poster}")` }}><canvas ref={light} width="18" height="32" /></span>;
}

/** The published video. `marks` are the seconds where the script's scenes begin. */
export function Screen({ video, player, film, source, title, lang, marks }: {
  video: RefObject<HTMLVideoElement | null>; player: Omit<ReturnType<typeof useFilm>, 'video'>; film: Film; source: string; title: string; lang: Language; marks: number[];
}) {
  const t = (en: string, ar: string) => pick(lang, en, ar);
  const { status, muted, events } = player;
  const { time, length, running, toggle, seek } = player.film;
  const src = asset(film.video.file);
  const poster = asset(film.preview);
  return (
    <div className={styles.film}>
      <div className={styles.seat}>
        <Glow video={video} poster={poster} running={status === 'playing'} />
        <div className={styles.frame} data-status={status}>
          <video ref={video} src={src} poster={poster} preload="none" playsInline width="720" height="1280" aria-label={`${title}. ${film.alt[lang]}`}
            onClick={() => { if (!video.current?.controls) toggle(); }} {...events}>
            <a href={src}>{t('Open video', 'فتح الفيديو')}</a>
          </video>
          <span className={styles.disc} aria-hidden="true"><Play size={26} fill="currentColor" /></span>
          <button type="button" aria-pressed={muted} aria-label={t('Mute', 'كتم الصوت')} onClick={player.mute}>
            {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          </button>
          <button type="button" aria-label={t('Full screen', 'ملء الشاشة')} onClick={player.enlarge}><Maximize size={17} aria-hidden="true" /></button>
        </div>

        {/* Time runs left to right on a video in both languages. */}
        <div className={styles.controls} role="group" aria-label={t('Video controls', 'التحكم في الفيديو')} dir="ltr">
          <button type="button" onClick={toggle} aria-label={running ? t('Pause', 'إيقاف مؤقت') : t('Play the video', 'تشغيل الفيديو')}>
            {running ? <Pause size={18} fill="currentColor" aria-hidden="true" /> : <Play size={18} fill="currentColor" aria-hidden="true" />}
          </button>
          <div>
            <div className={styles.track} style={{ '--at': time / length } as CSSProperties}>
              <input type="range" min={0} max={length} step={0.1} value={Math.min(time, length)} onChange={(event) => seek(Number(event.target.value))}
                aria-label={t('Position in the video', 'مكان التشغيل في الفيديو')} aria-valuetext={`${clock(time)} / ${clock(length)}`} />
              {marks.map((at) => <i key={at} style={{ '--at': at / length } as CSSProperties} />)}
            </div>
            <p><strong>{clock(time)}</strong> <span>{clock(length)}</span></p>
          </div>
        </div>
        {status === 'failed' && (
          <p role="alert" className={styles.failed}>
            {t('The video didn’t load.', 'الفيديو ماحمّلش.')} <a href={source} target="_blank" rel="noopener noreferrer">{t('Watch it on Facebook', 'اتفرج عليه على فيسبوك')}</a>
          </p>
        )}
      </div>
    </div>
  );
}
