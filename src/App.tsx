import * as React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';
import { getUrl } from './utils/getUrl';
import { Layout } from './screens/layout';
import { Transactions } from './screens/transactions';
import { AccountTransactions } from './screens/accountTransactions';
import { AddTransaction } from './screens/addTransaction';
import { EditTransaction } from './screens/editTransaction';
import { Accounts } from './screens/accounts';
import { AddAccount } from './screens/addAccount';
import { EditAccount } from './screens/editAccount';

export const App = () => {
  return (<BrowserRouter basename={getUrl('')} future={{
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  }}>
    <Routes>
      <Route path='/' element={<Layout />} >
        <Route path='transactions' element={<Transactions />} />
        <Route path='transaction/add' element={<AddTransaction />} />
        <Route path='transaction/:id' element={<EditTransaction />} />
        <Route path='transactions/:accountid' element={<AccountTransactions />} />
        <Route path='accounts' element={<Accounts />} />
        <Route path='account/add' element={<AddAccount />} />
        <Route path='account/:id' element={<EditAccount />} />
        <Route index element={<Transactions />} />
      </Route>
    </Routes>
  </BrowserRouter>)
};
