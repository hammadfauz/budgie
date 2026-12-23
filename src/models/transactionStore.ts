import { db } from './db';
import type {
  CategoryOverride,
  NormalizedTransaction,
} from './transaction';
import {
  validateCategoryOverride,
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
