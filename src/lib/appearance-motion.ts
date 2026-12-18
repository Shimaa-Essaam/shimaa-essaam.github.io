/**
 * Animates the moment a visitor changes appearance: the new colors open as a circle from the control
 * they pressed. Only the transition is new; the themes and palettes themselves are untouched.
 */
let latest: () => void = () => {};
let running = 0;

export function withAppearanceTransition(apply: () => void, origin?: Element | null) {
  const root = document.documentElement;
  // A quick second click skips the first transition, whose update may still run after the second's:
  // every update applies the most recent choice, so the last click always wins.
  latest = apply;
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply();
    return;
  }
  const box = origin?.getBoundingClientRect();
  const x = box ? box.left + box.width / 2 : innerWidth / 2;
  const y = box ? box.top + box.height / 2 : 0;
  root.style.setProperty('--vt-x', `${x}px`);
  root.style.setProperty('--vt-y', `${y}px`);
  root.style.setProperty('--vt-r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
  root.classList.add('theme-shift');
  running++;
  const transition = document.startViewTransition(() => latest());
  const done = () => {
    if (--running === 0) root.classList.remove('theme-shift');
  };
  transition.ready.catch(() => {});
  transition.finished.then(done, done);
}
