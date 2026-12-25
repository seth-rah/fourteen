import { describe, expect, it } from 'vitest';
import { drills } from '../features/drills/drills';
import { createRng } from '../engine/rng';
import { TILE_KINDS } from '../engine/tiles';
import { textModules, textsIn } from './texts.testkit';

/** Wording that leaves open which tile, block, hand or player is meant. */
const VAGUE_IN_ENGLISH = [
  /\b(?:which|this|that|the|each|every|either|another|other|first|second|third|last|best|weakest|red|green|hidden|new|open) ones?\b(?! (?:of|or|and|tile|two)\b)/i,
  /\b(?:needs?|get|gets|have|has|find|throw|discard|pass on|give you|gives you|isn’t|for) one(?=[.,?!:]| either| with| from| after)/i,
  /\b(?:only|just) one(?: more)?(?: is| can|[.,])/i,
  /\bWhat now\?/i,
  /^How (?:many|much) \S+\?$/,
  /^(?:They|Do that|Do it)\b/,
  /\bThere(?:’s| is) \{/,
  /(?<![Pp]ress )\bRon!/,
  /\b(?:Right|Left|Across) (?:just )?(?:discarded|discards|declared)\b/,
  /\b(?:throw|throws|threw|thrown|throwing)\b/i,
];
const VAGUE_IN_GERMAN = [
  /\bWelche[nmrs]? (?:ist|sind|wirfst|gibst|kannst|passt|hilft|könnte|von)\b/,
  /\b(?:Auf|Mit|Von) welche[nmrs]? (?:kannst|darfst|musst)\b/i,
  /\bWas davon\b/,
  /^Wie viele \S+\?$/,
  /^(?:Davon|Dafür|Damit|Dadurch|Danach)\b/,
  /\b(?:wegwerfen|weggeworfen)\b|\b[Ww][ei]rf\S*\b[^.?!]*\bweg\b/,
  /(?<!\p{L})(?:genau|nur|noch|auch|ein) (?:eine[snrm]?|keine[snrm]?)[.,?!]/u,
];

const isVague = (patterns: RegExp[]) => (text: string) =>
  patterns.some((pattern) => pattern.test(text));

const vagueTextsIn = (value: unknown): string[] => [
  ...textsIn(value, 'en').filter(isVague(VAGUE_IN_ENGLISH)),
  ...textsIn(value, 'de').filter(isVague(VAGUE_IN_GERMAN)),
];

describe('texts name the thing they talk about', () => {
  it.each(Object.entries(textModules))('in %s', (_, module) => {
    expect(vagueTextsIn({ ...(module as object) })).toEqual([]);
  });

  it.each(drills)('on the cards of $id', ({ makeCard }) => {
    const rng = createRng(12);
    for (let index = 0; index < 150; index++) {
      const card = makeCard(rng, index % 2 === 1, TILE_KINDS);
      expect(vagueTextsIn({ ...card, win: undefined })).toEqual([]);
    }
  });
});
