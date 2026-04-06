export interface Account {
  id: string;
  pin: string;
  balance: number;
  transactions: Transaction[];
}

export interface Transaction {
  type: 'deposit' | 'withdraw' | 'transfer';
  amount: number;
  date: Date;
  description: string;
}