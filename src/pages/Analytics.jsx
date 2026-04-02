// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/pages/Analytics.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React, { useState } from 'react';
import { PageTransition } from '../components/layout/PageTransition';
import { useTasks } from '../hooks/useTasks';
import { ProductivityChart } from '../components/analytics/ProductivityChart';
import { CompletionRateChart } from '../components/analytics/CompletionRateChart';
import { PriorityDistributionChart } from '../components/analytics/PriorityDistributionChart';
import { WeeklyHeatmap } from '../components/analytics/WeeklyHeatmap';
import { AIInsightCard } from '../components/ai/AIInsightCard';
import { useAI } from '../context/AIContext';
import { Card } from '../components/ui/Card';
import clsx from 'clsx';
import { AILoadingState } from '../components/ai/AILoadingState';

export const Analytics = () => {
  const { tasks } = useTasks();
  const { insights, loading } = useAI();
  const [timeRange, setTimeRange] = useState('30'); // '7', '30', 'all'

  // Calculate Productivity Score (0-100)
  const calculateScore = () => {
    if (tasks.length === 0) return 0;
    const completed = tasks.filter(t => t.status === 'done').length;
    const onTime = tasks.filter(t => t.status === 'done' && t.dueDate && new Date(t.completedAt) <= new Date(t.dueDate)).length;
    const totalWithDue = tasks.filter(t => t.status === 'done' && t.dueDate).length;
    
    const completionRate = completed / tasks.length;
    const onTimeRate = totalWithDue > 0 ? onTime / totalWithDue : 1;
    
    return Math.round((completionRate * 40) + (onTimeRate * 60));
  };

  const score = calculateScore();

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto space-y-6 pb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold">Analytics Overview</h2>
            <p className="text-gray-500">Track your team's productivity and AI-driven insights.</p>
          </div>
          
          <div className="flex bg-gray-200 dark:bg-gray-800 p-1 rounded-full">
            {[7, 30, 'all'].map(days => (
              <button
                key={days}
                onClick={() => setTimeRange(days.toString())}
                className={clsx(
                  "px-4 py-1.5 text-sm font-medium rounded-full transition-colors",
                  timeRange === days.toString() 
                    ? "bg-white dark:bg-gray-700 shadow text-primary" 
                    : "text-gray-500 hover:text-gray-900 dark:hover:text-gray-300"
                )}
              >
                {days === 'all' ? 'All Time' : `Last ${days} Days`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <ProductivityChart tasks={tasks} days={timeRange === 'all' ? 30 : parseInt(timeRange)} />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <CompletionRateChart tasks={tasks} />
              <Card className="h-80 w-full flex flex-col">
                <h3 className="font-semibold text-lg mb-4">Priority Spread</h3>
                <div className="flex-1">
                   <PriorityDistributionChart tasks={tasks} />
                </div>
              </Card>
            </div>
            
            <div className="h-64">
              <WeeklyHeatmap tasks={tasks} />
            </div>
          </div>

          <div className="space-y-6">
            <Card className="flex flex-col items-center justify-center py-8 text-center bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-primary/20">
              <h3 className="font-semibold text-lg mb-6">Productivity Score</h3>
              <div className="relative w-40 h-40 flex items-center justify-center rounded-full bg-surface shadow-xl">
                 <svg className="absolute inset-0 w-full h-full -rotate-90">
                   <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="12" className="text-gray-200 dark:text-gray-800" />
                   <circle 
                     cx="80" 
                     cy="80" 
                     r="70" 
                     fill="none" 
                     stroke="url(#gradient)" 
                     strokeWidth="12" 
                     strokeDasharray="439.8" 
                     strokeDashoffset={439.8 - (439.8 * score) / 100}
                     className="transition-all duration-1500 ease-out" 
                     strokeLinecap="round" 
                   />
                   <defs>
                     <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                       <stop offset="0%" stopColor="#6366f1" />
                       <stop offset="100%" stopColor="#06b6d4" />
                     </linearGradient>
                   </defs>
                 </svg>
                 <div className="flex flex-col items-center">
                   <span className="text-4xl font-bold text-gray-900 dark:text-white">{score}</span>
                   <span className="text-xs text-gray-500">/ 100</span>
                 </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                <div className="flex flex-col items-center">
                   <span className="text-sm font-semibold">{Math.round(tasks.filter(t=>t.status==='done').length)}</span>
                   <span className="text-xs text-gray-500">Completed</span>
                </div>
                <div className="flex flex-col items-center">
                   <span className="text-sm font-semibold">{tasks.length}</span>
                   <span className="text-xs text-gray-500">Total Tasks</span>
                </div>
              </div>
            </Card>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <span className="text-xl">🧠</span> AI Analytics
              </h3>
              {loading ? (
                <Card className="py-8"><AILoadingState message="Extracting insights..." /></Card>
              ) : (
                insights.map((insight, index) => (
                  <AIInsightCard key={insight.id} insight={insight} index={index} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
