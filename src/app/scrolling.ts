import { prefersStillness } from './motion';

/** Brings the way onward onto the screen, and with it the explanation right above it. */
export function scrollIntoReach(element: HTMLElement) {
  element.scrollIntoView?.({
    block: 'nearest',
    behavior: prefersStillness() ? 'instant' : 'smooth',
  });
}
