import { useCallback, useEffect, useState } from 'react';
import type { NormalizedTransaction, TransactionCategory } from '../models/transaction';
import { getCategoryOverride, saveCategoryOverride } from '../models/transactionStore';

type CategoryOverrides = Record<string, TransactionCategory>;

export const useCategoryOverrides = (
  transactions: NormalizedTransaction[],
) => {
  const [overrides, setOverrides] = useState<CategoryOverrides>({});

  useEffect(() => {
    let isCurrent = true;

    const loadOverrides = async () => {
      const storedOverrides = await Promise.all(
        transactions
          .filter((transaction): transaction is NormalizedTransaction & { id: string } => Boolean(transaction.id))
          .map(async (transaction) => getCategoryOverride(transaction.id)),
      );
      const loadedOverrides = storedOverrides.reduce<CategoryOverrides>((result, override) => {
        if (override) result[override.transactionId] = override.category;
        return result;
      }, {});

      if (isCurrent && Object.keys(loadedOverrides).length > 0) {
        setOverrides((current) => ({ ...loadedOverrides, ...current }));
      }
    };

    void loadOverrides();
    return () => {
      isCurrent = false;
    };
  }, [transactions]);

  const updateCategory = useCallback(async (transactionId: string, category: TransactionCategory) => {
    setOverrides((current) => ({ ...current, [transactionId]: category }));
    await saveCategoryOverride({ transactionId, category, updatedAt: new Date() });
  }, []);

  return { overrides, updateCategory };
};
