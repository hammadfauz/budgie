import { db } from './db';
import type {
  BankConfiguration,
  CategoryOverride,
  ExtractionRule,
  NormalizedTransaction,
  SyncMetadata,
} from './transaction';
import {
  validateBankConfiguration,
  validateCategoryOverride,
  validateExtractionRule,
  validateSyncMetadata,
  validateTransaction,
} from './persistenceValidation';
import { runPersistenceOperation } from './persistenceError';

const createTransactionId = (): string => crypto.randomUUID();

const hasSameSourceIdentity = (
  left: NormalizedTransaction,
  right: NormalizedTransaction,
): boolean => {
  return (
    left.sourceMessageId === right.sourceMessageId &&
    left.provider === right.provider &&
    left.accountId === right.accountId &&
    left.sourceTransactionId === right.sourceTransactionId
  );
};

const findExistingTransaction = async (
  transaction: NormalizedTransaction,
): Promise<NormalizedTransaction | undefined> => {
  return db.transactions
    .where('sourceMessageId')
    .equals(transaction.sourceMessageId)
    .filter((existing) => hasSameSourceIdentity(existing, transaction))
    .first();
};

const upsertTransactionInCurrentTransaction = async (
  transaction: NormalizedTransaction,
): Promise<string> => {
  const existing = await findExistingTransaction(transaction);
  const id = existing?.id ?? transaction.id ?? createTransactionId();
  await db.transactions.put({ ...transaction, id });
  return id;
};

export const upsertTransaction = async (
  transaction: NormalizedTransaction,
): Promise<string> => {
  return runPersistenceOperation('transaction upsert', async () => {
    validateTransaction(transaction);
    return db.transaction('rw', db.transactions, async () => {
      return upsertTransactionInCurrentTransaction(transaction);
    });
  });
};

export const saveTransaction = async (
  transaction: NormalizedTransaction,
): Promise<string> => {
  return upsertTransaction(transaction);
};

export const upsertTransactions = async (
  transactions: NormalizedTransaction[],
): Promise<string[]> => {
  return runPersistenceOperation('transaction bulk upsert', async () => {
    transactions.forEach(validateTransaction);
    return db.transaction('rw', db.transactions, async () => {
      const ids: string[] = [];
      for (const transaction of transactions) {
        ids.push(await upsertTransactionInCurrentTransaction(transaction));
      }
      return ids;
    });
  });
};

export const saveTransactions = upsertTransactions;

export const getTransactions = (): Promise<NormalizedTransaction[]> => {
  return runPersistenceOperation('transaction read', () => db.transactions.toArray());
};

export const saveCategoryOverride = async (
  override: CategoryOverride,
): Promise<void> => {
  await runPersistenceOperation('category override save', async () => {
    validateCategoryOverride(override);
    await db.categoryOverrides.put(override);
  });
};

export const getCategoryOverride = (
  transactionId: string,
): Promise<CategoryOverride | undefined> => {
  return runPersistenceOperation('category override read', () =>
    db.categoryOverrides.get(transactionId),
  );
};

export const saveBankConfiguration = async (
  configuration: BankConfiguration,
): Promise<void> => {
  await runPersistenceOperation('bank configuration save', async () => {
    validateBankConfiguration(configuration);
    await db.bankConfigurations.put(configuration);
  });
};

export const getBankConfiguration = (
  id: string,
): Promise<BankConfiguration | undefined> => {
  return runPersistenceOperation('bank configuration read', () =>
    db.bankConfigurations.get(id),
  );
};

export const getBankConfigurations = (): Promise<BankConfiguration[]> => {
  return runPersistenceOperation('bank configuration list', () =>
    db.bankConfigurations.toArray(),
  );
};

export const deleteBankConfiguration = async (id: string): Promise<void> => {
  await runPersistenceOperation('bank configuration delete', () =>
    db.bankConfigurations.delete(id),
  );
};

export const saveExtractionRule = async (rule: ExtractionRule): Promise<void> => {
  await runPersistenceOperation('extraction rule save', async () => {
    validateExtractionRule(rule);
    await db.extractionRules.put(rule);
  });
};

export const getExtractionRule = (
  id: string,
): Promise<ExtractionRule | undefined> => {
  return runPersistenceOperation('extraction rule read', () =>
    db.extractionRules.get(id),
  );
};

export const getExtractionRules = (): Promise<ExtractionRule[]> => {
  return runPersistenceOperation('extraction rule list', () =>
    db.extractionRules.toArray(),
  );
};

export const deleteExtractionRule = async (id: string): Promise<void> => {
  await runPersistenceOperation('extraction rule delete', () =>
    db.extractionRules.delete(id),
  );
};

export const saveSyncMetadata = async (
  metadata: SyncMetadata,
): Promise<void> => {
  await runPersistenceOperation('sync metadata save', async () => {
    validateSyncMetadata(metadata);
    await db.syncMetadata.put(metadata);
  });
};

export const updateSyncMetadata = saveSyncMetadata;

export const getSyncMetadata = (
  provider: string,
  accountId: string,
): Promise<SyncMetadata | undefined> => {
  return runPersistenceOperation('sync metadata read', () =>
    db.syncMetadata.get([provider, accountId]),
  );
};
