import { applyAction, createMatch, seatsToAct, startNextHand } from '../engine/match';
import { rulesFor, type MatchLength, type Rules } from '../engine/rules';
import type { Action, MatchState, Seat, Standing } from '../engine/state';
import type { PlayerCount } from '../engine/tiles';
import { viewFor } from '../engine/view';
import { botAction, type BotLevel } from './bots';

interface BotMatch {
  players?: PlayerCount;
  length?: MatchLength;
  /** Replaces the normal rules for this number of players and this length. */
  rules?: Rules;
  seed: number;
  levels: BotLevel[];
  onAction?: (state: MatchState, seat: Seat, action: Action) => void;
}

/** Lets bots play a whole match against each other. */
export function playBotMatch({
  players = 4,
  length = 'east',
  rules = rulesFor(players, length),
  seed,
  levels,
  onAction,
}: BotMatch): Standing[] {
  let state = createMatch(rules, seed);
  while (state.phase.type !== 'matchEnd') {
    if (state.phase.type === 'handEnd') {
      state = startNextHand(state).state;
      continue;
    }
    const [seat] = seatsToAct(state);
    const action = botAction(viewFor(state, seat!), levels[seat!]!, seed);
    onAction?.(state, seat!, action);
    state = applyAction(state, seat!, action).state;
  }
  return state.phase.standings;
}
