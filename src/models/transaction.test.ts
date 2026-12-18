import { describe, expect, it } from 'vitest';
import type {
  CategoryOverride,
  NormalizedTransaction,
} from './transaction';

describe('transaction types', () => {
  it('represents normalized transaction fields and model metadata', () => {
    const transaction: NormalizedTransaction = {
      sourceMessageId: 'gmail-message-1',
      date: new Date('2026-01-01T12:00:00Z'),
      amount: 1250,
      currency: 'PKR',
      direction: 'debit',
      description: 'Card purchase',
      merchant: 'Example Store',
      accountReference: '1234',
      classification: {
        category: 'Shopping',
        confidence: 0.98,
        probabilities: { Shopping: 0.98 },
        status: 'accepted',
        modelVersion: 'laya-1',
      },
    };

    expect(transaction).toMatchObject({
      sourceMessageId: 'gmail-message-1',
      direction: 'debit',
      classification: { category: 'Shopping' },
    });
  });

  it('represents a category override separately from model metadata', () => {
    const override: CategoryOverride = {
      transactionId: 'transaction-1',
      category: 'Groceries',
      updatedAt: new Date('2026-01-02T12:00:00Z'),
    };

    expect(override).toEqual({
      transactionId: 'transaction-1',
      category: 'Groceries',
      updatedAt: new Date('2026-01-02T12:00:00Z'),
    });
  });
});
