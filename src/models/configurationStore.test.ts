import { afterEach, describe, expect, it } from 'vitest';
import { db } from './db';
import {
  deleteBankConfiguration,
  deleteExtractionRule,
  getBankConfiguration,
  getBankConfigurations,
  getExtractionRule,
  getExtractionRules,
  saveBankConfiguration,
  saveExtractionRule,
} from './configurationStore';
import type { BankConfiguration, ExtractionRule } from './transaction';

const date = new Date('2026-01-01T12:00:00Z');
const configuration: BankConfiguration = {
  id: 'bank-1',
  provider: 'gmail',
  senderPatterns: ['bank.example'],
  searchPatterns: ['from:bank.example'],
  enabled: true,
  createdAt: date,
  updatedAt: date,
};
const rule: ExtractionRule = {
  id: 'rule-1',
  bankConfigurationId: 'bank-1',
  version: 1,
  fieldMappings: { amount: 'amount' },
  enabled: true,
  createdAt: date,
  updatedAt: date,
};

describe('configuration store', () => {
  afterEach(async () => {
    await db.transaction('rw', db.tables, async () => {
      await Promise.all(db.tables.map((table) => table.clear()));
    });
  });

  it('saves, lists, gets, updates, and deletes bank configurations', async () => {
    await saveBankConfiguration(configuration);

    await expect(getBankConfiguration('bank-1')).resolves.toEqual(configuration);
    await expect(getBankConfigurations()).resolves.toEqual([configuration]);

    const updated = { ...configuration, enabled: false };
    await saveBankConfiguration(updated);
    await expect(getBankConfiguration('bank-1')).resolves.toEqual(updated);

    await deleteBankConfiguration('bank-1');
    await expect(getBankConfiguration('bank-1')).resolves.toBeUndefined();
  });

  it('saves, lists, gets, updates, and deletes extraction rules', async () => {
    await saveExtractionRule(rule);

    await expect(getExtractionRule('rule-1')).resolves.toEqual(rule);
    await expect(getExtractionRules()).resolves.toEqual([rule]);

    const updated = { ...rule, version: 2 };
    await saveExtractionRule(updated);
    await expect(getExtractionRule('rule-1')).resolves.toEqual(updated);

    await deleteExtractionRule('rule-1');
    await expect(getExtractionRule('rule-1')).resolves.toBeUndefined();
  });

  it('rejects invalid configurations before writing', async () => {
    await expect(
      saveBankConfiguration({ ...configuration, id: '' }),
    ).rejects.toThrow('Invalid bank configuration');
    await expect(
      saveExtractionRule({ ...rule, version: 0 }),
    ).rejects.toThrow('Invalid extraction rule');
    await expect(getBankConfigurations()).resolves.toEqual([]);
    await expect(getExtractionRules()).resolves.toEqual([]);
  });
});
