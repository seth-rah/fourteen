import type { Hand, Tiles } from 'mahjong-tile-efficiency';

/** The package ships these, but its own type file misspells the first and leaves out the second. */
declare module 'mahjong-tile-efficiency' {
  export function tilesToHand(tiles: Tiles): Hand;
  export const cal: {
    calShantenMenzu(hand: Hand, groups: number): number;
    calShantenKokushi(hand: Hand): number;
    calShantenChiitoi(hand: Hand): number;
  };
}
