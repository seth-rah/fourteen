import type { Action } from '../engine/state';
import { codeOf, parseTiles } from '../engine/tiles';
import type { PlayerView } from '../engine/view';
import type { Expected, TableScreen } from './types';

/** Seat of the learner in every scripted hand. */
export const LEARNER = 0;

export const isWin = (expected: Expected): boolean =>
  'press' in expected && (expected.press === 'ron' || expected.press === 'tsumo');

/** Whether this action is the one the lesson asks for. */
export function isExpected(expected: Expected, action: Action, { hand }: PlayerView): boolean {
  const codesOf = (ids: number[]) => hand.filter(({ id }) => ids.includes(id)).map(codeOf);
  if ('discard' in expected) {
    return (
      action.type === 'discard' &&
      Boolean(action.riichi) === Boolean(expected.riichi) &&
      parseTiles(expected.discard).includes(codesOf([action.tileId])[0]!)
    );
  }
  if (action.type !== expected.press) return false;
  if (!expected.using || !('tileIds' in action)) return true;
  return codesOf(action.tileIds).sort().join() === parseTiles(expected.using).sort().join();
}

/** The tile to point at: the best one the lesson accepts right now. */
export function suggestedDiscard(expected: Expected, view: PlayerView): number | null {
  if (!('discard' in expected)) return null;
  const accepted = view.legal.filter((action) => isExpected(expected, action, view));
  const candidates = view.hand.filter(({ id }) =>
    accepted.some((action) => action.type === 'discard' && action.tileId === id),
  );
  const ranking = parseTiles(expected.discard);
  candidates.sort((a, b) => ranking.indexOf(codeOf(a)) - ranking.indexOf(codeOf(b)));
  return candidates[0]?.id ?? null;
}

/** Plays the other seats: they never call and discard what they draw. */
export const scriptedRival =
  ({ rivalRiichi }: TableScreen) =>
  ({ seat, legal, drawnId, players }: PlayerView): Action => {
    const drawnDiscard = (riichi: boolean) =>
      legal.find(
        (action) =>
          action.type === 'discard' &&
          action.tileId === drawnId &&
          Boolean(action.riichi) === riichi,
      );
    if (seat === rivalRiichi?.seat) {
      const turn = players[seat]!.river.length + 1;
      const win = legal.find(({ type }) => type === 'ron' || type === 'tsumo');
      const declares = turn >= rivalRiichi.turn ? (win ?? drawnDiscard(true)) : undefined;
      if (declares) return declares;
    }
    return drawnDiscard(false) ?? { type: 'pass' };
  };
