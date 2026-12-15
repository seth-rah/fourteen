export type Rng = () => number;

/** Mulberry32: a small generator whose sequence depends only on the seed. */
export function createRng(seed: number): Rng {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  };
}

export const randomInt = (rng: Rng, limit: number): number => Math.floor(rng() * limit);

export function pick<Item>(rng: Rng, items: readonly Item[]): Item {
  const item = items[randomInt(rng, items.length)];
  if (item === undefined) throw new Error('Cannot pick from an empty list');
  return item;
}

export function shuffle<Item>(rng: Rng, items: readonly Item[]): Item[] {
  const shuffled = [...items];
  for (let last = shuffled.length - 1; last > 0; last--) {
    const other = randomInt(rng, last + 1);
    [shuffled[last], shuffled[other]] = [shuffled[other]!, shuffled[last]!];
  }
  return shuffled;
}

export const deriveSeed = (seed: number, step: number): number =>
  Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b + step * 2) >>> 0;
