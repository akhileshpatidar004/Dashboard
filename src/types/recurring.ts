export type RecurringType = 'EMI' | 'SIP';

export interface Recurring {
  id: string;
  name: string;
  type: 'EMI' | 'SIP';
  amount: number;
  nextDueDate: string;
  status: 'ACTIVE' | 'CLOSED';
  loanId?: string;
}