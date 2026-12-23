export type PersistenceErrorKind =
  | 'validation'
  | 'indexeddb'
  | 'quota'
  | 'migration';

export class PersistenceError extends Error {
  readonly kind: PersistenceErrorKind;
  readonly cause: unknown;

  constructor(kind: PersistenceErrorKind, message: string, cause?: unknown) {
    super(message);
    this.name = 'PersistenceError';
    this.kind = kind;
    this.cause = cause;
  }
}

export const isPersistenceError = (error: unknown): error is PersistenceError => {
  return error instanceof PersistenceError;
};

const getErrorName = (error: unknown): string => {
  return error instanceof Error ? error.name : '';
};

const getErrorMessage = (error: unknown): string => {
  return error instanceof Error ? error.message : String(error);
};

export const toPersistenceError = (
  error: unknown,
  operation: string,
): PersistenceError => {
  if (isPersistenceError(error)) return error;

  const name = getErrorName(error);
  const detail = getErrorMessage(error);
  const kind: PersistenceErrorKind =
    detail.startsWith('Invalid ')
      ? 'validation'
      : name === 'QuotaExceededError'
      ? 'quota'
      : name === 'UpgradeError' || name === 'VersionError'
        ? 'migration'
        : 'indexeddb';

  return new PersistenceError(
    kind,
    `Persistence ${operation} failed: ${detail}`,
    error,
  );
};

export const runPersistenceOperation = async <T>(
  operation: string,
  callback: () => Promise<T>,
): Promise<T> => {
  try {
    return await callback();
  } catch (error) {
    throw toPersistenceError(error, operation);
  }
};
