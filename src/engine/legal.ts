import { MAX_KANS, MIN_LIVE_TILES_FOR_RIICHI, RIICHI_COST } from './rules';
import { scoreWin, type WinInput, type WinResult } from './score';
import { isComplete, shanten, waits } from './shape';
import type {
  Action,
  ClaimSource,
  MatchState,
  Meld,
  MissedWinReason,
  PlayerState,
  Seat,
} from './state';
import {
  codeOf,
  isHonor,
  isTerminalOrHonor,
  NORTH,
  rankOf,
  suitOf,
  type Tile,
  type TileCode,
  type TileType,
} from './tiles';
import { doraIndicators, liveTilesLeft, uraIndicators } from './wall';

const KYUUSHU_KINDS = 9;

export const seatWindOf = (state: MatchState, seat: Seat): number =>
  (seat - state.dealer + state.rules.players) % state.rules.players;

export const isKan = (meld: Meld): boolean => meld.tiles.length === 4;

export const isClosed = (player: Pick<PlayerState, 'melds'>): boolean =>
  player.melds.every(({ kind }) => kind === 'ankan');

interface RiichiConditions {
  melds: Meld[];
  points: number;
  liveTilesLeft: number;
}

/** What Riichi needs besides a hand that is one tile away. */
export const meetsRiichiConditions = ({ melds, points, liveTilesLeft }: RiichiConditions) =>
  isClosed({ melds }) && points >= RIICHI_COST && liveTilesLeft >= MIN_LIVE_TILES_FOR_RIICHI;

export const kanCount = (state: MatchState): number =>
  state.players.reduce((sum, player) => sum + player.melds.filter(isKan).length, 0);

const codes = (tiles: Tile[]): TileCode[] => tiles.map(codeOf);

const idsOf = (tiles: Tile[]): number[] => tiles.map(({ id }) => id);

const without = (tiles: Tile[], ids: number[]): Tile[] =>
  tiles.filter(({ id }) => !ids.includes(id));

const handWithoutDraw = (player: PlayerState): Tile[] =>
  player.drawnId === null ? player.hand : without(player.hand, [player.drawnId]);

const isFirstTurn = (state: MatchState, seat: Seat): boolean =>
  !state.interrupted && state.players[seat]!.river.length === 0;

export const waitsOf = (state: MatchState, seat: Seat): TileType[] =>
  waits(codes(handWithoutDraw(state.players[seat]!)), state.rules.players);

export function isFuriten(state: MatchState, seat: Seat): boolean {
  const player = state.players[seat]!;
  if (player.temporaryFuriten || player.riichiFuriten) return true;
  const waiting = waitsOf(state, seat);
  return player.river.some(({ tile }) => waiting.includes(tile.type));
}

export interface WinningTile {
  tile: Tile;
  by: 'tsumo' | 'ron';
  source?: ClaimSource;
}

const furitenBlocks = (state: MatchState, seat: Seat, { by }: WinningTile): boolean =>
  by === 'ron' && state.rules.enforcesFuriten && isFuriten(state, seat);

const calledIndexOf = (meld: Meld): number =>
  Math.max(
    0,
    meld.tiles.findIndex(({ id }) => id === meld.calledTileId),
  );

function winInputFor(state: MatchState, seat: Seat, winning: WinningTile): WinInput {
  const player = state.players[seat]!;
  const { tile, by, source } = winning;
  const byTsumo = by === 'tsumo';
  const rinshan = byTsumo && state.drewReplacement;
  const chankan = source === 'shouminkan';
  return {
    concealed: codes(without(player.hand, [tile.id])),
    melds: player.melds.map((meld) => ({
      kind: meld.kind,
      tiles: codes(meld.tiles),
      calledIndex: calledIndexOf(meld),
    })),
    winTile: codeOf(tile),
    by,
    players: state.rules.players,
    seatWind: seatWindOf(state, seat),
    roundWind: state.roundWind,
    doraIndicators: codes(doraIndicators(state.wall)),
    uraIndicators: codes(uraIndicators(state.wall)),
    riichi: player.riichi ? (player.riichi.double ? 'double' : 'riichi') : undefined,
    ippatsu: player.riichi?.ippatsu ?? false,
    rinshan,
    chankan,
    lastTile: liveTilesLeft(state.wall) === 0 && !rinshan && !chankan,
    firstTurn: byTsumo && isFirstTurn(state, seat),
    kita: player.kita.length,
  };
}

export const completesShape = (state: MatchState, seat: Seat, tile: Tile): boolean =>
  isComplete(codes([...without(state.players[seat]!.hand, [tile.id]), tile]));

export function winOn(state: MatchState, seat: Seat, winning: WinningTile): WinResult | null {
  if (!completesShape(state, seat, winning.tile)) return null;
  if (furitenBlocks(state, seat, winning)) return null;
  return scoreWin(winInputFor(state, seat, winning));
}

/** Names a missing yaku before Furiten, because without a yaku nothing else matters. */
export function missedWinReason(
  state: MatchState,
  seat: Seat,
  winning: WinningTile,
): MissedWinReason | null {
  if (!completesShape(state, seat, winning.tile)) return null;
  if (!scoreWin(winInputFor(state, seat, winning))) return 'no-yaku';
  return furitenBlocks(state, seat, winning) ? 'furiten' : null;
}

const canKan = (state: MatchState): boolean =>
  state.rules.allowsCalls && kanCount(state) < MAX_KANS;

export function turnActions(state: MatchState, seat: Seat): Action[] {
  const player = state.players[seat]!;
  const discards = discardActions(state, player);
  const drawn = player.hand.find(({ id }) => id === player.drawnId);
  if (!drawn) return discards;

  const actions = [...discards, ...riichiActions(state, seat)];
  if (winOn(state, seat, { tile: drawn, by: 'tsumo' })) actions.push({ type: 'tsumo' });
  if (liveTilesLeft(state.wall) > 0) {
    if (canKan(state)) actions.push(...ownKanActions(state, player, drawn));
    if (canKita(state, player, drawn)) actions.push({ type: 'kita' });
  }
  if (isFirstTurn(state, seat) && countTerminalKinds(player) >= KYUUSHU_KINDS) {
    actions.push({ type: 'kyuushu' });
  }
  return actions;
}

const countTerminalKinds = (player: PlayerState): number =>
  new Set(player.hand.map(({ type }) => type).filter(isTerminalOrHonor)).size;

function discardActions(state: MatchState, player: PlayerState): Action[] {
  const allowed = player.riichi
    ? player.hand.filter(({ id }) => id === player.drawnId)
    : player.hand.filter(({ type }) => !state.kuikae?.includes(type));
  return allowed.map(({ id }) => ({ type: 'discard', tileId: id }));
}

function riichiActions(state: MatchState, seat: Seat): Action[] {
  const player = state.players[seat]!;
  const allowed =
    !player.riichi &&
    meetsRiichiConditions({
      melds: player.melds,
      points: state.points[seat]!,
      liveTilesLeft: liveTilesLeft(state.wall),
    });
  if (!allowed || shanten(codes(player.hand)) > 0) return [];
  return player.hand
    .filter(({ id }) => waits(codes(without(player.hand, [id])), state.rules.players).length > 0)
    .map(({ id }) => ({ type: 'discard', tileId: id, riichi: true }));
}

function ownKanActions(state: MatchState, player: PlayerState, drawn: Tile): Action[] {
  const concealed = [...Map.groupBy(player.hand, ({ type }) => type).values()]
    .filter((tiles) => tiles.length === 4)
    .filter((quad) => !player.riichi || keepsRiichiWait(state, player, quad, drawn))
    .map((quad): Action => ({ type: 'kan', kind: 'ankan', tileIds: idsOf(quad) }));
  if (player.riichi) return concealed;

  const added = player.melds
    .filter(({ kind }) => kind === 'pon')
    .flatMap((meld) => player.hand.filter(({ type }) => type === meld.tiles[0]!.type))
    .map((tile): Action => ({ type: 'kan', kind: 'shouminkan', tileIds: [tile.id] }));
  return [...concealed, ...added];
}

function keepsRiichiWait(
  state: MatchState,
  player: PlayerState,
  quad: Tile[],
  drawn: Tile,
): boolean {
  if (quad[0]!.type !== drawn.type) return false;
  const waitsWithout = (ids: number[]) =>
    waits(codes(without(player.hand, ids)), state.rules.players).join();
  return waitsWithout([drawn.id]) === waitsWithout(idsOf(quad));
}

const canKita = (state: MatchState, player: PlayerState, drawn: Tile): boolean =>
  state.rules.players === 3 &&
  (player.riichi ? drawn.type === NORTH : player.hand.some(({ type }) => type === NORTH));

export interface Claim {
  tile: Tile;
  from: Seat;
  source: ClaimSource;
}

export function claimActions(
  state: MatchState,
  seat: Seat,
  { tile, from, source }: Claim,
  ronOnly: boolean,
): Action[] {
  const actions: Action[] = [];
  if (winOn(state, seat, { tile, by: 'ron', source })) actions.push({ type: 'ron' });

  const player = state.players[seat]!;
  const canCall = state.rules.allowsCalls && !ronOnly && !player.riichi;
  if (canCall && liveTilesLeft(state.wall) > 0) {
    const matching = player.hand.filter(({ type }) => type === tile.type);
    actions.push(...ponActions(player, matching));
    if (matching.length === 3 && canKan(state)) {
      actions.push({ type: 'kan', kind: 'daiminkan', tileIds: idsOf(matching) });
    }
    const isNext = (from + 1) % state.rules.players === seat;
    if (isNext && state.rules.players === 4) actions.push(...chiActions(player, tile));
  }
  return actions.length > 0 ? [...actions, { type: 'pass' }] : [];
}

const canDiscardAfterCall = (player: PlayerState, used: number[], banned: TileType[]): boolean =>
  without(player.hand, used).some(({ type }) => !banned.includes(type));

function ponActions(player: PlayerState, matching: Tile[]): Action[] {
  const red = matching.find((tile) => tile.red);
  const plain = matching.filter((tile) => !tile.red);
  const choices: [number, number][] = [];
  if (plain[0] && plain[1]) choices.push([plain[0].id, plain[1].id]);
  if (red && plain[0]) choices.push([red.id, plain[0].id]);
  return choices
    .filter((tileIds) => canDiscardAfterCall(player, tileIds, [matching[0]!.type]))
    .map((tileIds) => ({ type: 'pon', tileIds }));
}

function chiActions(player: PlayerState, tile: Tile): Action[] {
  if (isHonor(tile.type)) return [];
  const rank = rankOf(tile.type);
  const distinctOfRank = (wanted: number): Tile[] => {
    const tiles = player.hand.filter(
      ({ type }) => suitOf(type) === suitOf(tile.type) && rankOf(type) === wanted,
    );
    return [...new Map(tiles.map((candidate) => [codeOf(candidate), candidate])).values()];
  };
  const partnerRanks = [
    [rank - 2, rank - 1],
    [rank - 1, rank + 1],
    [rank + 1, rank + 2],
  ] as const;
  return partnerRanks
    .flatMap(([low, high]) =>
      distinctOfRank(low).flatMap((a) => distinctOfRank(high).map((b) => [a, b] as const)),
    )
    .filter(([a, b]) => canDiscardAfterCall(player, [a.id, b.id], kuikaeTypes(tile, [a, b])))
    .map(([a, b]) => ({ type: 'chi', tileIds: [a.id, b.id] }));
}

/** Types that would merely swap the called tile for another that fits the same block. */
export function kuikaeTypes(called: Tile, own: readonly Tile[]): TileType[] {
  const rank = rankOf(called.type);
  const ownRanks = own.map(({ type }) => rankOf(type));
  const low = Math.min(...ownRanks);
  const high = Math.max(...ownRanks);
  const isTwoSided = high - low === 1;
  const otherEnd = rank < low ? high + 1 : low - 1;
  if (!isTwoSided || otherEnd < 1 || otherEnd > 9) return [called.type];
  return [called.type, `${otherEnd}${suitOf(called.type)}` as TileType];
}
