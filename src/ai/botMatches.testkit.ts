import { applyAction, createMatch, seatsToAct, startNextHand } from '../engine/match';
import { rulesFor, type MatchLength } from '../engine/rules';
import type { Action, MatchState, Seat, Standing } from '../engine/state';
import type { PlayerCount } from '../engine/tiles';
import { viewFor } from '../engine/view';
import { chooseAction, type BotLevel } from './bots';

interface BotMatch {
  players: PlayerCount;
  length: MatchLength;
  seed: number;
  levels: BotLevel[];
  onAction?: (state: MatchState, seat: Seat, action: Action) => void;
}

/** Lets bots play a whole match against each other. */
export function playBotMatch({ players, length, seed, levels, onAction }: BotMatch): Standing[] {
  let state = createMatch(rulesFor(players, length), seed);
  while (state.phase.type !== 'matchEnd') {
    if (state.phase.type === 'handEnd') {
      state = startNextHand(state).state;
      continue;
    }
    const [seat] = seatsToAct(state);
    const action = chooseAction(viewFor(state, seat!), levels[seat!]!, seed);
    onAction?.(state, seat!, action);
    state = applyAction(state, seat!, action).state;
  }
  return state.phase.standings;
}
