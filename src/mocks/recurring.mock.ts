import  type { Recurring } from '../types/recurring';

export const recurringMock: Recurring[] = [
  {
    id: 'rec1',
    name: 'Home Loan EMI',
    type: 'EMI',
    amount: 26000,
    nextDueDate: '2026-03-10',
    status: 'ACTIVE',
    loanId: 'loan1',
  },
  {
    id: 'rec2',
    name: 'SIP - Mutual Fund',
    type: 'SIP',
    amount: 10000,
    nextDueDate: '2026-03-15',
    status: 'ACTIVE',
    loanId: 'loan2',
  },
];