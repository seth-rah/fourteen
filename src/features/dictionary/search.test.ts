import { describe, expect, it } from 'vitest';
import { dictionary, entryFor } from '../../content/dictionary';
import { parseRichText } from '../../content/richText';
import { terms, type TermId } from '../../content/terms';
import { searchEntries } from './search';

const titles = (query: string) =>
  searchEntries(query, 'en').map(({ title }) => terms[title].jp ?? terms[title].en);

const allTerms = Object.keys(terms) as TermId[];

describe('search', () => {
  it.each(allTerms)('finds %s by its own name as the top result', (id) => {
    const { jp, en } = terms[id];
    for (const name of [jp, en].filter((value) => value !== undefined)) {
      const [first] = searchEntries(name, 'en');
      const found = terms[first!.title];
      expect([found.jp, found.en]).toContain(name);
    }
  });

  it.each([
    'Having Yaku & No Yaku',
    'Dora Indicator',
    'Reading Tiles Without Marks',
    'Prevailing Wind',
    'Seat Wind',
    'Dead Wall',
    'Parent',
    'Child',
    'Fuuro',
    'Exhaustive Draw',
    'Early Turns',
    'Early Suji Trap',
    'Semegaeshi',
  ])('finds the heading "%s"', (heading) => {
    expect(searchEntries(heading, 'en').length).toBeGreaterThan(0);
  });

  it('puts title matches above matches inside a text', () => {
    const results = titles('furiten');
    expect(results[0]).toBe('Furiten');
    expect(results).toContain('Minogashi');
    expect(titles('suji').slice(0, 2)).toContain('Suji');
  });

  it('ignores case, hyphens, spaces and the spelling of long vowels', () => {
    expect(titles('RYUKYOKU')[0]).toBe('Ryuukyoku');
    expect(titles('ryuu-kyoku')[0]).toBe('Ryuukyoku');
    expect(titles('chitoitsu')[0]).toBe('Chiitoitsu');
    expect(titles('kan dora')[0]).toBe('Kandora');
    expect(titles('toi toi')[0]).toBe('Toitoi');
  });

  it('finds other common spellings', () => {
    expect(titles('reach')).toContain('Riichi');
    expect(titles('chow')[0]).toBe('Chi');
    expect(titles('red five')[0]).toBe('Akadora');
  });

  it('searches the text of the chosen language', () => {
    const german = searchEntries('Zugreihenfolge', 'de').map(({ title }) => title);
    expect(german).toContain('wind-tiles');
    expect(searchEntries('Zugreihenfolge', 'en')).toEqual([]);
  });
});

describe('entries', () => {
  it('explain every term', () => {
    expect(allTerms.filter((id) => !entryFor(id))).toEqual([]);
  });

  it('stay brief and contain only valid tiles and links', () => {
    for (const { id, summary, points = [] } of dictionary) {
      expect(points.length, id).toBeLessThanOrEqual(4);
      for (const text of [summary, ...points]) {
        for (const source of Object.values(text)) {
          expect(() => parseRichText(source), id).not.toThrow();
        }
      }
      for (const source of Object.values(summary)) {
        expect(source.match(/[.?!](\s|$)/g)?.length ?? 1, `${id}: ${source}`).toBeLessThanOrEqual(
          2,
        );
      }
    }
  });
});
