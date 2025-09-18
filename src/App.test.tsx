import { vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './App';

vi.mock('react-router-dom', () => ({
  BrowserRouter: ({ basename, children }: any) => (<div data-testid='browser-router'
    data-basename={basename}>
    {children}
  </div>),
  Routes: ({ children }: any) => (<div data-testid='routes'>{children}</div>),
  Route: ({ path, element, children }: any) => (<div data-testid='route' data-path={path}>
    <div data-testid='element'>{element}</div>
    <div data-testid='children'>{children}</div>
  </div>),
}));
vi.mock('./utils/getUrl', () => ({
  getUrl: vi.fn().mockReturnValue(''),
}));
vi.mock('./screens/layout', () => ({
  Layout: () => (<div data-testid='layout' />),
}));
vi.mock('./screens/transactions', () => ({
  Transactions: () => (<div data-testid='transactions' />),
}));
vi.mock('./screens/accountTransactions', () => ({
  AccountTransactions: () => (<div data-testid='account-transactions' />),
}));
vi.mock('./screens/addTransaction', () => ({
  AddTransaction: () => (<div data-testid='add-transaction' />),
}));
vi.mock('./screens/editTransaction', () => ({
  EditTransaction: () => (<div data-testid='edit-transaction' />),
}));
vi.mock('./screens/accounts', () => ({
  Accounts: () => (<div data-testid='accounts' />),
}));
vi.mock('./screens/addAccount', () => ({
  AddAccount: () => (<div data-testid='add-account' />),
}));
vi.mock('./screens/editAccount', () => ({
  EditAccount: () => (<div data-testid='edit-account' />),
}));

const routeWithPath = (path: string) => {
  return (route: HTMLElement) => route.getAttribute('data-path') === path;
};

describe('App', () => {
  it('renders correctly', () => {
    render(<App />);
    expect(screen.getByTestId('browser-router')).toBeInTheDocument();
    expect(screen.getByTestId('routes')).toBeInTheDocument();
    const routes = screen.getAllByTestId('route');
    expect(routes).toHaveLength(9);
    expect(routes.find(routeWithPath('/'))).toMatchInlineSnapshot(`
      <div
        data-path="/"
        data-testid="route"
      >
        <div
          data-testid="element"
        >
          <div
            data-testid="layout"
          />
        </div>
        <div
          data-testid="children"
        >
          <div
            data-path="transactions"
            data-testid="route"
          >
            <div
              data-testid="element"
            >
              <div
                data-testid="transactions"
              />
            </div>
            <div
              data-testid="children"
            />
          </div>
          <div
            data-path="transaction/add"
            data-testid="route"
          >
            <div
              data-testid="element"
            >
              <div
                data-testid="add-transaction"
              />
            </div>
            <div
              data-testid="children"
            />
          </div>
          <div
            data-path="transaction/:id"
            data-testid="route"
          >
            <div
              data-testid="element"
            >
              <div
                data-testid="edit-transaction"
              />
            </div>
            <div
              data-testid="children"
            />
          </div>
          <div
            data-path="transactions/:accountid"
            data-testid="route"
          >
            <div
              data-testid="element"
            >
              <div
                data-testid="account-transactions"
              />
            </div>
            <div
              data-testid="children"
            />
          </div>
          <div
            data-path="accounts"
            data-testid="route"
          >
            <div
              data-testid="element"
            >
              <div
                data-testid="accounts"
              />
            </div>
            <div
              data-testid="children"
            />
          </div>
          <div
            data-path="account/add"
            data-testid="route"
          >
            <div
              data-testid="element"
            >
              <div
                data-testid="add-account"
              />
            </div>
            <div
              data-testid="children"
            />
          </div>
          <div
            data-path="account/:id"
            data-testid="route"
          >
            <div
              data-testid="element"
            >
              <div
                data-testid="edit-account"
              />
            </div>
            <div
              data-testid="children"
            />
          </div>
          <div
            data-testid="route"
          >
            <div
              data-testid="element"
            >
              <div
                data-testid="transactions"
              />
            </div>
            <div
              data-testid="children"
            />
          </div>
        </div>
      </div>
    `);
  });
});
