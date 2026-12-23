import Dexie from 'dexie';
import { afterEach, describe, expect, it } from 'vitest';
import { DATABASE_VERSION, db } from './db';

describe('Budgie database', () => {
  afterEach(async () => {
    await db.transaction('rw', db.tables, async () => {
      await Promise.all(db.tables.map((table) => table.clear()));
    });
  });

  it('uses the canonical versioned schema', () => {
    expect(db.verno).toBe(DATABASE_VERSION);
    expect(db.tables.map((table) => table.name)).toEqual([
      'transactions',
      'bankConfigurations',
      'extractionRules',
      'categoryOverrides',
      'syncMetadata',
    ]);
    expect(db.transactions.schema.indexes.map((index) => index.name)).toEqual([
      'sourceMessageId',
      'date',
      'currency',
      'direction',
    ]);
  });

  it('uses the transaction ID as the category override key', () => {
    const primaryKey = db.categoryOverrides.schema.primKey;

    expect(primaryKey.name).toBe('transactionId');
    expect(primaryKey.keyPath).toBe('transactionId');
  });

  it('uses provider and account as the sync metadata key', () => {
    const primaryKey = db.syncMetadata.schema.primKey;

    expect(primaryKey.name).toBe('[provider+accountId]');
    expect(primaryKey.keyPath).toEqual(['provider', 'accountId']);
  });

  it('resets disposable v1 data during the baseline upgrade', async () => {
    db.close();
    await Dexie.delete('BudgieDB');

    const legacyDb = new Dexie('BudgieDB');
    legacyDb.version(1).stores({
      transactions: 'id, sourceMessageId, date, currency, direction',
      categoryOverrides: 'transactionId, category, updatedAt',
    });
    await legacyDb.open();
    await legacyDb.table('transactions').add({
      id: 'legacy-transaction',
      sourceMessageId: 'legacy-message',
      date: new Date('2026-01-01T12:00:00Z'),
      amount: 100,
      currency: 'PKR',
      direction: 'debit',
      description: 'Legacy transaction',
    });
    await legacyDb.table('categoryOverrides').add({
      transactionId: 'legacy-transaction',
      category: 'Other',
      updatedAt: new Date('2026-01-01T12:00:00Z'),
    });
    legacyDb.close();

    await db.open();

    expect(await db.transactions.count()).toBe(0);
    expect(await db.categoryOverrides.count()).toBe(0);
    expect(db.verno).toBe(DATABASE_VERSION);
  });
});
