import { createRng, shuffle } from './rng';
import {
  codeOf,
  parseTiles,
  tileSet,
  typeOf,
  type PlayerCount,
  type Tile,
  type TileCode,
} from './tiles';

/** Fixes chosen tiles of a deal; everything left out is filled at random. */
export interface WallScript {
  /** Starting hands by seat. Shorter hands are topped up at random. */
  hands?: string[];
  draws?: string;
  dora?: string;
  ura?: string;
  rinshan?: string;
}

export interface Wall {
  tiles: Tile[];
  drawn: number;
  rinshanDrawn: number;
  doraRevealed: number;
}

export const STARTING_HAND = 13;
const DEAD_WALL = 14;
export const RINSHAN_TILES = 4;
export const INDICATORS = 5;

export function buildWall(players: PlayerCount, seed: number, script: WallScript = {}): Wall {
  const pool = shuffle(createRng(seed), tileSet(players));
  const slots: (Tile | undefined)[] = new Array(pool.length).fill(undefined);
  const deadStart = pool.length - DEAD_WALL;

  const place = (notation: string | undefined, start: number) =>
    parseTiles(notation ?? '').forEach((code, offset) => {
      slots[start + offset] = takeTile(pool, code);
    });

  script.hands?.forEach((hand, seat) => place(hand, seat * STARTING_HAND));
  place(script.draws, players * STARTING_HAND);
  place(script.rinshan, deadStart);
  place(script.dora, deadStart + RINSHAN_TILES);
  place(script.ura, deadStart + RINSHAN_TILES + INDICATORS);

  return {
    tiles: slots.map((tile) => tile ?? pool.pop()!),
    drawn: players * STARTING_HAND,
    rinshanDrawn: 0,
    doraRevealed: 1,
  };
}

function takeTile(pool: Tile[], code: TileCode): Tile {
  const exact = pool.findIndex((tile) => codeOf(tile) === code);
  const index = exact >= 0 ? exact : pool.findIndex((tile) => tile.type === typeOf(code));
  const [tile] = index >= 0 ? pool.splice(index, 1) : [];
  if (!tile) throw new Error(`The wall has no ${code} left`);
  return tile;
}

export const startingHand = (wall: Wall, seat: number): Tile[] =>
  wall.tiles.slice(seat * STARTING_HAND, (seat + 1) * STARTING_HAND);

export const liveTilesLeft = (wall: Wall): number =>
  wall.tiles.length - DEAD_WALL - wall.rinshanDrawn - wall.drawn;

export function drawLive(wall: Wall): Tile {
  return wall.tiles[wall.drawn++]!;
}

/** Past the four reserved tiles, replacements come from the end of the live wall. */
export function drawRinshan(wall: Wall): Tile {
  const deadStart = wall.tiles.length - DEAD_WALL;
  const taken = wall.rinshanDrawn++;
  return wall.tiles[
    taken < RINSHAN_TILES ? deadStart + taken : deadStart - 1 - (taken - RINSHAN_TILES)
  ]!;
}

const indicatorsFrom = (wall: Wall, offset: number): Tile[] => {
  const start = wall.tiles.length - DEAD_WALL + offset;
  return wall.tiles.slice(start, start + wall.doraRevealed);
};

export const doraIndicators = (wall: Wall): Tile[] => indicatorsFrom(wall, RINSHAN_TILES);
export const uraIndicators = (wall: Wall): Tile[] =>
  indicatorsFrom(wall, RINSHAN_TILES + INDICATORS);
