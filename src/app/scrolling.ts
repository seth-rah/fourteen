import { settings } from './store.svelte';

const prefersStillness = () =>
  settings.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Brings the way onward onto the screen, and with it the explanation right above it. */
export function scrollIntoReach(element: HTMLElement) {
  element.scrollIntoView?.({
    block: 'nearest',
    behavior: prefersStillness() ? 'instant' : 'smooth',
  });
}
