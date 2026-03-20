export interface Loan {
  id: string;
  name: string;
  principalAmount: number;
  interestRate: number;
  tenureMonths: number;
  remainingTenure: number;
  emiAmount: number;
  startDate: string;
  remainingBalance: number;
  status: 'ACTIVE' | 'CLOSED';
}

export interface LoanEMIRecord {
  loanId: string;
  monthIndex: number; // 1 to tenureMonths
  transactionId: string;
}

interface LoanState {
  list: Loan[];
  emiHistory: LoanEMIRecord[];
}

const initialState: LoanState = {
  list: [],
  emiHistory: [],
};
