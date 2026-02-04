import { Category } from './types';

export const DEFAULT_CATEGORIES = Object.values(Category);

export const CATEGORY_COLORS: Record<string, string> = {
  [Category.FOOD]: '#ef4444', // Red-500
  [Category.TRANSPORT]: '#f97316', // Orange-500
  [Category.UTILITIES]: '#eab308', // Yellow-500
  [Category.ENTERTAINMENT]: '#84cc16', // Lime-500
  [Category.SHOPPING]: '#06b6d4', // Cyan-500
  [Category.HEALTH]: '#a855f7', // Purple-500
  [Category.HOUSING]: '#3b82f6', // Blue-500
  [Category.OTHER]: '#64748b', // Slate-500
};

const EXTENDED_COLORS = [
  '#ec4899', // Pink
  '#f43f5e', // Rose
  '#8b5cf6', // Violet
  '#10b981', // Emerald
  '#14b8a6', // Teal
  '#6366f1', // Indigo
  '#d946ef', // Fuchsia
];

export const getCategoryColor = (category: string): string => {
  if (CATEGORY_COLORS[category]) {
    return CATEGORY_COLORS[category];
  }
  // Deterministic color for custom categories
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % EXTENDED_COLORS.length;
  return EXTENDED_COLORS[index];
};

export const INITIAL_EXPENSES_MOCK: any[] = [
  { id: '1', description: 'Grocery Run', amount: 85.50, date: new Date(Date.now() - 86400000 * 1).toISOString(), category: Category.FOOD },
  { id: '2', description: 'Uber to Work', amount: 24.00, date: new Date(Date.now() - 86400000 * 2).toISOString(), category: Category.TRANSPORT },
  { id: '3', description: 'Netflix Subscription', amount: 15.99, date: new Date(Date.now() - 86400000 * 5).toISOString(), category: Category.ENTERTAINMENT },
  { id: '4', description: 'Electricity Bill', amount: 120.00, date: new Date(Date.now() - 86400000 * 10).toISOString(), category: Category.UTILITIES },
];
