import type { Transaction } from '../types/transaction';

export const transactionsMock: Transaction[] = [
  // JAN
  {
    id: 't1',
    accountId: 'acc1',
    type: 'INCOME',
    category: 'Salary',
    amount: 100000,
    transactionDate: '2026-01-01',
  },
  {
    id: 't2',
    accountId: 'acc1',
    type: 'EXPENSE',
    category: 'Rent',
    amount: 25000,
    transactionDate: '2026-01-05',
  },
  {
    id: 't3',
    accountId: 'acc1',
    type: 'EXPENSE',
    category: 'Groceries',
    amount: 5000,
    transactionDate: '2026-01-12',
  },

  // FEB
  {
    id: 't4',
    accountId: 'acc1',
    type: 'INCOME',
    category: 'Salary',
    amount: 100000,
    transactionDate: '2026-02-01',
  },
  {
    id: 't5',
    accountId: 'acc1',
    type: 'EXPENSE',
    category: 'Rent',
    amount: 25000,
    transactionDate: '2026-02-05',
  },
  {
    id: 't6',
    accountId: 'acc1',
    type: 'EXPENSE',
    category: 'Groceries',
    amount: 6000,
    transactionDate: '2026-02-14',
  },

  // MAR
  {
    id: 't7',
    accountId: 'acc1',
    type: 'INCOME',
    category: 'Salary',
    amount: 100000,
    transactionDate: '2026-03-01',
  },
];