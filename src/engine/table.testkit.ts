import { applyAction, legalActions, startMatch, startNextHand } from './match';
import { rulesFor, type MatchLength, type Rules } from './rules';
import type { Action, GameEvent, HandEnd, MatchState, Seat } from './state';
import { codeOf, parseTiles, type PlayerCount, type TileCode } from './tiles';
import type { WallScript } from './wall';

interface TableOptions {
  players?: PlayerCount;
  length?: MatchLength;
  seed?: number;
  /** Replaces the normal rules for this number of players and this length. */
  rules?: Rules;
}

/** Drives a match in tests by tile names instead of tile ids. */
export class Table {
  state: MatchState;
  events: GameEvent[] = [];

  constructor(
    script: WallScript,
    {
      players = 4,
      length = 'east',
      seed = 1,
      rules = rulesFor(players, length),
    }: TableOptions = {},
  ) {
    this.state = startMatch(rules, seed, script).state;
  }

  get turn(): Seat {
    if (this.state.phase.type !== 'turn') throw new Error(`No turn in ${this.state.phase.type}`);
    return this.state.phase.seat;
  }

  get end(): HandEnd {
    const { phase } = this.state;
    if (phase.type !== 'handEnd' && phase.type !== 'matchEnd') throw new Error('Hand not over');
    return phase.end;
  }

  can(seat: Seat, type: Action['type']): boolean {
    return legalActions(this.state, seat).some((action) => action.type === type);
  }

  canRiichi(seat: Seat): boolean {
    return legalActions(this.state, seat).some(
      (action) => action.type === 'discard' && action.riichi,
    );
  }

  discardable(seat: Seat): TileCode[] {
    const { hand } = this.state.players[seat]!;
    return legalActions(this.state, seat).flatMap((action) =>
      action.type === 'discard' && !action.riichi
        ? [codeOf(hand.find(({ id }) => id === action.tileId)!)]
        : [],
    );
  }

  act(seat: Seat, action: Action): this {
    const step = applyAction(this.state, seat, action);
    this.state = step.state;
    this.events.push(...step.events);
    return this;
  }

  /** Takes the first legal action of this type, optionally using the given own tiles. */
  take(seat: Seat, type: Action['type'], own?: string): this {
    const { hand } = this.state.players[seat]!;
    const wanted = own && parseTiles(own).sort().join();
    const action = legalActions(this.state, seat).find((candidate) => {
      if (candidate.type !== type) return false;
      if (!wanted || !('tileIds' in candidate)) return true;
      const codes = candidate.tileIds.map((id) => codeOf(hand.find((tile) => tile.id === id)!));
      return codes.sort().join() === wanted;
    });
    if (!action) throw new Error(`Seat ${seat} cannot ${type} ${own ?? ''}`);
    return this.act(seat, action);
  }

  discard(code: TileCode, { riichi = false } = {}): this {
    const seat = this.turn;
    const tile = this.state.players[seat]!.hand.find((held) => codeOf(held) === code);
    if (!tile) throw new Error(`Seat ${seat} does not hold ${code}`);
    return this.act(seat, {
      type: 'discard',
      tileId: tile.id,
      ...(riichi ? { riichi: true } : {}),
    });
  }

  riichi(code: TileCode): this {
    return this.discard(code, { riichi: true });
  }

  discardDrawn(): this {
    const seat = this.turn;
    return this.act(seat, { type: 'discard', tileId: this.state.players[seat]!.drawnId! });
  }

  passAll(): this {
    while (this.state.phase.type === 'claims') {
      const { options, answers } = this.state.phase;
      const waiting = Object.keys(options)
        .map(Number)
        .find((seat) => !answers[seat]);
      this.act(waiting!, { type: 'pass' });
    }
    return this;
  }

  /** Everyone discards what they draw and passes on everything, up to the given seat's turn. */
  skipTo(seat: Seat): this {
    this.passAll();
    while (this.turn !== seat) this.discardDrawn().passAll();
    return this;
  }

  discardDrawnUntilHandEnds(): this {
    this.passAll();
    while (this.state.phase.type === 'turn') this.discardDrawn().passAll();
    return this;
  }

  nextHand(script?: WallScript): this {
    this.state = startNextHand({ ...this.state, script }).state;
    return this;
  }
}
