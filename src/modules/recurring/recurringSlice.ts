import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {type Recurring } from '../../types/recurring';

interface RecurringState {
  list: Recurring[];
}

const initialState: RecurringState = {
  list: [],
};

const recurringSlice = createSlice({
  name: 'recurring',
  initialState,
  reducers: {
    setRecurring(state, action: PayloadAction<Recurring[]>) {
      state.list = action.payload;
    },

    markRecurringPaid(state, action: PayloadAction<string>) {
      const id = action.payload;

      const item = state.list.find((r) => r.id === id);
      if (!item) return;

      const nextDate = new Date(item.nextDueDate);
      nextDate.setMonth(nextDate.getMonth() + 1);

      item.nextDueDate = nextDate.toISOString().slice(0, 10);
    },
  },
});

export const { setRecurring, markRecurringPaid } =
  recurringSlice.actions;

export default recurringSlice.reducer;