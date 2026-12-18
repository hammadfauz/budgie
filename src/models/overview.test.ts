import { describe, expect, it } from 'vitest';
import { calculateOverview } from './overview';
import type { NormalizedTransaction } from './transaction';

const transaction = (overrides: Partial<NormalizedTransaction>): NormalizedTransaction => ({
  sourceMessageId: 'message',
  date: new Date('2025-12-15'),
  amount: 10,
  currency: 'USD',
  direction: 'debit',
  description: 'Purchase',
  ...overrides,
});

describe('calculateOverview', () => {
  it('separates currencies, excludes transfers, and keeps twelve months', () => {
    const [eur, usd] = calculateOverview([
      transaction({ amount: 25, date: new Date('2025-12-01'), direction: 'debit' }),
      transaction({ amount: 100, date: new Date('2025-12-02'), direction: 'credit' }),
      transaction({ amount: 300, date: new Date('2025-12-03'), direction: 'debit', classification: { category: 'Transfer', confidence: 1, probabilities: { Transfer: 1 }, status: 'accepted', modelVersion: 'test' } }),
      transaction({ amount: 12, currency: 'EUR', date: new Date('2025-11-01'), direction: 'debit' }),
    ]);

    expect(usd.spending).toBe(25);
    expect(usd.credit).toBe(100);
    expect(usd.netCashFlow).toBe(75);
    expect(usd.months).toHaveLength(12);
    expect(usd.months[0]).toEqual({ month: '2025-01', spending: 0, credit: 0, netCashFlow: 0 });
    expect(usd.months[11]).toEqual({ month: '2025-12', spending: 25, credit: 100, netCashFlow: 75 });
    expect(eur.currency).toBe('EUR');
    expect(eur.spending).toBe(12);
    expect(eur.netCashFlow).toBe(-12);
  });

  it('uses fallback categories and a current month for empty data', () => {
    const overview = calculateOverview([]);

    expect(overview).toEqual([]);
  });

  it('starts the twelve-month window at the latest transaction month', () => {
    const [overview] = calculateOverview([
      transaction({ date: new Date('2026-02-15'), amount: 40 }),
    ]);

    expect(overview.months[0]).toEqual({ month: '2025-03', spending: 0, credit: 0, netCashFlow: 0 });
    expect(overview.months[11]).toEqual({ month: '2026-02', spending: 40, credit: 0, netCashFlow: -40 });
  });

  it('does not create a currency section for transfers alone', () => {
    const overview = calculateOverview([
      transaction({
        currency: 'GBP',
        classification: {
          category: 'Transfer',
          confidence: 1,
          probabilities: { Transfer: 1 },
          status: 'accepted',
          modelVersion: 'test',
        },
      }),
    ]);

    expect(overview).toEqual([expect.objectContaining({
      currency: 'GBP',
      spending: 0,
      credit: 0,
      netCashFlow: 0,
    })]);
  });
});
