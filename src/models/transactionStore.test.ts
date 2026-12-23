import { afterEach, describe, expect, it, vi } from 'vitest';
import { db } from './db';
import {
  getCategoryOverride,
  getTransactions,
  saveCategoryOverride,
  saveTransaction,
  upsertTransaction,
  upsertTransactions,
} from './transactionStore';
import type { NormalizedTransaction } from './transaction';
import { PersistenceError } from './persistenceError';

const transaction: NormalizedTransaction = {
  sourceMessageId: 'gmail-message-1',
  date: new Date('2026-01-01T12:00:00Z'),
  amount: 1250,
  currency: 'PKR',
  direction: 'debit',
  description: 'Card purchase',
};

describe('transaction store', () => {
  afterEach(async () => {
    if (!db.isOpen()) await db.open();
    await db.transaction('rw', db.tables, async () => {
      await Promise.all(db.tables.map((table) => table.clear()));
    });
  });

  it('persists a transaction across a database reopen', async () => {
    const id = await saveTransaction(transaction);
    db.close();
    await db.open();

    await expect(getTransactions()).resolves.toEqual([{ ...transaction, id }]);
  });

  it('preserves a supplied transaction ID', async () => {
    const id = await saveTransaction({ ...transaction, id: 'transaction-1' });

    expect(id).toBe('transaction-1');
  });

  it('updates a transaction with the same stable source identity', async () => {
    const firstId = await upsertTransaction(transaction);
    const secondId = await upsertTransaction({
      ...transaction,
      amount: 1500,
      description: 'Updated card purchase',
    });

    expect(secondId).toBe(firstId);
    await expect(getTransactions()).resolves.toEqual([
      { ...transaction, amount: 1500, description: 'Updated card purchase', id: firstId },
    ]);
  });

  it('upserts a bulk batch atomically', async () => {
    const imported = [
      { ...transaction, id: 'transaction-1' },
      { ...transaction, id: 'transaction-2', sourceMessageId: 'gmail-message-2' },
    ];

    await expect(upsertTransactions(imported)).resolves.toEqual([
      'transaction-1',
      'transaction-2',
    ]);
    await expect(getTransactions()).resolves.toHaveLength(2);
  });

  it('validates the complete bulk batch before writing', async () => {
    const result = expect(
      upsertTransactions([
        { ...transaction, id: 'transaction-1' },
        { ...transaction, id: 'transaction-2', sourceMessageId: '' },
      ]),
    ).rejects;

    await result.toBeInstanceOf(PersistenceError);
    await expect(
      upsertTransactions([{ ...transaction, sourceMessageId: '' }]),
    ).rejects.toMatchObject({ kind: 'validation' });

    await expect(getTransactions()).resolves.toEqual([]);
  });

  it('stores category overrides independently from transactions', async () => {
    await saveTransaction({ ...transaction, id: 'transaction-1' });
    await saveCategoryOverride({
      transactionId: 'transaction-1',
      category: 'Groceries',
      updatedAt: new Date('2026-01-02T12:00:00Z'),
    });

    await expect(getCategoryOverride('transaction-1')).resolves.toEqual({
      transactionId: 'transaction-1',
      category: 'Groceries',
      updatedAt: new Date('2026-01-02T12:00:00Z'),
    });
    await expect(getTransactions()).resolves.toHaveLength(1);
  });

  it('preserves transactions and overrides after reopening the database', async () => {
    await saveTransaction({ ...transaction, id: 'transaction-1' });
    await saveCategoryOverride({
      transactionId: 'transaction-1',
      category: 'Groceries',
      updatedAt: new Date('2026-01-02T12:00:00Z'),
    });

    db.close();
    await db.open();

    await expect(getTransactions()).resolves.toEqual([{ ...transaction, id: 'transaction-1' }]);
    await expect(getCategoryOverride('transaction-1')).resolves.toEqual({
      transactionId: 'transaction-1',
      category: 'Groceries',
      updatedAt: new Date('2026-01-02T12:00:00Z'),
    });
  });

  it('returns no override for an unknown transaction', async () => {
    await expect(getCategoryOverride('missing')).resolves.toBeUndefined();
  });

  it('surfaces IndexedDB failures as typed persistence errors', async () => {
    const readError = Object.assign(new Error('database unavailable'), {
      name: 'InvalidStateError',
    });
    const read = vi.spyOn(db.transactions, 'toArray').mockRejectedValue(readError);

    await expect(getTransactions()).rejects.toMatchObject({
      kind: 'indexeddb',
      cause: readError,
    });

    read.mockRestore();
    expect(await getTransactions()).toEqual([]);
  });
});
