export type AccountType = 'BANK' | 'CARD' | 'CASH';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  initialBalance: number;
  billingCycleStart?: number;
  amount?: number;
}