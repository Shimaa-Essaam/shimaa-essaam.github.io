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

/** Which script a word is written in, so CSS can keep words that run against the page direction inline. */
function script(word: string) {
  const latin = /[A-Za-z0-9]/.test(word);
  const arabic = /[\u0600-\u06FF]/.test(word);
  return latin && arabic ? 'mixed' : latin ? 'latin' : arabic ? 'arabic' : undefined;
}

/**
 * Splits a headline into words that rise in sequence. Spaces stay real, so wrapping and copying are unchanged.
 * A headline that mixes Arabic with Latin letters or digits marks every word as mixed, so none becomes a bidi
 * neutral and the line keeps its natural order.
 */
export function Words({ text, from = 0 }: { text: string; from?: number }) {
  const mixed = script(text) === 'mixed';
  return text.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="word" data-script={mixed ? 'mixed' : script(word)} style={{ '--i': from + i } as CSSProperties}>{word}</span>
    </Fragment>
  ));
}

/**
 * Keeps Latin names such as "Fit & Lift" on one line inside Arabic text. Split across two lines, a name reads in the
 * wrong order. The text itself is unchanged.
 */
export function KeepNames({ text }: { text: string }) {
  return text.split(/([A-Za-z]+(?: (?:& )?[A-Za-z]+){1,3})/).map((part, i) => (i % 2 ? <span key={i} className="keep">{part}</span> : part));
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
