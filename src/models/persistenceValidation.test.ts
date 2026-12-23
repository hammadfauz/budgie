import { describe, expect, it } from 'vitest';
import {
  validateBankConfiguration,
  validateCategoryOverride,
  validateExtractionRule,
  validateSyncMetadata,
  validateTransaction,
} from './persistenceValidation';

const date = new Date('2026-01-01T12:00:00Z');

describe('persistence validation', () => {
  it('accepts valid persisted records', () => {
    expect(() =>
      validateTransaction({
        sourceMessageId: 'message',
        date,
        amount: 100,
        currency: 'PKR',
        direction: 'debit',
        description: 'Purchase',
      }),
    ).not.toThrow();
    expect(() =>
      validateCategoryOverride({
        transactionId: 'transaction',
        category: 'Groceries',
        updatedAt: date,
      }),
    ).not.toThrow();
    expect(() =>
      validateBankConfiguration({
        id: 'bank',
        provider: 'gmail',
        senderPatterns: ['bank.example'],
        searchPatterns: ['from:bank.example'],
        enabled: true,
        createdAt: date,
        updatedAt: date,
      }),
    ).not.toThrow();
    expect(() =>
      validateExtractionRule({
        id: 'rule',
        bankConfigurationId: 'bank',
        version: 1,
        fieldMappings: { amount: 'amount' },
        enabled: true,
        createdAt: date,
        updatedAt: date,
      }),
    ).not.toThrow();
    expect(() =>
      validateSyncMetadata({ provider: 'gmail', accountId: 'account' }),
    ).not.toThrow();
  });

  it('rejects invalid values before persistence', () => {
    expect(() =>
      validateTransaction({
        sourceMessageId: '',
        date,
        amount: Number.NaN,
        currency: 'PKR',
        direction: 'debit',
        description: 'Purchase',
      }),
    ).toThrow('Invalid transaction');
    expect(() =>
      validateTransaction({
        sourceMessageId: 'message',
        sourceTransactionId: '',
        date,
        amount: 100,
        currency: 'PKR',
        direction: 'debit',
        description: 'Purchase',
      }),
    ).toThrow('Invalid transaction');
    expect(() =>
      validateCategoryOverride({
        transactionId: '',
        category: 'Groceries',
        updatedAt: date,
      }),
    ).toThrow('Invalid category override');
    expect(() =>
      validateBankConfiguration({
        id: 'bank',
        provider: 'gmail',
        senderPatterns: [''],
        searchPatterns: [],
        enabled: true,
        createdAt: date,
        updatedAt: date,
      }),
    ).toThrow('Invalid bank configuration');
    expect(() =>
      validateExtractionRule({
        id: 'rule',
        bankConfigurationId: 'bank',
        version: 0,
        fieldMappings: {},
        enabled: true,
        createdAt: date,
        updatedAt: date,
      }),
    ).toThrow('Invalid extraction rule');
    expect(() =>
      validateSyncMetadata({
        provider: 'gmail',
        accountId: 'account',
        lastError: { code: '', message: 'error', occurredAt: date },
      }),
    ).toThrow('Invalid sync metadata');
  });
});
