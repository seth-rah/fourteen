import type { Answer, Answers } from '../../content/question';
import type { Language, Text } from '../../content/types';
import type { WinResult } from '../../engine/score';
import type { Rng } from '../../engine/rng';
import type { TileCode, TileKind } from '../../engine/tiles';

export interface QuestionCard {
  /** What the card is about. A round asks about each topic once. */
  topic: string;
  question: Text;
  /** Rows of tiles in notation. */
  tiles?: string[];
  marks?: false;
  /** A finished hand to judge; its breakdown follows the answer. */
  win?: WinResult;
  options: Answers;
  /** Why the right answer is right. */
  why: Text;
}

/** A hand to sort into blocks and to finish. */
export interface BlockCard {
  topic: string;
  blocks: TileCode[];
}

export type Card = QuestionCard | BlockCard;

/** Makes one question. The second half of a round asks for hard ones. */
export type CardMaker<Made extends Card = QuestionCard> = (
  rng: Rng,
  isHard: boolean,
  /** The tiles the player wants to practise, where they can choose. */
  kinds: readonly TileKind[],
) => Made;

const ATTEMPTS = 20_000;

/** Repeats a random attempt until it gives something usable. */
export function tryUntilFound<Found>(attempt: () => Found | null): Found {
  for (let count = 0; count < ATTEMPTS; count++) {
    const found = attempt();
    if (found !== null) return found;
  }
  throw new Error('No suitable question found');
}

/** Puts the right answer first, followed by two different wrong ones, or gives up. */
export function withWrongAnswers<Value extends string | number>(
  right: Value,
  wrong: Value[],
): [Value, Value, Value] | null {
  const [first, second] = [...new Set(wrong)].filter((answer) => answer !== right);
  return first === undefined || second === undefined ? null : [right, first, second];
}

export function toAnswers<Value>(
  [right, ...wrong]: [Value, Value, Value],
  toAnswer: (value: Value) => Answer,
  whyNot: (value: Value) => Text,
): Answers {
  const toWrong = (value: Value) => ({ ...toAnswer(value), whyNot: whyNot(value) });
  return [toAnswer(right), toWrong(wrong[0]), toWrong(wrong[1])];
}

/** A text that only differs in how numbers are written. */
export const inBothLanguages = (write: (language: Language) => string): Text => ({
  en: write('en'),
  de: write('de'),
});
