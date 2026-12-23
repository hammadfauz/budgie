import { describe, expect, it } from 'vitest';
import type {
  BankConfiguration,
  CategoryOverride,
  ExtractionRule,
  NormalizedTransaction,
  SyncMetadata,
} from './transaction';

describe('transaction types', () => {
  it('represents normalized transaction fields and model metadata', () => {
    const transaction: NormalizedTransaction = {
      provider: 'gmail',
      accountId: 'account-1',
      messageId: 'message-1',
      sourceTransactionId: 'bank-transaction-1',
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
      provider: 'gmail',
      accountId: 'account-1',
      messageId: 'message-1',
      sourceTransactionId: 'bank-transaction-1',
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

  it('represents bank configuration and versioned extraction rules', () => {
    const bank: BankConfiguration = {
      id: 'bank-1',
      provider: 'gmail',
      senderPatterns: ['alerts@example-bank.test'],
      searchPatterns: ['subject:(transaction OR payment)'],
      enabled: true,
      createdAt: new Date('2026-01-01T12:00:00Z'),
      updatedAt: new Date('2026-01-02T12:00:00Z'),
    };
    const rule: ExtractionRule = {
      id: 'rule-1',
      bankConfigurationId: bank.id,
      version: 2,
      fieldMappings: {
        date: 'receivedAt',
        amount: 'amount.value',
        description: 'summary',
      },
      enabled: true,
      createdAt: bank.createdAt,
      updatedAt: bank.updatedAt,
    };

    expect(rule).toMatchObject({
      bankConfigurationId: 'bank-1',
      version: 2,
      fieldMappings: { amount: 'amount.value' },
    });
  });

  it('represents sync state without credentials or message contents', () => {
    const sync: SyncMetadata = {
      provider: 'gmail',
      accountId: 'account-1',
      cursor: 'next-page-token',
      lastSuccessfulSyncAt: new Date('2026-01-02T12:00:00Z'),
      lastError: {
        code: 'provider-unavailable',
        message: 'The provider could not be reached.',
        occurredAt: new Date('2026-01-02T12:01:00Z'),
      },
    };

    expect(sync.lastError).toEqual({
      code: 'provider-unavailable',
      message: 'The provider could not be reached.',
      occurredAt: new Date('2026-01-02T12:01:00Z'),
    });
    expect(sync).not.toHaveProperty('accessToken');
    expect(sync).not.toHaveProperty('rawMessage');
  });
});
