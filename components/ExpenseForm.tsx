import React, { useState } from 'react';
import { Plus, X, AlertTriangle } from 'lucide-react';
import { Expense, BudgetMap } from '../types';

interface ExpenseFormProps {
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
  onAddCategory: (category: string) => void;
  budgets: BudgetMap;
  currentExpenses: Expense[];
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ 
  onAddExpense, 
  isOpen, 
  onClose,
  categories,
  onAddCategory,
  budgets,
  currentExpenses
}) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<string>(categories[0] || 'Food & Dining');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isCustomCat, setIsCustomCat] = useState(false);
  const [customCatName, setCustomCatName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) return;

    const finalAmount = parseFloat(amount);
    let finalCategory = category;

    if (isCustomCat) {
      if (!customCatName.trim()) return;
      finalCategory = customCatName.trim();
      onAddCategory(finalCategory); // Add to global list if new
    }

    // Budget Check
    const budgetLimit = budgets[finalCategory];
    if (budgetLimit && budgetLimit > 0) {
      // Calculate total spent in this category for the selected date's month
      const expenseDate = new Date(date);
      const currentMonthTotal = currentExpenses
        .filter(exp => {
          const d = new Date(exp.date);
          return exp.category === finalCategory && 
                 d.getMonth() === expenseDate.getMonth() && 
                 d.getFullYear() === expenseDate.getFullYear();
        })
        .reduce((sum, exp) => sum + exp.amount, 0);

      if (currentMonthTotal + finalAmount > budgetLimit) {
        const confirm = window.confirm(
          `Alert: Adding this expense will exceed your monthly budget of ₹${budgetLimit} for "${finalCategory}".\n\nCurrent Spent: ₹${currentMonthTotal.toFixed(2)}\nNew Total: ₹${(currentMonthTotal + finalAmount).toFixed(2)}\n\nDo you want to proceed?`
        );
        if (!confirm) return;
      }
    }

    onAddExpense({
      description,
      amount: finalAmount,
      category: finalCategory,
      date: new Date(date).toISOString(),
    });

    // Reset form
    setDescription('');
    setAmount('');
    setCategory(categories[0] || 'Food & Dining');
    setCustomCatName('');
    setIsCustomCat(false);
    setDate(new Date().toISOString().split('T')[0]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm no-print">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <div className="flex justify-between items-center p-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Add New Expense</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Coffee at Starbucks"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₹)</label>
              <input
                type="number"
                required
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            {!isCustomCat ? (
              <div className="flex gap-2">
                <select
                  value={category}
                  onChange={(e) => {
                    if (e.target.value === 'CUSTOM_NEW') {
                      setIsCustomCat(true);
                    } else {
                      setCategory(e.target.value);
                    }
                  }}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all appearance-none bg-white"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                  <option value="CUSTOM_NEW">+ Create New Category</option>
                </select>
              </div>
            ) : (
              <div className="flex gap-2">
                <input 
                  type="text"
                  autoFocus
                  placeholder="Enter category name"
                  value={customCatName}
                  onChange={(e) => setCustomCatName(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setIsCustomCat(false)}
                  className="px-3 text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
};