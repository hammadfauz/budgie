import Dexie, { type Table } from 'dexie';
import type { CategoryOverride, NormalizedTransaction } from './transaction';

export const DATABASE_VERSION = 1;

export class Db extends Dexie {
  transactions!: Table<NormalizedTransaction, string>;
  categoryOverrides!: Table<CategoryOverride, string>;

  constructor() {
    super('BudgieDB');

    this.version(DATABASE_VERSION).stores({
      transactions: 'id, sourceMessageId, date, currency, direction',
      categoryOverrides: 'transactionId, category, updatedAt',
    });
  }
}

export const db = new Db();
