import { createSlice } from '@reduxjs/toolkit';
import type { Account } from '../../types/account';

// interface Account {
//   id: string;
//   name: string;
//   type: 'BANK' | 'CARD' | 'CASH';
//   currentBalance: number;
// }

interface AccountState {
  list: Account[];
}

const initialState: AccountState = {
  list: [],
};

const accountSlice = createSlice({
  name: 'accounts',
  initialState,
  reducers: {
    setAccounts(state, action) {
      state.list = action.payload;
    },
    addTransaction(state, action) {
      state.list.push(action.payload);
    },
  },
});

export const { setAccounts, addTransaction } =
  accountSlice.actions;
export default accountSlice.reducer;
