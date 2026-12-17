function decoded(part: string): string {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}

/** The parts of an address made by `linkTo`. */
export const parseHash = (hash: string): string[] =>
  hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decoded);

let segments = $state(parseHash(location.hash));

addEventListener('hashchange', () => {
  segments = parseHash(location.hash);
  scrollTo(0, 0);
});

export const route = {
  get section(): string {
    return segments[0] ?? 'home';
  },
  get path(): string[] {
    return segments.slice(1);
  },
};

export const linkTo = (...path: string[]): string => `#/${path.map(encodeURIComponent).join('/')}`;

export const goTo = (...path: string[]): void => {
  location.hash = linkTo(...path);
};

/** Goes there without a step that the browser's back button would return to. */
export const switchTo = (...path: string[]): void => {
  location.replace(linkTo(...path));
};
