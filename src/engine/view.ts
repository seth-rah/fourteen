import { isFuriten, seatWindOf } from './legal';
import { legalActions } from './match';
import type { Action, MatchState, Meld, RiverTile, Seat } from './state';
import { codeOf, type PlayerCount, type Tile, type TileCode } from './tiles';
import { doraIndicators, liveTilesLeft, RINSHAN_TILES } from './wall';

export interface PublicPlayer {
  seat: Seat;
  seatWind: number;
  points: number;
  handSize: number;
  melds: Meld[];
  river: RiverTile[];
  kita: number;
  riichi: boolean;
}

/** Everything one player can see, and nothing more. */
export interface PlayerView {
  seat: Seat;
  playerCount: PlayerCount;
  hand: Tile[];
  drawnId: number | null;
  furiten: boolean;
  legal: Action[];
  /** The tile that may be claimed right now. */
  offered: { tile: Tile; from: Seat } | null;
  turn: Seat | null;
  players: PublicPlayer[];
  roundWind: number;
  dealer: Seat;
  honba: number;
  deposits: number;
  doraIndicators: TileCode[];
  /** How many of the four replacement tiles were drawn. */
  replacementsTaken: number;
  liveTilesLeft: number;
}

export function viewFor(state: MatchState, seat: Seat): PlayerView {
  const { phase, players, wall, rules } = state;
  const own = players[seat]!;
  return {
    seat,
    playerCount: rules.players,
    hand: own.hand,
    drawnId: own.drawnId,
    furiten: isFuriten(state, seat),
    legal: legalActions(state, seat),
    offered: phase.type === 'claims' ? { tile: phase.tile, from: phase.from } : null,
    turn: phase.type === 'turn' ? phase.seat : null,
    players: players.map((player, index) => ({
      seat: index,
      seatWind: seatWindOf(state, index),
      points: state.points[index]!,
      handSize: player.hand.length,
      melds: player.melds,
      river: player.river,
      kita: player.kita.length,
      riichi: player.riichi !== null,
    })),
    roundWind: state.roundWind,
    dealer: state.dealer,
    honba: state.honba,
    deposits: state.deposits,
    doraIndicators: doraIndicators(wall).map(codeOf),
    replacementsTaken: Math.min(wall.rinshanDrawn, RINSHAN_TILES),
    liveTilesLeft: liveTilesLeft(wall),
  };
}

/** After Riichi there is usually nothing left to decide. */
export const forcedAction = ({ legal, players, seat }: PlayerView): Action | undefined =>
  players[seat]!.riichi && legal.length === 1 ? legal[0] : undefined;
