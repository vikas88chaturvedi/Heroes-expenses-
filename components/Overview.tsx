import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Expense } from '../types';
import { getCategoryColor } from '../constants';

interface OverviewProps {
  expenses: Expense[];
}

export const Overview: React.FC<OverviewProps> = ({ expenses }) => {
  // Current Month Expenses for Pie Chart
  const currentMonthExpenses = useMemo(() => {
    const now = new Date();
    return expenses.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
  }, [expenses]);

  const categoryData = useMemo(() => {
    const map = new Map<string, number>();
    
    currentMonthExpenses.forEach(exp => {
      const current = map.get(exp.category) || 0;
      map.set(exp.category, current + exp.amount);
    });

    return Array.from(map.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value); 
  }, [currentMonthExpenses]);

  const totalSpentMonth = useMemo(() => currentMonthExpenses.reduce((acc, curr) => acc + curr.amount, 0), [currentMonthExpenses]);

  // Monthly Spending Trend (Last 6 Months)
  const monthlyTrendData = useMemo(() => {
    const months = [];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthLabel = d.toLocaleDateString(undefined, { month: 'short', year: '2-digit' });
      
      const total = expenses
        .filter(e => {
          const eDate = new Date(e.date);
          return eDate.getMonth() === d.getMonth() && eDate.getFullYear() === d.getFullYear();
        })
        .reduce((acc, curr) => acc + curr.amount, 0);

      months.push({ date: monthLabel, amount: total });
    }
    return months;
  }, [expenses]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 print-break-inside-avoid">
      {/* Total Card */}
      <div className="lg:col-span-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg print:shadow-none print:border print:border-gray-300 print:text-black print:from-white print:to-white">
        <h3 className="text-indigo-100 text-sm font-medium uppercase tracking-wider mb-1 print:text-gray-600">Current Month Spending</h3>
        <p className="text-4xl font-bold print:text-black">₹{totalSpentMonth.toFixed(2)}</p>
        <p className="text-indigo-200 text-sm mt-2 print:text-gray-500">{currentMonthExpenses.length} transactions this month</p>
      </div>

      {/* Pie Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center print:border-gray-200">
        <h3 className="text-gray-700 font-semibold mb-4 w-full text-left">This Month's Breakdown</h3>
        <div className="w-full h-64">
           {currentMonthExpenses.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getCategoryColor(entry.name)} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `₹${value.toFixed(2)}`}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
           ) : (
             <div className="flex items-center justify-center h-full text-gray-400 text-sm">No expenses this month</div>
           )}
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 print:border-gray-200">
        <h3 className="text-gray-700 font-semibold mb-4">6-Month Trend</h3>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyTrendData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} tickFormatter={(val) => `₹${val}`} />
              <Tooltip 
                cursor={{ fill: '#f3f4f6' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                formatter={(value: number) => [`₹${value.toFixed(2)}`, 'Spent']}
              />
              <Bar dataKey="amount" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};