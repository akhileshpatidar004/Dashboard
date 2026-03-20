import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type Loan, type LoanEMIRecord } from '../../types/loan';

interface LoanState {
  list: Loan[];
}

// interface PayEMIPayload {
//   loanId: string;
//   amount: number;
// }

interface LoanState {
  list: Loan[];
  emiHistory: LoanEMIRecord[];
}

const initialState: LoanState = {
  list: [],
  emiHistory: [],
};

const loanSlice = createSlice({
  name: 'loans',
  initialState,
  reducers: {
    setLoans(state, action: PayloadAction<Loan[]>) {
      state.list = action.payload;
    },

    addLoan(state, action: PayloadAction<Loan>) {
      state.list.push(action.payload);
    },

    payEMI(
      state,
      action: PayloadAction<{
        loanId: string;
        monthIndex: number;
        transactionId: string;
        principalComponent: number;
      }>,
    ) {
      const { loanId, monthIndex, transactionId, principalComponent } =
        action.payload;

      const loan = state.list.find((l) => l.id === loanId);
      if (!loan) return;

      // Prevent duplicate EMI payment
      const alreadyPaid = state.emiHistory.find(
        (e) => e.loanId === loanId && e.monthIndex === monthIndex,
      );

      if (alreadyPaid) return;

      // Record EMI
      state.emiHistory.push({
        loanId,
        monthIndex,
        transactionId,
      });

      // Reduce remaining balance by principal component only
      loan.remainingBalance -= principalComponent;

      if (loan.remainingBalance <= 0) {
        loan.remainingBalance = 0;
        loan.status = 'CLOSED';
      }
    },

    closeLoan(state, action: PayloadAction<string>) {
      const loan = state.list.find((l) => l.id === action.payload);

      if (!loan) return;

      loan.remainingBalance = 0;
    },
  },
});

export const { setLoans, addLoan, payEMI, closeLoan } = loanSlice.actions;

export default loanSlice.reducer;
