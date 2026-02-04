import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { BudgetMap } from '../types';

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
  budgets: BudgetMap;
  onSaveBudgets: (newBudgets: BudgetMap) => void;
}

export const BudgetModal: React.FC<BudgetModalProps> = ({ 
  isOpen, 
  onClose, 
  categories, 
  budgets, 
  onSaveBudgets 
}) => {
  const [localBudgets, setLocalBudgets] = useState<BudgetMap>(budgets);

  if (!isOpen) return null;

  const handleBudgetChange = (category: string, value: string) => {
    setLocalBudgets(prev => ({
      ...prev,
      [category]: parseFloat(value) || 0
    }));
  };

  const handleSave = () => {
    onSaveBudgets(localBudgets);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm no-print">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Monthly Category Budgets</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          <p className="text-sm text-gray-500 mb-4">Set a monthly limit for each category. We'll notify you if an expense exceeds this limit.</p>
          <div className="space-y-4">
            {categories.map(cat => (
              <div key={cat} className="flex items-center justify-between gap-4">
                <label className="text-sm font-medium text-gray-700 w-1/3 truncate" title={cat}>{cat}</label>
                <div className="relative flex-1">
                  <span className="absolute left-3 top-2 text-gray-400">₹</span>
                  <input
                    type="number"
                    min="0"
                    placeholder="No limit"
                    value={localBudgets[cat] || ''}
                    onChange={(e) => handleBudgetChange(cat, e.target.value)}
                    className="w-full pl-7 pr-4 py-2 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <button
            onClick={handleSave}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <Save size={18} />
            Save Budgets
          </button>
        </div>
      </div>
    </div>
  );
};