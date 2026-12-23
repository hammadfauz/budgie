import { afterEach, describe, expect, it } from 'vitest';
import { db } from './db';
import {
  getSyncMetadata,
  saveSyncMetadata,
  updateSyncMetadata,
} from './syncMetadataStore';
import type { SyncMetadata } from './transaction';

const metadata: SyncMetadata = {
  provider: 'gmail',
  accountId: 'account-1',
  cursor: 'cursor-1',
  lastSuccessfulSyncAt: new Date('2026-01-01T12:00:00Z'),
};

describe('sync metadata store', () => {
  afterEach(async () => {
    await db.transaction('rw', db.tables, async () => {
      await Promise.all(db.tables.map((table) => table.clear()));
    });
  });

  it('saves and retrieves metadata by provider and account', async () => {
    await saveSyncMetadata(metadata);

    await expect(getSyncMetadata('gmail', 'account-1')).resolves.toEqual(
      metadata,
    );
    await expect(getSyncMetadata('gmail', 'missing')).resolves.toBeUndefined();
  });

  it('updates the existing provider and account cursor and status', async () => {
    await saveSyncMetadata(metadata);
    const updated: SyncMetadata = {
      ...metadata,
      cursor: 'cursor-2',
      lastError: {
        code: 'TEMPORARY_FAILURE',
        message: 'Retry later',
        occurredAt: new Date('2026-01-02T12:00:00Z'),
      },
    };

    await updateSyncMetadata(updated);

    await expect(getSyncMetadata('gmail', 'account-1')).resolves.toEqual(
      updated,
    );
  });

  it('rejects invalid metadata before writing', async () => {
    await expect(
      saveSyncMetadata({ ...metadata, provider: '' }),
    ).rejects.toThrow('Invalid sync metadata');

    await expect(getSyncMetadata('gmail', 'account-1')).resolves.toBeUndefined();
  });
});
