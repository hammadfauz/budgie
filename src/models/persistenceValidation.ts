import type {
  BankConfiguration,
  CategoryOverride,
  ExtractionRule,
  NormalizedTransaction,
  SyncMetadata,
} from './transaction';

const isNonEmptyString = (value: unknown): value is string => {
  return typeof value === 'string' && value.trim().length > 0;
};

const isValidDate = (value: unknown): value is Date => {
  return value instanceof Date && !Number.isNaN(value.getTime());
};

const invalid = (recordType: string): never => {
  throw new Error(`Invalid ${recordType}`);
};

export const validateTransaction = (
  transaction: NormalizedTransaction,
): void => {
  if (
    (transaction.id !== undefined && !isNonEmptyString(transaction.id)) ||
    (transaction.provider !== undefined && !isNonEmptyString(transaction.provider)) ||
    (transaction.accountId !== undefined && !isNonEmptyString(transaction.accountId)) ||
    (transaction.messageId !== undefined && !isNonEmptyString(transaction.messageId)) ||
    (transaction.sourceTransactionId !== undefined &&
      !isNonEmptyString(transaction.sourceTransactionId)) ||
    !isNonEmptyString(transaction.sourceMessageId) ||
    !isValidDate(transaction.date) ||
    !Number.isFinite(transaction.amount) ||
    !isNonEmptyString(transaction.currency) ||
    !['debit', 'credit'].includes(transaction.direction) ||
    !isNonEmptyString(transaction.description)
  ) {
    invalid('transaction');
  }
};

export const validateCategoryOverride = (
  override: CategoryOverride,
): void => {
  if (
    !isNonEmptyString(override.transactionId) ||
    !isNonEmptyString(override.category) ||
    !isValidDate(override.updatedAt)
  ) {
    invalid('category override');
  }
};

export const validateBankConfiguration = (
  configuration: BankConfiguration,
): void => {
  if (
    !isNonEmptyString(configuration.id) ||
    !isNonEmptyString(configuration.provider) ||
    !configuration.senderPatterns.every(isNonEmptyString) ||
    !configuration.searchPatterns.every(isNonEmptyString) ||
    typeof configuration.enabled !== 'boolean' ||
    !isValidDate(configuration.createdAt) ||
    !isValidDate(configuration.updatedAt)
  ) {
    invalid('bank configuration');
  }
};

export const validateExtractionRule = (rule: ExtractionRule): void => {
  if (
    !isNonEmptyString(rule.id) ||
    !isNonEmptyString(rule.bankConfigurationId) ||
    !Number.isInteger(rule.version) ||
    rule.version < 1 ||
    typeof rule.enabled !== 'boolean' ||
    !isValidDate(rule.createdAt) ||
    !isValidDate(rule.updatedAt) ||
    Object.values(rule.fieldMappings).some(
      (mapping) => !isNonEmptyString(mapping),
    )
  ) {
    invalid('extraction rule');
  }
};

export const validateSyncMetadata = (metadata: SyncMetadata): void => {
  if (
    !isNonEmptyString(metadata.provider) ||
    !isNonEmptyString(metadata.accountId) ||
    (metadata.cursor !== undefined && !isNonEmptyString(metadata.cursor)) ||
    (metadata.lastSuccessfulSyncAt !== undefined &&
      !isValidDate(metadata.lastSuccessfulSyncAt)) ||
    (metadata.lastError !== undefined &&
      (!isNonEmptyString(metadata.lastError.code) ||
        !isNonEmptyString(metadata.lastError.message) ||
        !isValidDate(metadata.lastError.occurredAt)))
  ) {
    invalid('sync metadata');
  }
};
