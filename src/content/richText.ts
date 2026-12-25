import { parseTiles, type TileCode } from '../engine/tiles';
import { isTermId, type TermId } from './terms';

/** Punctuation right behind a marker must not wrap onto the next line. */
export type Segment =
  | { kind: 'text'; text: string }
  | { kind: 'tiles'; tiles: TileCode[]; punctuation?: string }
  | { kind: 'term'; id: TermId; label?: string; punctuation?: string };

const MARKER = /(?:\{([^}]+)\}|\[\[([^\]|]+)(?:\|([^\]]+))?\]\])([.,:;!?]*)/g;

/** Splits text at `{123p}` (tiles) and `[[furiten]]` or `[[furiten|custom label]]` (terms). */
export function parseRichText(source: string): Segment[] {
  const segments: Segment[] = [];
  let end = 0;
  for (const match of source.matchAll(MARKER)) {
    if (match.index > end) segments.push({ kind: 'text', text: source.slice(end, match.index) });
    segments.push(toMarkerSegment(match));
    end = match.index + match[0].length;
  }
  if (end < source.length) segments.push({ kind: 'text', text: source.slice(end) });
  return segments;
}

function toMarkerSegment([, tiles, termId = '', label, marks]: RegExpMatchArray): Segment {
  const punctuation = marks ? { punctuation: marks } : {};
  if (tiles !== undefined) {
    return { kind: 'tiles', tiles: parseTiles(tiles), ...punctuation };
  }
  if (!isTermId(termId)) throw new Error(`Unknown term: ${termId}`);
  return { kind: 'term', id: termId, label, ...punctuation };
}
