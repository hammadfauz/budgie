import { useState } from 'react';
import type { NormalizedTransaction, TransactionCategory } from '../models/transaction';

interface IProps {
  transactions: NormalizedTransaction[];
}

const getCategory = (transaction: NormalizedTransaction): TransactionCategory => (
  transaction.classification?.category ?? 'Other'
);

const formatAmount = (transaction: NormalizedTransaction): string => (
  `${transaction.direction === 'debit' ? '-' : '+'}${transaction.amount}`
);

export const DemoView = ({ transactions }: IProps) => {
  const [isEnabled, setIsEnabled] = useState(true);

  return (
    <main>
      <h1>Budgie demo</h1>
      <button type="button" onClick={() => setIsEnabled((enabled) => !enabled)}>
        {isEnabled ? 'Disable demo' : 'Enable demo'}
      </button>
      {isEnabled ? (
        <table>
          <caption>Demo transactions</caption>
          <thead>
            <tr><th>Date</th><th>Merchant</th><th>Description</th><th>Amount</th><th>Currency</th><th>Direction</th><th>Category</th></tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.date.toISOString().slice(0, 10)}</td>
                <td>{transaction.merchant ?? transaction.description}</td>
                <td>{transaction.description}</td>
                <td>{formatAmount(transaction)}</td>
                <td>{transaction.currency}</td>
                <td>{transaction.direction}</td>
                <td>{getCategory(transaction)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p>Demo data is disabled.</p>}
    </main>
  );
};
