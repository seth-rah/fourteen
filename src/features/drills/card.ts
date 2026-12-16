import type { Option } from '../../content/question';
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
  /** The first option is the right one; they are shuffled when shown. */
  options: [Option, Option, Option];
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
export function withWrongAnswers<Answer extends string | number>(
  right: Answer,
  wrong: Answer[],
): [Answer, Answer, Answer] | null {
  const [first, second] = [...new Set(wrong)].filter((answer) => answer !== right);
  return first === undefined || second === undefined ? null : [right, first, second];
}

export const mapOptions = <Answer>(
  answers: [Answer, Answer, Answer],
  toOption: (answer: Answer) => Option,
): [Option, Option, Option] => [toOption(answers[0]), toOption(answers[1]), toOption(answers[2])];

/** A text that only differs in how numbers are written. */
export const inBothLanguages = (write: (language: Language) => string): Text => ({
  en: write('en'),
  de: write('de'),
});

export const sameInBoth = (text: string): Text => ({ en: text, de: text });
