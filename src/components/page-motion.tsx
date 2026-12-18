'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Sections and cards that ease in as they scroll into view. */
const targets = [
  '.section-intro', '.section-top > .text-link', '.project-card', '.reel-item', '.service-row', '.teaser-quote',
  '.about-teaser > div', '.contact-band-inner', '.experience-entry', '.service-cards article', '.tools-row',
  '.design-item', '.document-card', '.case-story', '.case-outcome', '.published-work', '.proof > *',
  '.next-project', '.others', '.accounts a', '.contact-form-panel', '.contact-detail', '.services-section .services-list',
].map((selector) => `main ${selector}`).join(',');

/**
 * Progressive enhancement. Nothing is hidden while waiting for JavaScript: only elements still below the
 * fold when the page mounts are observed, and they animate from the moment they reach the viewport.
 */
export function PageMotion() {
  const path = usePathname();

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !('IntersectionObserver' in window)) return;

    const waiting = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        const element = target as HTMLElement;
        observer.unobserve(element);
        waiting.delete(element);
        // Siblings that arrive together are staggered a little, never more than about a third of a second.
        element.style.setProperty('--d', `${Math.min(order++, 4) * 80}ms`);
        element.classList.add('in');
      }
      // A fast scroll can jump straight past an element. It has been seen, so it should not animate later.
      for (const element of waiting) {
        if (element.getBoundingClientRect().bottom > 0) continue;
        observer.unobserve(element);
        waiting.delete(element);
        element.classList.remove('reveal');
      }
    }, { rootMargin: '0px 0px 24px 0px' });

    const fold = innerHeight;
    const observed = [...document.querySelectorAll<HTMLElement>(targets)].filter((element) => element.getBoundingClientRect().top > fold);
    observed.forEach((element) => {
      element.classList.add('reveal');
      waiting.add(element);
      observer.observe(element);
    });
    function stop() {
      observer.disconnect();
      observed.forEach((element) => element.classList.remove('reveal', 'in'));
    }
    reduced.addEventListener('change', stop);
    return () => {
      stop();
      reduced.removeEventListener('change', stop);
    };
  }, [path]);

  return null;
}
