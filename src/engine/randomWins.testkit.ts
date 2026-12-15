import { pick, randomInt, shuffle, type Rng } from './rng';
import type { MeldKind, WinInput } from './score';
import {
  codeOf,
  isHonor,
  isTerminalOrHonor,
  rankOf,
  suitOf,
  tileSet,
  typesInPlay,
  type PlayerCount,
  type Tile,
  type TileCode,
  type TileType,
} from './tiles';

type Filter = (type: TileType) => boolean;

const THEMES: Filter[] = [
  () => true,
  () => true,
  (type) => !isTerminalOrHonor(type),
  (type) => isTerminalOrHonor(type),
  (type) => suitOf(type) === 'p' || isHonor(type),
  (type) => suitOf(type) === 's',
  (type) => isHonor(type) || rankOf(type) >= 7,
  (type) => ['2s', '3s', '4s', '6s', '8s', '6z'].includes(type),
];

class TilePool {
  private tiles: Tile[];

  constructor(rng: Rng, players: PlayerCount) {
    this.tiles = shuffle(rng, tileSet(players));
  }

  has(types: TileType[]): boolean {
    return [...new Set(types)].every(
      (type) =>
        this.tiles.filter((tile) => tile.type === type).length >=
        types.filter((wanted) => wanted === type).length,
    );
  }

  take(types: TileType[]): TileCode[] {
    return types.map((type) => {
      const index = this.tiles.findIndex((tile) => tile.type === type);
      return codeOf(this.tiles.splice(index, 1)[0]!);
    });
  }

  takeAny(count: number): TileCode[] {
    return this.tiles.splice(0, count).map(codeOf);
  }
}

const sequenceFrom = (type: TileType): TileType[] =>
  [0, 1, 2].map((step) => `${rankOf(type) + step}${suitOf(type)}` as TileType);

function randomGroup(rng: Rng, types: TileType[], allowed: Filter, sequenceChance: number) {
  const start = pick(rng, types);
  const canStartSequence = !isHonor(start) && rankOf(start) <= 7;
  if (canStartSequence && rng() < sequenceChance) {
    const sequence = sequenceFrom(start);
    if (sequence.every((type) => types.includes(type) && allowed(type))) return sequence;
  }
  return new Array<TileType>(rng() < 0.12 ? 4 : 3).fill(start);
}

const CALLED_KINDS: MeldKind[] = ['daiminkan', 'shouminkan', 'ankan'];

/** A random hand that is complete in shape; it may still lack a yaku. */
export function randomWin(rng: Rng, players: PlayerCount): WinInput | null {
  const allowed = pick(rng, THEMES);
  const types = typesInPlay(players).filter(allowed);
  const pool = new TilePool(rng, players);
  const openChance = pick(rng, [0, 0, 0.3, 0.8]);
  const sequenceChance = pick(rng, [0.1, 0.6, 0.95]);

  let concealed: TileCode[] = [];
  const melds: WinInput['melds'] = [];

  if (rng() < 0.06) {
    const pairs = shuffle(rng, types).slice(0, 7);
    if (pairs.length < 7) return null;
    concealed = pool.take(pairs.flatMap((type) => [type, type]));
  } else {
    for (let group = 0; group < 4; group++) {
      const tiles = randomGroup(rng, types, allowed, sequenceChance);
      if (!pool.has(tiles)) return null;
      const isSequence = tiles[0] !== tiles[1];
      const isOpen = rng() < openChance && !(isSequence && players === 3);
      const codes = pool.take(tiles);
      if (tiles.length === 4) {
        const kind = isOpen ? pick(rng, CALLED_KINDS) : 'ankan';
        melds.push({ kind, tiles: codes });
      } else if (isOpen) {
        melds.push({ kind: isSequence ? 'chi' : 'pon', tiles: codes, calledIndex: 0 });
      } else {
        concealed.push(...codes);
      }
    }
    const pair = pick(rng, types);
    if (!pool.has([pair, pair])) return null;
    concealed.push(...pool.take([pair, pair]));
  }

  const [winTile] = concealed.splice(randomInt(rng, concealed.length), 1);
  const isClosed = melds.every(({ kind }) => kind === 'ankan');
  const riichi = isClosed && rng() < 0.4 ? pick(rng, ['riichi', 'double'] as const) : undefined;
  const ippatsu = riichi !== undefined && rng() < 0.3;
  const indicators = 1 + melds.filter(({ tiles }) => tiles.length === 4).length;
  const northUsed = [...concealed, winTile!, ...melds.flatMap(({ tiles }) => tiles)].filter(
    (code) => code === '4z',
  ).length;
  const kita = players === 3 ? Math.min(randomInt(rng, 4), 4 - northUsed) : 0;
  if (!pool.has(new Array<TileType>(kita).fill('4z'))) return null;
  pool.take(new Array<TileType>(kita).fill('4z'));

  return {
    concealed,
    melds,
    winTile: winTile!,
    by: rng() < 0.5 ? 'tsumo' : 'ron',
    players,
    seatWind: randomInt(rng, players),
    roundWind: randomInt(rng, 2),
    doraIndicators: pool.takeAny(indicators),
    uraIndicators: pool.takeAny(indicators),
    riichi,
    ippatsu,
    lastTile: !ippatsu && rng() < 0.05,
    kita,
  };
}
