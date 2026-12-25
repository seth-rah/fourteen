import { readingHooks } from '../../../content/readingHooks';
import { tileName } from '../../../content/tileNames';
import type { Text } from '../../../content/types';
import { pick, shuffle, type Rng } from '../../../engine/rng';
import {
  isHonor,
  rankOf,
  suitOf,
  tileKindOf,
  TILE_TYPES,
  type TileType,
} from '../../../engine/tiles';
import {
  inBothLanguages,
  toAnswers,
  withWrongAnswers,
  type QuestionCard,
  type CardMaker,
} from '../card';

const LOOK_ALIKES: TileType[][] = [
  ['4m', '6m', '8m'],
  ['7m', '9m', '8m'],
  ['1z', '2z', '3z'],
  ['2z', '4z', '3z'],
  ['5z', '6z', '7z'],
  ['6p', '8p', '9p'],
  ['5p', '7p'],
  ['1s', '5s', '7s'],
  ['6s', '8s', '9s'],
];

const numbers = TILE_TYPES.filter((type) => !isHonor(type));
const honors = TILE_TYPES.filter(isHonor);

/** Tiles that share the suit and nearly the number, or the number in another suit. */
const relatives = (tile: TileType): TileType[] =>
  isHonor(tile)
    ? honors
    : numbers.filter((other) =>
        suitOf(other) === suitOf(tile)
          ? Math.abs(rankOf(other) - rankOf(tile)) <= 2
          : rankOf(other) === rankOf(tile),
      );

/** The tile with its name and what to look for. */
const recognise = (tile: TileType): Text =>
  inBothLanguages(
    (language) => `{${tile}} = ${tileName(tile)[language]}. ${readingHooks[tile][language]}`,
  );

function tileCard(tile: TileType, wrong: TileType[]): QuestionCard {
  const answers = withWrongAnswers(tile, wrong);
  if (!answers) throw new Error(`No wrong answers for ${tile}`);
  return {
    topic: tile,
    question: { en: 'Which tile is this?', de: 'Welcher Stein ist das?' },
    tiles: [tile],
    options: toAnswers(answers, (type) => ({ label: tileName(type) }), recognise),
    why: recognise(tile),
  };
}

export const makeTileCard: CardMaker = (rng, isHard) => {
  const tile = pick(rng, isHard ? TILE_TYPES : numbers);
  return tileCard(tile, shuffle(rng, relatives(tile)));
};

const lookAlikesOf = (rng: Rng, tile: TileType): TileType[] =>
  shuffle(
    rng,
    LOOK_ALIKES.filter((group) => group.includes(tile)),
  ).flat();

export const makeReadingCard: CardMaker = (rng, isHard, kinds) => {
  const isChosen = (tile: TileType) => kinds.includes(tileKindOf(tile));
  const types = (isHard ? [...new Set(LOOK_ALIKES.flat())] : TILE_TYPES).filter(isChosen);
  const tile = pick(rng, types);
  const similar = shuffle(rng, relatives(tile).filter(isChosen));
  const wrong = [...(isHard ? lookAlikesOf(rng, tile) : []), ...similar];
  return { ...tileCard(tile, wrong), marks: false };
};
