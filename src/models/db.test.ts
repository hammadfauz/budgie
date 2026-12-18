import { afterEach, describe, expect, it } from 'vitest';
import { DATABASE_VERSION, db } from './db';

describe('Budgie database', () => {
  afterEach(async () => {
    await db.transaction('rw', db.tables, async () => {
      await Promise.all(db.tables.map((table) => table.clear()));
    });
  });

  it('uses the versioned transaction schema', () => {
    expect(db.verno).toBe(DATABASE_VERSION);
    expect(db.tables.map((table) => table.name)).toEqual([
      'transactions',
      'categoryOverrides',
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
});
