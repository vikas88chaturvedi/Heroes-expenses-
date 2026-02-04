import React, { useState, useEffect } from 'react';
import { Plus, Wallet, Settings, Printer } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { Expense, BudgetMap } from './types';
import { INITIAL_EXPENSES_MOCK, DEFAULT_CATEGORIES } from './constants';
import { Overview } from './components/Overview';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseForm } from './components/ExpenseForm';
import { AiInsights } from './components/AiInsights';
import { BudgetModal } from './components/BudgetModal';

const App: React.FC = () => {
  // Expenses State
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('gemini-expense-tracker-data');
    if (saved) return JSON.parse(saved);
    return INITIAL_EXPENSES_MOCK;
  });

  // Categories State
  const [categories, setCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem('gemini-expense-tracker-categories');
    if (saved) return JSON.parse(saved);
    return DEFAULT_CATEGORIES;
  });

  // Budgets State
  const [budgets, setBudgets] = useState<BudgetMap>(() => {
    const saved = localStorage.getItem('gemini-expense-tracker-budgets');
    if (saved) return JSON.parse(saved);
    return {};
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('gemini-expense-tracker-data', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('gemini-expense-tracker-categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('gemini-expense-tracker-budgets', JSON.stringify(budgets));
  }, [budgets]);

  const handleAddExpense = (newExpenseData: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...newExpenseData,
      id: uuidv4(),
    };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };

  const handleAddCategory = (newCategory: string) => {
    if (!categories.includes(newCategory)) {
      setCategories(prev => [...prev, newCategory]);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-20 md:pb-10 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-30 print:static print:shadow-none">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg text-white print:bg-white print:text-indigo-600 print:p-0">
              <Wallet size={24} />
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">Heroes Expenses</h1>
          </div>
          
          <div className="flex items-center gap-2 no-print">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2.5 rounded-xl font-medium transition-all shadow-sm"
              title="Print Report"
            >
              <Printer size={18} />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              onClick={() => setIsBudgetOpen(true)}
              className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2.5 rounded-xl font-medium transition-all shadow-sm"
            >
              <Settings size={18} />
              <span className="hidden sm:inline">Budgets</span>
            </button>
            <button
              onClick={() => setIsFormOpen(true)}
              className="hidden md:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-sm hover:shadow-md"
            >
              <Plus size={18} />
              <span>Add Expense</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        
        {/* Top Section: Overview & AI */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Overview expenses={expenses} />
          </div>
          <div className="lg:col-span-1 print:break-inside-avoid">
             <AiInsights expenses={expenses} />
          </div>
        </div>

        {/* Bottom Section: Transactions */}
        <section>
          <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
        </section>

      </main>

      {/* Mobile Sticky Add Button */}
      <button
        onClick={() => setIsFormOpen(true)}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-700 hover:scale-105 transition-all z-40 no-print"
      >
        <Plus size={28} />
      </button>

      {/* Expense Form Modal */}
      <ExpenseForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onAddExpense={handleAddExpense}
        categories={categories}
        onAddCategory={handleAddCategory}
        budgets={budgets}
        currentExpenses={expenses}
      />

      {/* Budget Modal */}
      <BudgetModal
        isOpen={isBudgetOpen}
        onClose={() => setIsBudgetOpen(false)}
        categories={categories}
        budgets={budgets}
        onSaveBudgets={setBudgets}
      />
    </div>
  );
};

export default App;