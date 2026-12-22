import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { db } from '../models/db';
import { demoTransactions } from '../models/demoData';
import { DemoView } from './DemoView';

describe('DemoView', () => {
  afterEach(async () => {
    if (!db.isOpen()) await db.open();
    await db.categoryOverrides.clear();
  });

  it('shows demo data then disables it locally', async () => {
    render(<DemoView transactions={demoTransactions} />);

    await waitFor(() => expect(db.transactions.toArray()).resolves.toEqual([]));
    expect(screen.getByRole('table', { name: 'Demo transactions' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
    expect(screen.getByRole('table', { name: 'USD monthly overview' })).toBeInTheDocument();
    expect(screen.getByText('Grocery market')).toBeInTheDocument();
    expect(screen.getByText('Fresh Market')).toBeInTheDocument();
    expect(screen.getByText('-84.2')).toBeInTheDocument();
    expect(screen.getAllByText('debit')).toHaveLength(7);
    expect(screen.getAllByText('credit')).toHaveLength(5);
    await waitFor(() => expect(screen.getByRole('combobox', { name: 'Category for Grocery market' })).toHaveValue('Groceries'));

    fireEvent.click(screen.getByRole('button', { name: 'Disable demo' }));

    expect(screen.queryByRole('table', { name: 'Demo transactions' })).not.toBeInTheDocument();
    expect(screen.getByText('Demo data is disabled.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enable demo' })).toBeInTheDocument();
  });

  it('keeps the Gmail sync boundary visible with cached demo data', () => {
    render(<DemoView transactions={demoTransactions} />);

    expect(screen.getByRole('heading', { name: 'Gmail synchronization' })).toBeInTheDocument();
    expect(screen.getByText('Gmail sync only runs while online.')).toBeInTheDocument();
    expect(screen.getByRole('table', { name: 'Demo transactions' })).toBeInTheDocument();
  });

  it('persists a category change when the view reloads', async () => {
    const view = render(<DemoView transactions={demoTransactions} />);
    const category = screen.getByRole('combobox', { name: 'Category for Grocery market' });

    fireEvent.change(category, { target: { value: 'Shopping' } });
    await waitFor(() => expect(category).toHaveValue('Shopping'));

    view.rerender(<DemoView transactions={demoTransactions} />);

    await waitFor(() => expect(screen.getByRole('combobox', { name: 'Category for Grocery market' })).toHaveValue('Shopping'));
  });

  it('uses fallback values for incomplete transactions', () => {
    render(<DemoView transactions={[{
      sourceMessageId: 'incomplete',
      date: new Date('2026-01-01'),
      amount: 12,
      currency: 'USD',
      direction: 'debit',
      description: 'Unclassified purchase',
    }]} />);

    expect(screen.getAllByText('Unclassified purchase')).toHaveLength(2);
    expect(screen.getByText('-12')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Category for Unclassified purchase' })).toHaveValue('Other');
  });
});
