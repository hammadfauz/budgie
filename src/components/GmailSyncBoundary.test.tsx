import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GmailSyncBoundary } from './GmailSyncBoundary';

const setNavigatorOnline = (isOnline: boolean): void => {
  Object.defineProperty(window.navigator, 'onLine', {
    configurable: true,
    value: isOnline,
  });
};

describe('GmailSyncBoundary', () => {
  afterEach(() => {
    setNavigatorOnline(true);
  });

  it('explains that sync needs an online connection', () => {
    setNavigatorOnline(false);
    const sync = vi.fn<[], Promise<void>>();

    render(<GmailSyncBoundary onSync={sync} />);

    expect(screen.getByRole('status')).toHaveTextContent('Online connection required to sync Gmail.');
    expect(screen.queryByRole('button', { name: 'Sync Gmail' })).not.toBeInTheDocument();
    expect(sync).not.toHaveBeenCalled();
  });

  it('runs the sync callback while online', async () => {
    const sync = vi.fn<[], Promise<void>>().mockResolvedValue();

    render(<GmailSyncBoundary onSync={sync} />);

    fireEvent.click(screen.getByRole('button', { name: 'Sync Gmail' }));

    await waitFor(() => expect(sync).toHaveBeenCalledOnce());
    expect(screen.getByRole('status')).toHaveTextContent('Gmail sync only runs while online.');
  });

  it('reports a failed online sync', async () => {
    const sync = vi.fn<[], Promise<void>>().mockRejectedValue(new Error('network failure'));

    render(<GmailSyncBoundary onSync={sync} />);
    fireEvent.click(screen.getByRole('button', { name: 'Sync Gmail' }));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Gmail sync failed. Try again.'));
  });

  it('disables sync until an online callback is supplied', () => {
    render(<GmailSyncBoundary />);

    expect(screen.getByRole('button', { name: 'Sync Gmail' })).toBeDisabled();
    act(() => window.dispatchEvent(new Event('offline')));
    expect(screen.getByRole('status')).toHaveTextContent('Online connection required to sync Gmail.');
  });
});
