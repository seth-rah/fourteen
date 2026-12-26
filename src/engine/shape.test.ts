import { expect, it } from 'vitest';
import { isComplete, partsOfCompleteHand } from './shape';
import { parseTiles } from './tiles';

const sizesOf = (hand: string) => partsOfCompleteHand(parseTiles(hand)).map(({ length }) => length);

it.each([
  ['four groups and a pair', '123m456p789s111z55p', [3, 3, 3, 3, 2]],
  ['seven pairs', '1133m5577p99s1122z', [2, 2, 2, 2, 2, 2, 2]],
  ['Kokushi', '19m19p19s12345677z', [14]],
])('shows every tile of a complete hand: %s', (_, hand, sizes) => {
  expect(isComplete(parseTiles(hand))).toBe(true);
  expect(sizesOf(hand)).toEqual(sizes);
});
