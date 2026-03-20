import { configureStore } from '@reduxjs/toolkit';

import authReducer from '../modules/auth/authSlice';
import accountReducer from '../modules/accounts/accountSlice';
import transactionReducer from '../modules/transactions/transactionSlice';
import loanReducer from '../modules/loans/loanSlice';
import recurringReducer from '../modules/recurring/recurringSlice'; 

export const store = configureStore({
  reducer: {
    auth: authReducer,
    accounts: accountReducer,
    transactions: transactionReducer,
    loans: loanReducer,
    recurring: recurringReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;