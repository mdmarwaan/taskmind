// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/ai/AIInsightCard.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, AlertTriangle, Clock } from 'lucide-react';
import { Card } from '../ui/Card';

export const AIInsightCard = ({ insight, index = 0 }) => {
  const icons = {
    productivity: <TrendingUp size={20} className="text-success" />,
    priority: <AlertTriangle size={20} className="text-warning" />,
    planning: <Clock size={20} className="text-primary" />,
    balance: <Brain size={20} className="text-secondary" />
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card hoverable className="h-full flex flex-col relative overflow-hidden border border-indigo-500/20">
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-start gap-3 mb-3">
          <div className="p-2 rounded-xl bg-white/5 dark:bg-gray-800">
            {icons[insight.type] || <Brain size={20} />}
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              {insight.metric}
            </span>
            <p className="font-medium text-gray-900 dark:text-gray-100 leading-snug mt-1">
              {insight.message}
            </p>
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-gray-200 dark:border-gray-800">
           <span className="text-sm font-medium text-secondary">
             💡 Suggestion: {insight.suggestion}
           </span>
        </div>
      </Card>
    </motion.div>
  );
};
