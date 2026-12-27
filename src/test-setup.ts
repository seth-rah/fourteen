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

/** For the same reason everything is on the screen, unless a test scrolls it away. */
window.IntersectionObserver = class {
  constructor(private readonly report: IntersectionObserverCallback) {}
  observe() {
    this.report([{ intersectionRatio: 1 } as IntersectionObserverEntry], this);
  }
  unobserve() {}
  disconnect() {}
  takeRecords = () => [];
  root = null;
  rootMargin = '';
  scrollMargin = '';
  thresholds = [];
};
