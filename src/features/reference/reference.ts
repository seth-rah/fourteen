import { getContext, setContext } from 'svelte';

const SECTIONS = ['dictionary', 'yaku', 'scoring'] as const;
type ReferenceSection = (typeof SECTIONS)[number];

/** A page to look something up, as the links of the app address it. */
export interface ReferencePlace {
  section: ReferenceSection;
  path: string[];
}

export const REFERENCE_START: ReferencePlace = { section: 'dictionary', path: [] };

/** The place these parts of an address stand for, or null when they lead to another kind of page. */
export function referencePlace([name, ...path]: string[]): ReferencePlace | null {
  const section = SECTIONS.find((known) => known === name);
  return section ? { section, path } : null;
}

const LOOK_UP = Symbol('look up');

/** Lets everything below open the reference window. */
export const provideLookUp = (lookUp: () => void): void => {
  setContext(LOOK_UP, lookUp);
};

/** Opens dictionary, yaku and scoring on top of what the player is doing. */
export const useLookUp = (): (() => void) => getContext<() => void>(LOOK_UP);
