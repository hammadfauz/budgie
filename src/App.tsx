import { DemoView } from './components/DemoView';
import { demoTransactions } from './models/demoData';

export const App = () => (
  window.location.pathname.endsWith('/demo') ? (
    <DemoView transactions={demoTransactions} />
  ) : (
    <main>
      <h1>Budgie</h1>
      <p>Personal budgeting for fun and profit</p>
    </main>
  )
);
