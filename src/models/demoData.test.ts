import { describe, expect, it } from 'vitest';
import { demoTransactions } from './demoData';

describe('demoTransactions', () => {
  it('covers a year of isolated transaction examples', () => {
    expect(demoTransactions).toHaveLength(12);
    expect(new Set(demoTransactions.map(({ date }) => date.getUTCMonth()))).toHaveProperty('size', 12);
    expect(new Set(demoTransactions.map(({ currency }) => currency))).toEqual(new Set(['USD', 'EUR', 'GBP']));
    expect(new Set(demoTransactions.map(({ direction }) => direction))).toEqual(new Set(['debit', 'credit']));
    expect(demoTransactions.every(({ id }) => id?.startsWith('demo-'))).toBe(true);
    expect(demoTransactions.filter(({ classification }) => classification?.category === 'Transfer')).toHaveLength(2);
  });
});
