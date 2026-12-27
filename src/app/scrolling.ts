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
