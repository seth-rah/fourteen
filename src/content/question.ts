import type { Text } from './types';

/** An answer is either a set of tiles in notation or a short text. */
export type Answer = { tiles: string } | { label: Text };

/** A wrong answer says what speaks against it. */
export type WrongAnswer = Answer & { whyNot: Text };

/** The first answer is the right one; they are shuffled when shown. */
export type Answers = [Answer, WrongAnswer, WrongAnswer];

export const isWrongAnswer = (answer: Answer | WrongAnswer): answer is WrongAnswer =>
  'whyNot' in answer;
