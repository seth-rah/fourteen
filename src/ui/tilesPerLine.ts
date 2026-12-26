/** As many tiles as a phone held upright shows side by side. */
const MOST_IN_A_LINE = 7;

/** How many of these tiles belong on one line of such a phone, so that two lines are about equally long. */
export const tilesPerLine = (count: number): number =>
  count > MOST_IN_A_LINE ? Math.ceil(count / 2) : MOST_IN_A_LINE;
