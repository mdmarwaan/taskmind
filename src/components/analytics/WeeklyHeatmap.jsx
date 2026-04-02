// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/analytics/WeeklyHeatmap.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { Card } from '../ui/Card';
import { subDays, format, isSameDay } from 'date-fns';
import { Tooltip } from '../ui/Tooltip';

export const WeeklyHeatmap = ({ tasks }) => {
  // Last 30 days
  const daysCount = 30;
  const now = new Date();
  
  const cells = Array.from({ length: daysCount }).map((_, i) => {
    const targetDate = subDays(now, daysCount - 1 - i);
    const completed = tasks.filter(t => 
      t.status === 'done' && 
      t.completedAt && 
      isSameDay(new Date(t.completedAt), targetDate)
    ).length;

    // GitHub style color scaling
    let colorClass = 'bg-gray-200 dark:bg-gray-800';
    if (completed === 1) colorClass = 'bg-indigo-300 dark:bg-indigo-900';
    if (completed === 2) colorClass = 'bg-indigo-400 dark:bg-indigo-700';
    if (completed === 3) colorClass = 'bg-indigo-500 dark:bg-indigo-500';
    if (completed >= 4) colorClass = 'bg-indigo-600 dark:bg-indigo-400';

    return {
      date: targetDate,
      count: completed,
      colorClass
    };
  });

  // Group into columns
  const columns = [];
  for (let i = 0; i < cells.length; i += 7) {
    columns.push(cells.slice(i, i + 7));
  }

  return (
    <Card className="h-full flex flex-col">
      <h3 className="font-semibold text-lg mb-4">Activity Heatmap</h3>
      <div className="flex-1 flex justify-center items-center overflow-x-auto scrollbar-hide py-4">
        <div className="flex gap-1.5">
          {columns.map((col, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-1.5">
              {col.map((cell, rowIndex) => (
                <Tooltip key={rowIndex} content={`${cell.count} tasks on ${format(cell.date, 'MMM d')}`}>
                  <div 
                    className={`w-4 h-4 rounded-sm ${cell.colorClass} transition-all hover:ring-2 ring-primary ring-offset-1 ring-offset-surface`} 
                  />
                </Tooltip>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 text-xs text-gray-500 mt-2">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-sm bg-gray-200 dark:bg-gray-800" />
          <div className="w-3 h-3 rounded-sm bg-indigo-300 dark:bg-indigo-900" />
          <div className="w-3 h-3 rounded-sm bg-indigo-600 dark:bg-indigo-400" />
        </div>
        <span>More</span>
      </div>
    </Card>
  );
};
