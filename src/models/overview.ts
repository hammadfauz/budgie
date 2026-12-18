import type { NormalizedTransaction } from './transaction';

export interface OverviewMonth {
  month: string;
  spending: number;
  credit: number;
  netCashFlow: number;
}

export interface OverviewCurrency {
  currency: string;
  spending: number;
  credit: number;
  netCashFlow: number;
  months: OverviewMonth[];
}

const getCategory = (transaction: NormalizedTransaction): string => (
  transaction.classification?.category ?? 'Other'
);

const getMonth = (date: Date): string => (
  `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`
);

const getPreviousMonth = (month: string): string => {
  const [year, monthNumber] = month.split('-').map(Number);
  const date = new Date(Date.UTC(year, monthNumber - 2, 1));
  return getMonth(date);
};

const createMonths = (latestMonth: string): OverviewMonth[] => {
  const months: OverviewMonth[] = [];
  let month = latestMonth;

  for (let index = 0; index < 12; index += 1) {
    months.unshift({ month, spending: 0, credit: 0, netCashFlow: 0 });
    month = getPreviousMonth(month);
  }

  return months;
};

export const calculateOverview = (transactions: NormalizedTransaction[]): OverviewCurrency[] => {
  const latestDate = transactions.reduce<Date | undefined>(
    (latest, transaction) => (!latest || transaction.date > latest ? transaction.date : latest),
    undefined,
  );
  const latestMonth = getMonth(latestDate ?? new Date());
  const currencies = new Map<string, OverviewCurrency>();

  transactions.forEach((transaction) => {
    const overview = currencies.get(transaction.currency) ?? {
      currency: transaction.currency,
      spending: 0,
      credit: 0,
      netCashFlow: 0,
      months: createMonths(latestMonth),
    };
    const month = overview.months.find((entry) => entry.month === getMonth(transaction.date));
    const isTransfer = getCategory(transaction) === 'Transfer';

    if (!isTransfer && transaction.direction === 'debit') overview.spending += transaction.amount;
    if (!isTransfer && transaction.direction === 'credit') overview.credit += transaction.amount;
    if (!isTransfer) {
      overview.netCashFlow += transaction.direction === 'credit' ? transaction.amount : -transaction.amount;
    }
    if (month && !isTransfer) {
      if (transaction.direction === 'debit') month.spending += transaction.amount;
      if (transaction.direction === 'credit') month.credit += transaction.amount;
      month.netCashFlow += transaction.direction === 'credit' ? transaction.amount : -transaction.amount;
    }

    currencies.set(transaction.currency, overview);
  });

  return [...currencies.values()].sort((left, right) => left.currency.localeCompare(right.currency));
};
