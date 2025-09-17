import { vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { act } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import * as Transaction from './models/transaction';
import * as Account from './models/account';
import { db } from './models/db';

vi.spyOn(Transaction, 'getAll').mockResolvedValue([]);
vi.spyOn(Transaction, 'getByAccount').mockResolvedValue([]);
vi.spyOn(Account, 'getAll').mockResolvedValue([]);
vi.spyOn(Account, 'get').mockResolvedValue({ id: 1, name: 'test' });
vi.spyOn(db.transactions, 'get').mockResolvedValue({
  id: 1,
  type: Transaction.ETransactionType.Expense,
  amount: 100,
  date: new Date(),
  sourceAccountId: 1,
  destinationAccountId: 0,
  settled: true,
});

describe('App', () => {
  it('renders the transactions page by default', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <AppRoutes />
        </MemoryRouter>
      );
    });
    expect(await screen.findByTestId('list')).toBeInTheDocument();
  });

  it('renders the add transaction page', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/transaction/add']}>
          <AppRoutes />
        </MemoryRouter>
      );
    });
    expect(await screen.findByText('Add new')).toBeInTheDocument();
  });

  it('renders the edit transaction page', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/transaction/1']}>
          <AppRoutes />
        </MemoryRouter>
      );
    });
    expect(await screen.findByText('Add new')).toBeInTheDocument();
  });

  it('renders the account transactions page', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/transactions/1']}>
          <AppRoutes />
        </MemoryRouter>
      );
    });
    expect(await screen.findByText('Transactions for test')).toBeInTheDocument();
  });

  it('renders the accounts page', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/accounts']}>
          <AppRoutes />
        </MemoryRouter>
      );
    });
    expect(await screen.findByText('➕ Create Account')).toBeInTheDocument();
  });

  it('renders the add account page', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/account/add']}>
          <AppRoutes />
        </MemoryRouter>
      );
    });
    expect(await screen.findByText('Create account')).toBeInTheDocument();
  });

  it('renders the edit account page', async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/account/1']}>
          <AppRoutes />
        </MemoryRouter>
      );
    });
    expect(await screen.findByText('Edit account')).toBeInTheDocument();
  });
});
