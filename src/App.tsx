import { DemoView } from './components/DemoView';
import { demoTransactions } from './models/demoData';

const isDemoPath = (pathname: string): boolean =>
  pathname.replace(/\/+$/, '').endsWith('/demo');

export const App = () => (
  isDemoPath(window.location.pathname) ? (
    <DemoView transactions={demoTransactions} />
  ) : (
    <main>
      <h1>Budgie</h1>
      <p>Personal budgeting for fun and profit</p>
    </main>
  )
);
