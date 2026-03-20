import { createSelector } from '@reduxjs/toolkit';
import { type RootState } from '../../app/store';

const selectTransactions = (state: RootState) =>
  state.transactions.list;

export const selectTotalIncome = createSelector(
  [selectTransactions],
  (transactions) =>
    transactions
      .filter((t) => t.type === 'INCOME')
      .reduce((sum, t) => sum + t.amount, 0),
);

export const selectTotalExpense = createSelector(
  [selectTransactions],
  (transactions) =>
    transactions
      .filter((t) => t.type === 'EXPENSE')
      .reduce((sum, t) => sum + t.amount, 0),
);

export const selectNetSavings = createSelector(
  [selectTotalIncome, selectTotalExpense],
  (income, expense) => income - expense,
);

export const selectExpenseByCategory = createSelector(
  [selectTransactions],
  (transactions) => {
    const categoryMap: Record<string, number> = {};

    transactions
      .filter((t) => t.type === 'EXPENSE')
      .forEach((t) => {
        categoryMap[t.category] =
          (categoryMap[t.category] || 0) + t.amount;
      });

    return Object.entries(categoryMap).map(([category, total]) => ({
      category,
      total,
    }));
  },
);

export const selectMonthlyExpenseTrend = createSelector(
  [selectTransactions],
  (transactions) => {
    const monthMap: Record<string, number> = {};

    transactions
      .filter((t) => t.type === 'EXPENSE')
      .forEach((t) => {
        const month = new Date(t.transactionDate)
          .toISOString()
          .slice(0, 7); // YYYY-MM

        monthMap[month] =
          (monthMap[month] || 0) + t.amount;
      });

    return Object.entries(monthMap).map(([month, total]) => ({
      month,
      total,
    }));
  },
);

