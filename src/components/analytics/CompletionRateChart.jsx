// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/analytics/CompletionRateChart.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card } from '../ui/Card';
import { PRIORITIES } from '../../utils/constants';

export const CompletionRateChart = ({ tasks }) => {
  const data = Object.values(PRIORITIES).map(priority => {
    const priorityTasks = tasks.filter(t => t.priority === priority);
    const completed = priorityTasks.filter(t => t.status === 'done').length;
    const total = priorityTasks.length;
    
    let rate = 0;
    if (total > 0) {
      rate = Math.round((completed / total) * 100);
    }
    
    return { name: priority, rate, fill: getPriorityColor(priority) };
  });

  function getPriorityColor(p) {
    if (p === 'critical') return '#ef4444';
    if (p === 'high') return '#f59e0b';
    if (p === 'medium') return '#8b5cf6';
    return '#10b981';
  }

  return (
    <Card className="h-80 w-full flex flex-col">
      <h3 className="font-semibold text-lg mb-4">Completion Rate by Priority</h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.3} />
            <XAxis dataKey="name" tick={{fontSize: 12, fill: '#6b7280', textTransform: 'capitalize'}} axisLine={false} tickLine={false} />
            <YAxis tick={{fontSize: 12, fill: '#6b7280'}} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={(val) => `${val}%`} />
            <Tooltip 
              cursor={{fill: 'rgba(255,255,255,0.05)'}}
              contentStyle={{ backgroundColor: '#1e1e2e', border: 'none', borderRadius: '8px', color: '#fff' }}
            />
            <Bar dataKey="rate" radius={[4, 4, 0, 0]} animationDuration={1500}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
