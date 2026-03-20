import type { Loan } from '../types/loan';

export const loansMock: Loan[] = [
  {
    id: 'loan1',
    name: 'Home Loan',
    principalAmount: 3000000,
    interestRate: 8.5,
    tenureMonths: 240,
    emiAmount: 26000,
    startDate: '2024-01-01',
    remainingBalance: 2850000,
    status: "ACTIVE"
  },
  {
    id: 'loan2',
    name: 'Personal Loan',
    principalAmount: 500000,
    interestRate: 12,
    tenureMonths: 60,
    emiAmount: 11122,
    startDate: '2025-01-01',
    remainingBalance: 460000,
    status: "ACTIVE"
  },
  {
    id: 'loan3',
    name: 'Car Loan',
    principalAmount: 800000,
    interestRate: 9,
    tenureMonths: 84,
    emiAmount: 12800,
    startDate: '2025-06-01',
    remainingBalance: 780000,
    status: "ACTIVE"
  },
  {
    id: 'loan4',
    name: 'Education Loan',
    principalAmount: 300000,
    interestRate: 10,
    tenureMonths: 48,
    emiAmount: 7600,
    startDate: '2025-09-01',
    remainingBalance: 0,
    status: "CLOSED"
  },
];