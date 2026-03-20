import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import { getFinancialYearRange } from '../../utils/financialYear';

const selectTransactions = (state: RootState) =>
  state.transactions.list;


export const selectFYIncome = createSelector(
  [selectTransactions],
  (transactions) => {
    const { start, end } = getFinancialYearRange(new Date());
    console.log({transactions});
    
    return transactions
      .filter(
        (t) =>
          t.type === 'INCOME' &&
          new Date(t.transactionDate) >= start &&
          new Date(t.transactionDate) <= end
      )
      .reduce((sum, t) => sum + t.amount, 0);
  },
);

export const selectFYExpense = createSelector(
  [selectTransactions],
  (transactions) => {
    const { start, end } = getFinancialYearRange(new Date());

    return transactions
      .filter(
        (t) =>
          t.type === 'EXPENSE' &&
          new Date(t.transactionDate) >= start &&
          new Date(t.transactionDate) <= end
      )
      .reduce((sum, t) => sum + t.amount, 0);
  },
);

export const selectFYNet = createSelector(
  [selectFYIncome, selectFYExpense],
  (income, expense) => income - expense,
);


export const selectRecentTransactions = createSelector(
  [selectTransactions],
  (transactions) => {
    return [...transactions]
      .sort(
        (a, b) =>
          new Date(b.transactionDate).getTime() -
          new Date(a.transactionDate).getTime(),
      )
      .slice(0, 5);
  },
);

const selectRecurring = (state: RootState) =>
  state.recurring.list;


export const selectUpcomingDues = createSelector(
  [selectRecurring],
  (recurring) => {
    const today = new Date();
    const next30Days = new Date();
    next30Days.setDate(today.getDate() + 30);

    return recurring
      .filter((r) => r.status === 'ACTIVE')
      .filter((r) => {
        const dueDate = new Date(r.nextDueDate);
        return dueDate >= today && dueDate <= next30Days;
      })
      .sort(
        (a, b) =>
          new Date(a.nextDueDate).getTime() -
          new Date(b.nextDueDate).getTime(),
      );
  },
);

export const selectOverdueDues = createSelector(
  [selectRecurring],
  (recurring) => {
    const today = new Date();

    return recurring
      .filter((r) => r.status === 'ACTIVE')
      .filter((r) => new Date(r.nextDueDate) < today)
      .sort(
        (a, b) =>
          new Date(a.nextDueDate).getTime() -
          new Date(b.nextDueDate).getTime(),
      );
  },
);

const selectAccounts = (state: RootState) => state.accounts.list;
// const selectTransactions = (state: RootState) => state.transactions.list;

export const selectAccountsWithBalance = createSelector(
  [selectAccounts, selectTransactions],
  (accounts, transactions) => {
    return accounts.map((account) => {
      const balanceFromTx = transactions
        .filter((t) => t.accountId === account.id)
        .reduce((sum, t) => {
          if (t.type === 'INCOME') return sum + t.amount;
          if (t.type === 'EXPENSE') return sum - t.amount;
          return sum;
        }, 0);

      return {
        ...account,
        currentBalance: account.initialBalance + balanceFromTx,
      };
    });
  },
);