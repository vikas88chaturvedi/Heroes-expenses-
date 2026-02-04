export enum Category {
  FOOD = 'Food & Dining',
  TRANSPORT = 'Transportation',
  UTILITIES = 'Utilities',
  ENTERTAINMENT = 'Entertainment',
  SHOPPING = 'Shopping',
  HEALTH = 'Health',
  HOUSING = 'Housing',
  OTHER = 'Other'
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string; // ISO String
  category: string;
}

export interface ExpenseSummary {
  category: string;
  total: number;
  color: string;
}

export interface AIAnalysisResult {
  summary: string;
  tips: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
}

export type BudgetMap = Record<string, number>;
