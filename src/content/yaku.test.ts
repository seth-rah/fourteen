import { describe, expect, it } from 'vitest';
import { scoreWin } from '../engine/score';
import { explainWin } from '../explain/explainWin';
import { yakuEntries } from './yaku';

const withExample = yakuEntries.filter(({ example }) => example);

describe('example hands', () => {
  it.each(withExample)('$id is worth what its page says', (entry) => {
    const result = scoreWin(entry.example!)!;
    const step = explainWin(result).steps.find(({ term }) => term === entry.id);

    if (entry.id === 'kazoe-yakuman') {
      expect(result.limit).toBe('kazoe-yakuman');
      return;
    }
    expect(step).toBeDefined();
    if (entry.tab === 'yakuman') expect(step!.yakuman).toBe(1);
    if (entry.tab === 'double-yakuman') expect(step!.yakuman).toBe(2);
    if (entry.closedHan) {
      const isOpen = entry.example!.melds.some(({ kind }) => kind !== 'ankan');
      expect(step!.han).toBe(isOpen ? entry.openHan : entry.closedHan);
    }
  });

  it('cannot be won open where the page says closed only', () => {
    const closedOnly = withExample.filter((entry) => entry.closedOnly && entry.closedHan);
    for (const { id, example } of closedOnly) {
      const opened = scoreWin({
        ...example!,
        melds: [{ kind: 'pon', tiles: ['1z', '1z', '1z'], calledIndex: 0 }],
        concealed: example!.concealed.slice(3),
      });
      const names = opened ? explainWin(opened).steps.map(({ term }) => term) : [];
      expect(names, id).not.toContain(id);
    }
  });
});
