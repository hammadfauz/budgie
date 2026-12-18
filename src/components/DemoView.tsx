import { useState } from 'react';
import type { NormalizedTransaction } from '../models/transaction';

interface IProps {
  transactions: NormalizedTransaction[];
}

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
            <tr><th>Date</th><th>Description</th><th>Amount</th><th>Currency</th><th>Direction</th></tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.date.toISOString().slice(0, 10)}</td>
                <td>{transaction.description}</td>
                <td>{transaction.amount}</td>
                <td>{transaction.currency}</td>
                <td>{transaction.direction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p>Demo data is disabled.</p>}
    </main>
  );
};
