import type { Account } from "../types/account";

export const accountsMock: Account[] = [
  {
    id: 'acc1',
    name: 'HDFC Bank',
    type: 'BANK',
    initialBalance: 50000,
  },
  {
    id: 'acc2',
    name: 'ICICI Credit Card',
    type: 'CARD',
    initialBalance: 0,
    billingCycleStart: 5,
  },
  {
    id: 'acc3',
    name: 'Cash Wallet',
    type: 'CASH',
    initialBalance: 2000,
  },
];