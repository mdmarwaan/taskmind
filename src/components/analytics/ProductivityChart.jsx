// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/analytics/ProductivityChart.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '../ui/Card';
import { format, subDays } from 'date-fns';

export const ProductivityChart = ({ tasks, days }) => {
  // Compute daily completion data
  const data = [];
  const now = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const targetDate = subDays(now, i);
    const dateStr = format(targetDate, 'MMM dd');
    
    // Count completions for this day
    const completed = tasks.filter(t => 
      t.status === 'done' && 
      t.completedAt && 
      format(new Date(t.completedAt), 'MMM dd') === dateStr
    ).length;
    
    data.push({ date: dateStr, completed });
  }

  return (
    <Card className="h-80 w-full flex flex-col">
      <h3 className="font-semibold text-lg mb-4">Daily Productivity</h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.3} />
            <XAxis dataKey="date" tick={{fontSize: 12, fill: '#6b7280'}} axisLine={false} tickLine={false} />
            <YAxis tick={{fontSize: 12, fill: '#6b7280'}} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e1e2e', border: 'none', borderRadius: '8px', color: '#fff' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area 
              type="monotone" 
              dataKey="completed" 
              stroke="#6366f1" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorCompleted)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
