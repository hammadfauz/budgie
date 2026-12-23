import { db } from './db';
import type {
  CategoryOverride,
  NormalizedTransaction,
} from './transaction';
import {
  validateCategoryOverride,
  validateTransaction,
} from './persistenceValidation';

const createTransactionId = (): string => crypto.randomUUID();

export const saveTransaction = async (
  transaction: NormalizedTransaction,
): Promise<string> => {
  validateTransaction(transaction);
  const id = transaction.id ?? createTransactionId();
  await db.transactions.put({ ...transaction, id });
  return id;
};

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
