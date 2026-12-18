import type { OverviewCurrency } from '../models/overview';

interface IProps {
  overview: OverviewCurrency[];
}

const formatAmount = (currency: string, amount: number): string => `${currency} ${amount}`;

export const OverviewView = ({ overview }: IProps) => (
  <section aria-labelledby="overview-heading">
    <h2 id="overview-heading">Overview</h2>
    {overview.map((currency) => (
      <section key={currency.currency} aria-labelledby={`overview-${currency.currency}`}>
        <h3 id={`overview-${currency.currency}`}>{currency.currency}</h3>
        <dl>
          <div><dt>Spending</dt><dd>{formatAmount(currency.currency, currency.spending)}</dd></div>
          <div><dt>Credit</dt><dd>{formatAmount(currency.currency, currency.credit)}</dd></div>
          <div><dt>Net cash flow</dt><dd>{formatAmount(currency.currency, currency.netCashFlow)}</dd></div>
        </dl>
        <table>
          <caption>{currency.currency} monthly overview</caption>
          <thead>
            <tr><th>Month</th><th>Spending</th><th>Credit</th><th>Net cash flow</th></tr>
          </thead>
          <tbody>
            {currency.months.map((month) => (
              <tr key={month.month}>
                <td>{month.month}</td>
                <td>{formatAmount(currency.currency, month.spending)}</td>
                <td>{formatAmount(currency.currency, month.credit)}</td>
                <td>{formatAmount(currency.currency, month.netCashFlow)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    ))}
  </section>
);
