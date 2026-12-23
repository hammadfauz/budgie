import { db } from './db';
import type { BankConfiguration, ExtractionRule } from './transaction';
import {
  validateBankConfiguration,
  validateExtractionRule,
} from './persistenceValidation';

export const saveBankConfiguration = async (
  configuration: BankConfiguration,
): Promise<void> => {
  validateBankConfiguration(configuration);
  await db.bankConfigurations.put(configuration);
};

export const getBankConfiguration = (
  id: string,
): Promise<BankConfiguration | undefined> => {
  return db.bankConfigurations.get(id);
};

export const getBankConfigurations = (): Promise<BankConfiguration[]> => {
  return db.bankConfigurations.toArray();
};

export const deleteBankConfiguration = async (id: string): Promise<void> => {
  await db.bankConfigurations.delete(id);
};

export const saveExtractionRule = async (rule: ExtractionRule): Promise<void> => {
  validateExtractionRule(rule);
  await db.extractionRules.put(rule);
};

export const getExtractionRule = (
  id: string,
): Promise<ExtractionRule | undefined> => {
  return db.extractionRules.get(id);
};

export const getExtractionRules = (): Promise<ExtractionRule[]> => {
  return db.extractionRules.toArray();
};

export const deleteExtractionRule = async (id: string): Promise<void> => {
  await db.extractionRules.delete(id);
};
