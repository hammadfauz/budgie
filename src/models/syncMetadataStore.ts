import { db } from './db';
import type { SyncMetadata } from './transaction';
import { validateSyncMetadata } from './persistenceValidation';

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
