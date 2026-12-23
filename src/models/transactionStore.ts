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
  validateTransaction(transaction);
  return db.transaction('rw', db.transactions, async () => {
    return upsertTransactionInCurrentTransaction(transaction);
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
  transactions.forEach(validateTransaction);
  return db.transaction('rw', db.transactions, async () => {
    const ids: string[] = [];
    for (const transaction of transactions) {
      ids.push(await upsertTransactionInCurrentTransaction(transaction));
    }
    return ids;
  });
};

export const saveTransactions = upsertTransactions;

export const getTransactions = (): Promise<NormalizedTransaction[]> => {
  return db.transactions.toArray();
};

export const saveCategoryOverride = async (
  override: CategoryOverride,
): Promise<void> => {
  validateCategoryOverride(override);
  await db.categoryOverrides.put(override);
};

export const getCategoryOverride = (
  transactionId: string,
): Promise<CategoryOverride | undefined> => {
  return db.categoryOverrides.get(transactionId);
};

export const saveBankConfiguration = async (
  configuration: BankConfiguration,
): Promise<void> => {
  validateBankConfiguration(configuration);
  await db.bankConfigurations.put(configuration);
};

export const getBankConfiguration = (
  id: string,
): Promise<BankConfiguration | undefined> => {
  return db.bankConfigurations.get(id);
};

export const getBankConfigurations = (): Promise<BankConfiguration[]> => {
  return db.bankConfigurations.toArray();
};

export const deleteBankConfiguration = async (id: string): Promise<void> => {
  await db.bankConfigurations.delete(id);
};

export const saveExtractionRule = async (rule: ExtractionRule): Promise<void> => {
  validateExtractionRule(rule);
  await db.extractionRules.put(rule);
};

export const getExtractionRule = (
  id: string,
): Promise<ExtractionRule | undefined> => {
  return db.extractionRules.get(id);
};

export const getExtractionRules = (): Promise<ExtractionRule[]> => {
  return db.extractionRules.toArray();
};

export const deleteExtractionRule = async (id: string): Promise<void> => {
  await db.extractionRules.delete(id);
};

export const saveSyncMetadata = async (
  metadata: SyncMetadata,
): Promise<void> => {
  validateSyncMetadata(metadata);
  await db.syncMetadata.put(metadata);
};

export const updateSyncMetadata = saveSyncMetadata;

export const getSyncMetadata = (
  provider: string,
  accountId: string,
): Promise<SyncMetadata | undefined> => {
  return db.syncMetadata.get([provider, accountId]);
};
