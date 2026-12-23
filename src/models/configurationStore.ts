import { db } from './db';
import type { BankConfiguration, ExtractionRule } from './transaction';
import {
  validateBankConfiguration,
  validateExtractionRule,
} from './persistenceValidation';
import { runPersistenceOperation } from './persistenceError';

export const saveBankConfiguration = async (
  configuration: BankConfiguration,
): Promise<void> => {
  await runPersistenceOperation('bank configuration save', async () => {
    validateBankConfiguration(configuration);
    await db.bankConfigurations.put(configuration);
  });
};

export const getBankConfiguration = (
  id: string,
): Promise<BankConfiguration | undefined> => {
  return runPersistenceOperation('bank configuration read', () =>
    db.bankConfigurations.get(id),
  );
};

export const getBankConfigurations = (): Promise<BankConfiguration[]> => {
  return runPersistenceOperation('bank configuration list', () =>
    db.bankConfigurations.toArray(),
  );
};

export const deleteBankConfiguration = async (id: string): Promise<void> => {
  await runPersistenceOperation('bank configuration delete', () =>
    db.bankConfigurations.delete(id),
  );
};

export const saveExtractionRule = async (rule: ExtractionRule): Promise<void> => {
  await runPersistenceOperation('extraction rule save', async () => {
    validateExtractionRule(rule);
    await db.extractionRules.put(rule);
  });
};

export const getExtractionRule = (
  id: string,
): Promise<ExtractionRule | undefined> => {
  return runPersistenceOperation('extraction rule read', () =>
    db.extractionRules.get(id),
  );
};

export const getExtractionRules = (): Promise<ExtractionRule[]> => {
  return runPersistenceOperation('extraction rule list', () =>
    db.extractionRules.toArray(),
  );
};

export const deleteExtractionRule = async (id: string): Promise<void> => {
  await runPersistenceOperation('extraction rule delete', () =>
    db.extractionRules.delete(id),
  );
};
