import { settings } from './store.svelte';

/** Movement that is started from code has to ask this; app.css only stops the movement in styles. */
export const prefersStillness = (): boolean =>
  settings.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
