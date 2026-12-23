import { db } from './db';
import type { SyncMetadata } from './transaction';
import { validateSyncMetadata } from './persistenceValidation';
import { runPersistenceOperation } from './persistenceError';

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
