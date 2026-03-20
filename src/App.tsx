import { useEffect } from 'react';
import './App.css'
import { useAppDispatch } from './app/hooks';
import { setAccounts } from './modules/accounts/accountSlice';
import { accountsMock } from './mocks/accounts.mock';
import { transactionsMock } from './mocks/transactions.mock';
import { setTransactions } from './modules/transactions/transactionSlice';
import { loansMock } from './mocks/loans.mock';
import { setLoans } from './modules/loans/loanSlice';
import { setRecurring } from './modules/recurring/recurringSlice';
import { recurringMock } from './mocks/recurring.mock';
function App() {
  const dispatch = useAppDispatch();
  
    useEffect(() => {
      dispatch(setAccounts(accountsMock));
      dispatch(setTransactions(transactionsMock));
      dispatch(setLoans(loansMock));
      dispatch(setRecurring(recurringMock));
    }, [dispatch]);

  return (
    <div className="text-3xl font-bold text-blue-600">
  In & Out
</div>
  )
}

export default App
