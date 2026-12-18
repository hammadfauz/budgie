export type TransactionDirection = 'debit' | 'credit';

export type TransactionCategory =
  | 'Groceries'
  | 'Dining'
  | 'Transport'
  | 'Shopping'
  | 'Utilities'
  | 'Healthcare'
  | 'Entertainment'
  | 'Travel'
  | 'Cash'
  | 'Other'
  | 'Income'
  | 'Refund'
  | 'Transfer'
  | 'Other credit';

export type ClassificationStatus = 'accepted' | 'review';

export interface ClassificationMetadata {
  category: TransactionCategory;
  confidence: number;
  probabilities: Partial<Record<TransactionCategory, number>>;
  status: ClassificationStatus;
  modelVersion: string;
}

export interface NormalizedTransaction {
  id?: string;
  sourceMessageId: string;
  date: Date;
  amount: number;
  currency: string;
  direction: TransactionDirection;
  description: string;
  merchant?: string;
  accountReference?: string;
  classification?: ClassificationMetadata;
}

export interface CategoryOverride {
  transactionId: string;
  category: TransactionCategory;
  updatedAt: Date;
}
