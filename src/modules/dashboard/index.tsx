import {
  selectFYIncome,
  selectFYExpense,
  selectFYNet,
  selectRecentTransactions,
  selectUpcomingDues,
  selectOverdueDues,
} from './dashboardSelectors';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { SummaryCard } from './SummaryCard';
import { useEffect, useState } from 'react';
import { accountsMock } from '../../mocks/accounts.mock';
import { addTransaction, setAccounts } from '../accounts/accountSlice';
import { setTransactions } from '../transactions/transactionSlice';
import { transactionsMock } from '../../mocks/transactions.mock';
import { loansMock } from '../../mocks/loans.mock';
import { setLoans } from '../loans/loanSlice';
import { markRecurringPaid, setRecurring } from '../recurring/recurringSlice';
import { recurringMock } from '../../mocks/recurring.mock';
import type { Account } from '../../types/account';

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const [markPaid , setMarkPaid] = useState<Account | null>(null)

  useEffect(() => {
    dispatch(setAccounts(accountsMock));
    dispatch(setTransactions(transactionsMock));
    dispatch(setLoans(loansMock));
    dispatch(setRecurring(recurringMock));
  }, [dispatch]);

  const income = useAppSelector(selectFYIncome);
  const expense = useAppSelector(selectFYExpense);
  const net = useAppSelector(selectFYNet);
  const recent = useAppSelector(selectRecentTransactions);
  const upcoming = useAppSelector(selectUpcomingDues);
  const overdue = useAppSelector(selectOverdueDues);

  const handleMarkAsPaid = () =>{
    if(markPaid){

      dispatch(markRecurringPaid(markPaid.id));
      // markRecurringPaid(state, action: PayloadAction<string>) {
      
      dispatch(
        addTransaction({
          id: crypto.randomUUID(),
          accountId: 'acc1',
          type: 'EXPENSE',
          category: markPaid.name,
          amount: markPaid.amount,
          transactionDate: new Date().toISOString().slice(0, 10),
        }),
      );
    }
  }

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6">
        <SummaryCard title="Total Income (FY)" value={income} color="green" />
        <SummaryCard title="Total Expense (FY)" value={expense} color="red" />
        <SummaryCard title="Net Savings (FY)" value={net} color="blue" />
      </div>

      {/* Recent Transactions */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>

        <table className="w-full text-left text-sm">
          <thead className="border-b">
            <tr>
              <th className="py-2">Date</th>
              <th>Category</th>
              <th>Type</th>
              <th className="text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((t) => (
              <tr key={t.id} className="border-b last:border-none">
                <td className="py-2">{t.transactionDate}</td>
                <td>{t.category}</td>
                <td
                  className={
                    t.type === 'INCOME' ? 'text-green-600' : 'text-red-600'
                  }
                >
                  {t.type}
                </td>
                <td className="text-right font-medium">
                  ₹{t.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">
          Upcoming Dues (Next 30 Days)
        </h2>

        {upcoming.length === 0 && (
          <p className="text-sm text-gray-500">No upcoming dues.</p>
        )}

        <ul className="space-y-3">
          {upcoming.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center border-b pb-2 last:border-none"
            >
              <div>
                <p className="font-medium">{item.type}</p>
                <p className="text-xs text-gray-500">
                  Due on {item.nextDueDate}
                </p>
              </div>

              <span className="font-semibold text-red-600">
                ₹{item.amount.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {overdue.length > 0 && (
        <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg">
          <p className="font-semibold mb-2">Overdue Payments</p>
          <ul className="text-sm space-y-1">
            {overdue.map((item) => (
              <li key={item.id}>
                {item.type} — ₹{item.amount.toLocaleString()} (Due{' '}
                {item.nextDueDate})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
