import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { demoTransactions } from '../models/demoData';
import { DemoView } from './DemoView';

describe('DemoView', () => {
  it('shows demo data then disables it locally', () => {
    render(<DemoView transactions={demoTransactions} />);

    expect(screen.getByRole('table', { name: 'Demo transactions' })).toBeInTheDocument();
    expect(screen.getByText('Grocery market')).toBeInTheDocument();
    expect(screen.getByText('Fresh Market')).toBeInTheDocument();
    expect(screen.getByText('-84.2')).toBeInTheDocument();
    expect(screen.getAllByText('debit')).toHaveLength(7);
    expect(screen.getAllByText('credit')).toHaveLength(5);
    expect(screen.getByText('Groceries')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Disable demo' }));

    expect(screen.queryByRole('table', { name: 'Demo transactions' })).not.toBeInTheDocument();
    expect(screen.getByText('Demo data is disabled.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enable demo' })).toBeInTheDocument();
  });
});
