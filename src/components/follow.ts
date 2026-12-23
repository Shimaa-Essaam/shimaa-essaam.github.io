import { useEffect, useRef, type RefObject } from 'react';

/** Where the words rest: below the site header and, on a phone, below the pinned video. */
function restOf(words: HTMLElement) {
  const pinned = parseFloat(getComputedStyle(words).scrollMarginTop);
  return { pinned, rest: parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + pinned };
}

/** Back to the top of the words, if it has gone above the screen or under a pinned video. */
export function settle(words: HTMLElement | null) {
  if (words && words.getBoundingClientRect().top < restOf(words).rest - 4) words.scrollIntoView();
}

/**
 * Keeps the page with the performance for someone who is reading along. On a phone the script comes up to the video when it
 * starts, a new scene opens at its top, and a line just below the screen moves up. Someone looking elsewhere is left alone.
 */
export function useFollow(words: RefObject<HTMLElement | null>, { on, running, started, scene, cue }: {
  on: boolean; running: boolean; started: boolean; scene: number;
  /** Changes with every line that is heard. */
  cue: number;
}) {
  const last = useRef({ running: false, started: false, scene, moving: 0 });
  useEffect(() => {
    const before = last.current;
    last.current = { running, started, scene, moving: before.moving };
    const page = words.current;
    if (!on || !running || !page) return;
    const { top, bottom } = page.getBoundingClientRect();
    const { pinned, rest } = restOf(page);
    const begins = !before.running && pinned > 0 && (top > rest + 60 || (!before.started && top < rest));
    const turns = before.running && before.scene !== scene && top < rest && bottom > rest + 80;
    const line = page.querySelector('[data-on] [data-now]')?.getBoundingClientRect();
    const below = line ? line.bottom + 24 - innerHeight : 0;
    if (begins || turns) page.scrollIntoView();
    // A second move would cut the first one short.
    else if (below > 0 && below < innerHeight * 0.35 && performance.now() > before.moving) scrollBy({ top: below + 60 });
    else return;
    last.current.moving = performance.now() + 900;
  }, [words, on, running, started, scene, cue]);
}
