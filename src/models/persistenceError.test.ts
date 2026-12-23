import { describe, expect, it } from 'vitest';
import {
  PersistenceError,
  toPersistenceError,
} from './persistenceError';

describe('persistence errors', () => {
  it('classifies quota failures', () => {
    const error = toPersistenceError(
      Object.assign(new Error('storage full'), { name: 'QuotaExceededError' }),
      'write',
    );

    expect(error).toBeInstanceOf(PersistenceError);
    expect(error.kind).toBe('quota');
    expect(error.message).toContain('storage full');
  });

  it('classifies migration failures', () => {
    const error = toPersistenceError(
      Object.assign(new Error('upgrade failed'), { name: 'UpgradeError' }),
      'open',
    );

    expect(error.kind).toBe('migration');
  });

  it('classifies other storage failures as IndexedDB failures', () => {
    const error = toPersistenceError(new Error('blocked'), 'read');

    expect(error.kind).toBe('indexeddb');
    expect(error.cause).toBeInstanceOf(Error);
  });
});
