import React from 'react';
import { Trash2, ShoppingBag } from 'lucide-react';
import { Expense } from '../types';
import { getCategoryColor } from '../constants';

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDeleteExpense }) => {
  // Sort by date descending
  const sortedExpenses = [...expenses].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (sortedExpenses.length === 0) {
    return (
      <div className="text-center py-10 bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
          <ShoppingBag size={24} />
        </div>
        <p className="text-gray-500 font-medium">No expenses yet</p>
        <p className="text-gray-400 text-sm mt-1">Add your first expense to track your spending.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden print:border-gray-200">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-semibold text-gray-800">Recent Transactions</h3>
        <span className="text-sm text-gray-500">{expenses.length} records</span>
      </div>
      <div className="overflow-y-auto max-h-[500px] print:max-h-none print:overflow-visible">
        {sortedExpenses.map((expense) => (
          <div key={expense.id} className="group flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b last:border-0 border-gray-50 print:break-inside-avoid">
            <div className="flex items-center gap-4">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm text-xs font-bold uppercase print:border print:border-gray-300 print:text-gray-600"
                style={{ backgroundColor: getCategoryColor(expense.category) }}
              >
                {expense.category.substring(0, 2)}
              </div>
              <div>
                <p className="font-medium text-gray-800">{expense.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{new Date(expense.date).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{expense.category}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="font-semibold text-gray-900">
                -₹{expense.amount.toFixed(2)}
              </span>
              <button 
                onClick={() => onDeleteExpense(expense.id)}
                className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full opacity-0 group-hover:opacity-100 transition-all no-print"
                title="Delete expense"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};