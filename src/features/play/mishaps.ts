import { mishapTexts, type MishapId } from '../../content/mishaps';
import { positionOf, sentenceNames } from '../../content/positions';
import type { TermId } from '../../content/terms';
import type { Text } from '../../content/types';
import { isClosed, isFuriten, waitsOf } from '../../engine/legal';
import type { GameEvent, HandEnd, MatchState, Seat, Step } from '../../engine/state';
import { codeOf, formatTiles } from '../../engine/tiles';
import { lessonsOf } from '../../tracks';
import { standardTrack } from '../../tracks/standard';
import type { Lesson } from '../../tracks/types';

/** Something the player can learn from: it cost a win or points, or normally would have. */
export interface Mishap {
  id: MishapId;
  handIndex: number;
  /** Fills the story of `mishapTexts`. */
  values: Record<string, string | Text>;
}

type MissedWin = Extract<GameEvent, { type: 'missed-win' }>;

function missedWin(state: MatchState, { seat, tile, reason }: MissedWin): Mishap {
  const player = state.players[seat]!;
  const values = { tile: `{${codeOf(tile)}}` };
  const { handIndex } = state;
  if (reason === 'no-yaku') {
    return { id: isClosed(player) ? 'noYakuClosed' : 'noYakuOpen', handIndex, values };
  }
  const discarded = new Set(player.river.map(({ tile }) => tile.type));
  const ownWaits = waitsOf(state, seat).filter((type) => discarded.has(type));
  return ownWaits.length > 0
    ? { id: 'furiten', handIndex, values: { ...values, own: `{${formatTiles(ownWaits)}}` } }
    : { id: 'furitenAfterPass', handIndex, values };
}

function dealsIntoRiichi(state: MatchState, { outcome }: HandEnd, viewer: Seat): Mishap[] {
  if (outcome.type !== 'win' || state.players[viewer]!.riichi) return [];
  return outcome.wins
    .filter(({ seat, from }) => from === viewer && state.players[seat]!.riichi)
    .map(({ seat, result }) => ({
      id: 'dealtIntoRiichi',
      handIndex: state.handIndex,
      values: {
        who: sentenceNames[positionOf(seat, viewer, state.rules.players)],
        tile: `{${result.input.winTile}}`,
      },
    }));
}

/** Only simplified rules allow such a win. */
function winsWhileFuriten(state: MatchState, { outcome }: HandEnd, viewer: Seat): Mishap[] {
  if (outcome.type !== 'win' || !isFuriten(state, viewer)) return [];
  return outcome.wins
    .filter(({ seat, from }) => seat === viewer && from !== undefined)
    .map(({ result }) => ({
      id: 'wonWhileFuriten',
      handIndex: state.handIndex,
      values: { tile: `{${result.input.winTile}}` },
    }));
}

/** What went wrong for the viewer in this step of the match. */
export const mishapsIn = ({ state, events }: Step, viewer: Seat): Mishap[] =>
  events.flatMap((event) => {
    if (event.type === 'missed-win' && event.seat === viewer) return [missedWin(state, event)];
    if (event.type === 'hand-end') {
      return [
        ...dealsIntoRiichi(state, event.end, viewer),
        ...winsWhileFuriten(state, event.end, viewer),
      ];
    }
    return [];
  });

/** The latest mishap of every kind. */
export const distinctMishaps = (mishaps: Mishap[]): Mishap[] => [
  ...new Map(mishaps.map((mishap) => [mishap.id, mishap])).values(),
];

export const entriesFor = (mishaps: Mishap[]): TermId[] => [
  ...new Set(mishaps.flatMap(({ id }): TermId[] => mishapTexts[id].entries)),
];

export function lessonsFor(mishaps: Mishap[]): Lesson[] {
  const skills = new Set<string>(mishaps.flatMap(({ id }) => mishapTexts[id].skills));
  return lessonsOf(standardTrack).filter(({ teaches }) => teaches.some((id) => skills.has(id)));
}
