import type { Attachment } from 'svelte/attachments';
import { prefersStillness } from './motion';

/** Brings the way onward onto the screen, and with it the explanation right above it. */
export function scrollIntoReach(element: HTMLElement) {
  element.scrollIntoView?.({
    block: 'nearest',
    behavior: prefersStillness() ? 'instant' : 'smooth',
  });
}

/** Shows content that has taken the place of other content from its beginning, like a new page. */
export function showFromTop(beginning?: HTMLElement) {
  beginning?.focus({ preventScroll: true });
  scrollTo(0, 0);
}

/** Rounding can keep an element that is all on the screen just below a share of 1. */
const WHOLE = 0.99;

/** Reports whether the whole element is on the screen, at first and each time that changes. */
export const watchWhetherInView =
  (report: (isInView: boolean) => void): Attachment<HTMLElement> =>
  (element) => {
    const observer = new IntersectionObserver(
      (entries) => report(entries.at(-1)!.intersectionRatio >= WHOLE),
      { threshold: WHOLE },
    );
    observer.observe(element);
    return () => observer.disconnect();
  };
