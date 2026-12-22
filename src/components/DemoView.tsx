import { useState } from 'react';
import type { NormalizedTransaction, TransactionCategory } from '../models/transaction';
import { useCategoryOverrides } from '../hooks/useCategoryOverrides';
import { calculateOverview } from '../models/overview';
import { OverviewView } from './OverviewView';
import { GmailSyncBoundary } from './GmailSyncBoundary';

interface IProps {
  transactions: NormalizedTransaction[];
}

const getCategory = (transaction: NormalizedTransaction): TransactionCategory => (
  transaction.classification?.category ?? 'Other'
);

const categories: TransactionCategory[] = [
  'Groceries', 'Dining', 'Transport', 'Shopping', 'Utilities', 'Healthcare',
  'Entertainment', 'Travel', 'Cash', 'Other', 'Income', 'Refund', 'Transfer', 'Other credit',
];

const formatAmount = (transaction: NormalizedTransaction): string => (
  `${transaction.direction === 'debit' ? '-' : '+'}${transaction.amount}`
);

export const DemoView = ({ transactions }: IProps) => {
  const [isEnabled, setIsEnabled] = useState(true);
  const { overrides, updateCategory } = useCategoryOverrides(transactions);
  const overview = calculateOverview(transactions);

  return (
    <main>
      <h1>Budgie demo</h1>
      <button type="button" onClick={() => setIsEnabled((enabled) => !enabled)}>
        {isEnabled ? 'Disable demo' : 'Enable demo'}
      </button>
      <GmailSyncBoundary />
      {isEnabled ? (
        <>
          <OverviewView overview={overview} />
          <table>
            <caption>Demo transactions</caption>
            <thead>
              <tr><th>Date</th><th>Merchant</th><th>Description</th><th>Amount</th><th>Currency</th><th>Direction</th><th>Category</th></tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id ?? transaction.sourceMessageId}>
                  <td>{transaction.date.toISOString().slice(0, 10)}</td>
                  <td>{transaction.merchant ?? transaction.description}</td>
                  <td>{transaction.description}</td>
                  <td>{formatAmount(transaction)}</td>
                  <td>{transaction.currency}</td>
                  <td>{transaction.direction}</td>
                  <td>
                    <select
                      aria-label={`Category for ${transaction.description}`}
                      value={transaction.id ? (overrides[transaction.id] ?? getCategory(transaction)) : getCategory(transaction)}
                      onChange={(event) => {
                        if (transaction.id) void updateCategory(transaction.id, event.target.value as TransactionCategory);
                      }}
                    >
                      {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : <p>Demo data is disabled.</p>}
    </main>
  );
};
