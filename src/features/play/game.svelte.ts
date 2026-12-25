import { applyAction, seatsToAct, startMatch, startNextHand } from '../../engine/match';
import type { Rules } from '../../engine/rules';
import type { Action, GameEvent, MatchState, Seat, Step, Win } from '../../engine/state';
import { forcedAction, viewFor, type PlayerView } from '../../engine/view';
import type { WallScript } from '../../engine/wall';
import { mishapsIn, type Mishap } from './mishaps';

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

function winsIn(events: GameEvent[]): Win[] | null {
  const outcome = events.find((event) => event.type === 'hand-end')?.end.outcome;
  return outcome?.type === 'win' ? outcome.wins : null;
}

/** Runs a match: plays the other seats and waits for the person. */
export class Game {
  readonly viewer: Seat;
  state = $state.raw() as MatchState;
  announcement = $state.raw<Announcement | null>(null);
  view = $derived.by(() => viewFor(this.state, this.viewer));
  mustAct = $derived.by(() => seatsToAct(this.state).includes(this.viewer));
  /** The wins that still have to be shown before the result. */
  shownWins = $state.raw<Win[] | null>(null);
  /** Choices the person made so far, without moves the rules forced. */
  decisions = $state(0);
  /** What went wrong for the person in the whole match. */
  mishaps = $state.raw<Mishap[]>([]);
  handMishaps = $derived.by(() =>
    this.mishaps.filter(({ handIndex }) => handIndex === this.state.handIndex),
  );

  #options: GameOptions;
  #turnTimer: ReturnType<typeof setTimeout> | undefined;
  #announcementTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(options: GameOptions) {
    this.#options = options;
    this.viewer = options.viewer;
    this.#enter(startMatch(options.rules, options.seed, options.script));
  }

  act(action: Action): void {
    this.decisions++;
    this.#play(this.viewer, action);
  }

  nextHand(): void {
    this.#enter(startNextHand(this.state));
  }

  endShow(): void {
    this.shownWins = null;
  }

  /** The others wait until `resume`, so that the player misses nothing. */
  pause(): void {
    clearTimeout(this.#turnTimer);
  }

  resume(): void {
    this.#scheduleNext();
  }

  stop(): void {
    clearTimeout(this.#turnTimer);
    clearTimeout(this.#announcementTimer);
  }

  #enter(step: Step): void {
    const { state, events } = step;
    clearTimeout(this.#turnTimer);
    this.state = state;
    this.mishaps = [...this.mishaps, ...mishapsIn(step, this.viewer)];
    this.#announce(events);
    this.shownWins = winsIn(events);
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
      this.#turnTimer = setTimeout(
        () => this.#play(other, this.#options.decide(viewFor(this.state, other))),
        pause,
      );
      return;
    }
    const forced = forcedAction(viewFor(this.state, this.viewer));
    if (forced) this.#turnTimer = setTimeout(() => this.#play(this.viewer, forced), pause);
  }

  #play(seat: Seat, action: Action): void {
    this.#enter(applyAction(this.state, seat, action));
  }
}
