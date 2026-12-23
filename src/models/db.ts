import Dexie, { type Table } from 'dexie';
import type {
  BankConfiguration,
  CategoryOverride,
  ExtractionRule,
  NormalizedTransaction,
  SyncMetadata,
} from './transaction';

export const DATABASE_VERSION = 2;

export class Db extends Dexie {
  transactions!: Table<NormalizedTransaction, string>;
  bankConfigurations!: Table<BankConfiguration, string>;
  extractionRules!: Table<ExtractionRule, string>;
  categoryOverrides!: Table<CategoryOverride, string>;
  syncMetadata!: Table<SyncMetadata, [string, string]>;

  constructor() {
    super('BudgieDB');

    this.version(DATABASE_VERSION)
      .stores({
        transactions: 'id, sourceMessageId, date, currency, direction',
        bankConfigurations: 'id, provider, enabled',
        extractionRules: 'id, bankConfigurationId, version, enabled',
        categoryOverrides: 'transactionId, category, updatedAt',
        syncMetadata:
          '[provider+accountId], provider, accountId, lastSuccessfulSyncAt',
      })
      .upgrade(async (transaction) => {
        await Promise.all([
          transaction.table('transactions').clear(),
          transaction.table('categoryOverrides').clear(),
        ]);
      });
  }
}

export const db = new Db();
