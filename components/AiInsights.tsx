import React, { useState } from 'react';
import { Sparkles, RefreshCw, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { analyzeExpenses } from '../services/geminiService';
import { Expense, AIAnalysisResult } from '../types';

interface AiInsightsProps {
  expenses: Expense[];
}

export const AiInsights: React.FC<AiInsightsProps> = ({ expenses }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIAnalysisResult | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const data = await analyzeExpenses(expenses);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <TrendingUp className="text-green-500" />;
      case 'negative': return <TrendingDown className="text-red-500" />;
      default: return <Minus className="text-gray-500" />;
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-indigo-500 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-purple-500 rounded-full blur-3xl opacity-20 pointer-events-none"></div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <Sparkles className="text-yellow-300" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">AI Financial Insights</h3>
              <p className="text-indigo-200 text-sm">Powered by Gemini</p>
            </div>
          </div>
          
          <button
            onClick={handleAnalyze}
            disabled={loading || expenses.length === 0}
            className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${
              loading 
                ? 'bg-white/5 text-gray-400 cursor-not-allowed' 
                : 'bg-white text-indigo-900 hover:bg-indigo-50 shadow-md'
            }`}
          >
            {loading ? (
              <RefreshCw className="animate-spin" size={16} />
            ) : (
              <Sparkles size={16} />
            )}
            {result ? 'Refresh Analysis' : 'Analyze Spending'}
          </button>
        </div>

        {!result && !loading && (
          <div className="text-center py-6 text-indigo-200 bg-white/5 rounded-xl border border-white/10">
            <p>Tap "Analyze Spending" to let AI find patterns in your expenses and suggest savings.</p>
          </div>
        )}

        {loading && (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-white/10 rounded w-3/4"></div>
            <div className="h-4 bg-white/10 rounded w-full"></div>
            <div className="h-4 bg-white/10 rounded w-5/6"></div>
          </div>
        )}

        {result && !loading && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/10 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                {getSentimentIcon(result.sentiment)}
                <h4 className="font-medium text-indigo-100">Summary</h4>
              </div>
              <p className="text-gray-200 text-sm leading-relaxed">{result.summary}</p>
            </div>

            <div>
              <h4 className="font-medium text-indigo-100 mb-3">Smart Tips</h4>
              <ul className="space-y-2">
                {result.tips.map((tip, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-gray-300 bg-white/5 p-3 rounded-lg border border-white/5">
                    <span className="bg-indigo-500/20 text-indigo-300 font-bold w-5 h-5 flex items-center justify-center rounded-full text-xs flex-shrink-0">
                      {idx + 1}
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};