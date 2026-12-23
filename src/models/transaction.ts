export type TransactionDirection = 'debit' | 'credit';

export type ProviderId = string;

export type ExtractionField =
  | 'date'
  | 'amount'
  | 'currency'
  | 'direction'
  | 'description'
  | 'merchant'
  | 'accountReference';

export type ExtractionFieldMappings = Partial<
  Record<ExtractionField, string>
>;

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
  provider?: ProviderId;
  accountId?: string;
  messageId?: string;
  sourceTransactionId?: string;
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

export interface BankConfiguration {
  id: string;
  provider: ProviderId;
  senderPatterns: string[];
  searchPatterns: string[];
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ExtractionRule {
  id: string;
  bankConfigurationId: string;
  version: number;
  fieldMappings: ExtractionFieldMappings;
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SyncError {
  code: string;
  message: string;
  occurredAt: Date;
}

export interface SyncMetadata {
  provider: ProviderId;
  accountId: string;
  cursor?: string;
  lastSuccessfulSyncAt?: Date;
  lastError?: SyncError;
}
