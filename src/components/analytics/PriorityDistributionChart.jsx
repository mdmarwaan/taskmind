// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/analytics/PriorityDistributionChart.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PRIORITIES } from '../../utils/constants';

export const PriorityDistributionChart = ({ tasks, simple = false }) => {
  const activeTasks = tasks.filter(t => t.status !== 'done');
  
  const data = Object.values(PRIORITIES).map(priority => {
    return {
      name: priority,
      value: activeTasks.filter(t => t.priority === priority).length,
      fill: getPriorityColor(priority)
    };
  }).filter(d => d.value > 0);

  function getPriorityColor(p) {
    if (p === 'critical') return '#ef4444';
    if (p === 'high') return '#f59e0b';
    if (p === 'medium') return '#8b5cf6';
    return '#10b981';
  }

  if (activeTasks.length === 0) {
    return <div className="h-full flex items-center justify-center text-sm text-gray-500">No active tasks</div>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={simple ? "60%" : "65%"}
          outerRadius={simple ? "90%" : "85%"}
          paddingAngle={3}
          dataKey="value"
          animationDuration={1500}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ backgroundColor: '#1e1e2e', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
          itemStyle={{ color: '#fff' }}
        />
        {!simple && <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', textTransform: 'capitalize' }} />}
      </PieChart>
    </ResponsiveContainer>
  );
};
