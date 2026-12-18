import { Fragment, ViewTransition, type CSSProperties, type ReactNode } from 'react';

/**
 * Motion primitives shared by server and client components. Every effect starts from content that is
 * already in the markup, so the page reads correctly with JavaScript or animation turned off.
 */

const travel = { 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'page' };

/** Page content enters and leaves through the browser's View Transitions; the header stays still. */
export function PageTransition({ children }: { children: ReactNode }) {
  return <ViewTransition enter={travel} exit={travel} default="none">{children}</ViewTransition>;
}

/** Splits a headline into words that rise in sequence. Spaces stay real, so wrapping and copying are unchanged. */
export function Words({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="word" style={{ '--i': from + i } as CSSProperties}>{word}</span>
    </Fragment>
  ));
}

/**
 * The accent phrase is written out like a line being typed. CSS clips the real text, so screen readers,
 * search engines and layout always see the whole phrase; only the visible ink is revealed.
 */
export function Typed({ text, delay = 0 }: { text: string; delay?: number }) {
  const steps = Array.from(text).length;
  return (
    <em className="typed" style={{ '--steps': steps, '--type-delay': `${delay}ms` } as CSSProperties}>
      <span>{text}</span>
    </em>
  );
}
