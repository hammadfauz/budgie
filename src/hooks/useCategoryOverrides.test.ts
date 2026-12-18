import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { db } from '../models/db';
import { getCategoryOverride } from '../models/transactionStore';
import type { NormalizedTransaction } from '../models/transaction';
import { useCategoryOverrides } from './useCategoryOverrides';

const transaction: NormalizedTransaction = {
  id: 'demo-transaction',
  sourceMessageId: 'demo-transaction',
  date: new Date('2026-01-01'),
  amount: 10,
  currency: 'USD',
  direction: 'debit',
  description: 'Coffee',
  classification: {
    category: 'Dining',
    confidence: 1,
    probabilities: { Dining: 1 },
    status: 'accepted',
    modelVersion: 'test',
  },
};
const transactions = [transaction];

describe('useCategoryOverrides', () => {
  afterEach(async () => {
    if (!db.isOpen()) await db.open();
    await db.categoryOverrides.clear();
  });

  it('loads and persists a category override', async () => {
    const { result } = renderHook(() => useCategoryOverrides(transactions));

    await waitFor(() => expect(result.current.overrides).toEqual({}));

    await act(async () => {
      await result.current.updateCategory(transaction.id!, 'Groceries');
    });

    await waitFor(() => expect(result.current.overrides).toEqual({ 'demo-transaction': 'Groceries' }));
    await expect(getCategoryOverride('demo-transaction')).resolves.toMatchObject({
      transactionId: 'demo-transaction',
      category: 'Groceries',
    });
  });

  it('loads an existing category override', async () => {
    await db.categoryOverrides.put({
      transactionId: 'demo-transaction',
      category: 'Groceries',
      updatedAt: new Date('2026-01-02'),
    });

    const { result } = renderHook(() => useCategoryOverrides(transactions));

    await waitFor(() => expect(result.current.overrides).toEqual({ 'demo-transaction': 'Groceries' }));
  });
});
