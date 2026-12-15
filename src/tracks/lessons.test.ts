import { describe, expect, it } from 'vitest';
import { parseRichText } from '../content/richText';
import type { Text } from '../content/types';
import { blockShape, splitIntoBlocks } from '../engine/shape';
import { bestDiscard, discardSolo, isSoloWon, startSolo } from '../engine/solo';
import { parseTiles } from '../engine/tiles';
import { lessonsOf, tracks } from './index';
import type { Screen, SoloScreen } from './types';

const screens = tracks.flatMap((track) =>
  lessonsOf(track).flatMap((lesson) =>
    lesson.screens.map((screen, index) => ({ name: `${track.id}/${lesson.id}/${index}`, screen })),
  ),
);

const textsOf = (screen: Screen): Text[] =>
  'why' in screen ? [screen.text, screen.why] : [screen.text];

describe('lesson screens', () => {
  it('say at most two sentences', () => {
    for (const { name, screen } of screens) {
      for (const source of textsOf(screen).flatMap((text) => Object.values(text))) {
        const sentences = source.match(/[.?!](\s|$)/g) ?? [];
        expect(sentences.length, `${name}: ${source}`).toBeLessThanOrEqual(2);
      }
    }
  });

  it('contain only valid tiles and links', () => {
    for (const { name, screen } of screens) {
      for (const source of textsOf(screen).flatMap((text) => Object.values(text))) {
        expect(() => parseRichText(source), name).not.toThrow();
      }
      const rows = 'tiles' in screen ? [screen.tiles ?? []].flat() : [];
      for (const row of rows) expect(() => row.split('|').map(parseTiles), name).not.toThrow();
    }
  });

  it('can be solved', () => {
    for (const { name, screen } of screens) {
      if (screen.type === 'blocks') {
        expect(splitIntoBlocks(parseTiles(screen.tiles)), name).not.toBeNull();
      }
      if (screen.type === 'build') {
        const tiles = parseTiles(screen.tiles);
        const size = screen.goal === 'pair' ? 2 : 3;
        const picks = tiles.flatMap((a, i) =>
          tiles.flatMap((b, j) =>
            size === 2
              ? j > i
                ? [[a, b]]
                : []
              : tiles.slice(j + 1).map((c) => (j > i ? [a, b, c] : [])),
          ),
        );
        expect(
          picks.some((pick) => blockShape(pick) === screen.goal),
          name,
        ).toBe(true);
      }
    }
  });
});

const soloScreens = screens.filter(
  (listed): listed is { name: string; screen: SoloScreen } => listed.screen.type === 'solo',
);

it.each(soloScreens)('$name is always won with sensible discards', ({ screen }) => {
  for (let seed = 0; seed < 200; seed++) {
    let state = startSolo({ ...screen.setup, seed });
    while (!isSoloWon(state)) {
      state = discardSolo(state, bestDiscard(state).id);
      expect(state.draws).toBeLessThanOrEqual(30);
    }
  }
});
