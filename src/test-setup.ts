import '@testing-library/jest-dom/vitest';

/** jsdom has no screen to measure, so tests see a phone unless they ask for a desktop. */
window.matchMedia = (media) =>
  Object.assign(new EventTarget(), {
    matches: false,
    media,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
  }) as MediaQueryList;
