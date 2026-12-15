import { applyAction, seatsToAct, startMatch, startNextHand } from '../../engine/match';
import type { Rules } from '../../engine/rules';
import type { Action, GameEvent, MatchState, Seat, Step } from '../../engine/state';
import { viewFor, type PlayerView } from '../../engine/view';
import type { WallScript } from '../../engine/wall';

export interface GameOptions {
  rules: Rules;
  seed: number;
  script?: WallScript;
  /** The seat of the person playing. */
  viewer: Seat;
  decide: (view: PlayerView) => Action;
  onevents?: (events: GameEvent[]) => void;
}

const TURN_PAUSE = 650;
const CLAIM_PAUSE = 200;
const CALL_SHOWN_FOR = 1100;

export interface Announcement {
  seat: Seat;
  word: string;
}

const CALL_WORDS = {
  chi: 'Chi',
  pon: 'Pon',
  ankan: 'Kan',
  daiminkan: 'Kan',
  shouminkan: 'Kan',
} as const;

function announcementIn(events: GameEvent[]): Announcement | undefined {
  for (const event of events) {
    if (event.type === 'call') return { seat: event.seat, word: CALL_WORDS[event.meld.kind] };
    if (event.type === 'kita') return { seat: event.seat, word: 'Kita' };
    if (event.type === 'discard' && event.riichi) return { seat: event.seat, word: 'Riichi' };
  }
  return undefined;
}

/** Runs a match: plays the other seats and waits for the person. */
export class Game {
  readonly viewer: Seat;
  state = $state.raw() as MatchState;
  announcement = $state.raw<Announcement | null>(null);
  view = $derived.by(() => viewFor(this.state, this.viewer));
  mustAct = $derived.by(() => seatsToAct(this.state).includes(this.viewer));

  #options: GameOptions;
  #turnTimer: ReturnType<typeof setTimeout> | undefined;
  #announcementTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(options: GameOptions) {
    this.#options = options;
    this.viewer = options.viewer;
    this.#enter(startMatch(options.rules, options.seed, options.script));
  }

  act(action: Action): void {
    this.#enter(applyAction(this.state, this.viewer, action));
  }

  nextHand(): void {
    this.#enter(startNextHand(this.state));
  }

  stop(): void {
    clearTimeout(this.#turnTimer);
    clearTimeout(this.#announcementTimer);
  }

  #enter({ state, events }: Step): void {
    clearTimeout(this.#turnTimer);
    this.state = state;
    this.#announce(events);
    this.#options.onevents?.(events);
    this.#scheduleNext();
  }

  #announce(events: GameEvent[]): void {
    const announcement = announcementIn(events);
    if (!announcement) return;
    this.announcement = announcement;
    clearTimeout(this.#announcementTimer);
    this.#announcementTimer = setTimeout(() => (this.announcement = null), CALL_SHOWN_FOR);
  }

  #scheduleNext(): void {
    const other = seatsToAct(this.state).find((seat) => seat !== this.viewer);
    const pause = this.state.phase.type === 'claims' ? CLAIM_PAUSE : TURN_PAUSE;
    if (other !== undefined) {
      this.#turnTimer = setTimeout(() => this.#playFor(other), pause);
      return;
    }
    const forced = this.#forcedAction();
    if (forced) this.#turnTimer = setTimeout(() => this.act(forced), pause);
  }

  #playFor(seat: Seat): void {
    const action = this.#options.decide(viewFor(this.state, seat));
    this.#enter(applyAction(this.state, seat, action));
  }

  /** After Riichi there is usually nothing left to decide. */
  #forcedAction(): Action | undefined {
    const { legal, players } = viewFor(this.state, this.viewer);
    return players[this.viewer]!.riichi && legal.length === 1 ? legal[0] : undefined;
  }
}
