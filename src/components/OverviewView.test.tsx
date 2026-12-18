import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { OverviewCurrency } from '../models/overview';
import { OverviewView } from './OverviewView';

const overview: OverviewCurrency = {
  currency: 'USD',
  spending: 25,
  credit: 100,
  netCashFlow: 75,
  months: [
    { month: '2025-01', spending: 0, credit: 0, netCashFlow: 0 },
    { month: '2025-12', spending: 25, credit: 100, netCashFlow: 75 },
  ],
};

describe('OverviewView', () => {
  it('shows totals and monthly values for each currency', () => {
    render(<OverviewView overview={[overview]} />);

    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'USD' })).toBeInTheDocument();
    expect(screen.getAllByText('Spending')[0].nextElementSibling).toHaveTextContent('USD 25');
    expect(screen.getAllByText('Credit')[0].nextElementSibling).toHaveTextContent('USD 100');
    expect(screen.getAllByText('Net cash flow')[0].nextElementSibling).toHaveTextContent('USD 75');
    expect(screen.getByRole('table', { name: 'USD monthly overview' })).toBeInTheDocument();
    expect(screen.getByText('2025-01')).toBeInTheDocument();
    expect(screen.getByText('2025-12')).toBeInTheDocument();
  });

  it('shows an empty overview without currency sections', () => {
    render(<OverviewView overview={[]} />);

    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'USD' })).not.toBeInTheDocument();
  });
});
