import { useState } from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface IProps {
  onSync?: () => Promise<void>;
}

export const GmailSyncBoundary = ({ onSync }: IProps) => {
  const isOnline = useOnlineStatus();
  const [isSyncing, setIsSyncing] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const sync = async () => {
    if (!isOnline || !onSync) return;

    setIsSyncing(true);
    setHasFailed(false);
    try {
      await onSync();
    } catch {
      setHasFailed(true);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <section aria-labelledby="gmail-sync-heading">
      <h2 id="gmail-sync-heading">Gmail synchronization</h2>
      {!isOnline ? (
        <p role="status">Online connection required to sync Gmail.</p>
      ) : (
        <>
          <p role="status">
            {hasFailed ? 'Gmail sync failed. Try again.' : 'Gmail sync only runs while online.'}
          </p>
          <button type="button" onClick={() => void sync()} disabled={!onSync || isSyncing}>
            {isSyncing ? 'Syncing Gmail...' : 'Sync Gmail'}
          </button>
        </>
      )}
    </section>
  );
};
