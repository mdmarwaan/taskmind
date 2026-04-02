// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/ai/AISuggestionsPanel.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { Sparkles, RefreshCw, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAI } from '../../context/AIContext';
import { AILoadingState } from './AILoadingState';
import { Button } from '../ui/Button';

export const AISuggestionsPanel = ({ onActionClick }) => {
  const { suggestions, loading, refreshAI } = useAI();

  return (
    <div className="glass-light dark:glass rounded-2xl p-4 flex flex-col h-full bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-900/10 dark:to-purple-900/10 border border-indigo-100 dark:border-indigo-800/30">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-gradient-to-tr from-primary to-secondary">
            <Sparkles size={16} className="text-white" />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white">AI Assistant</h3>
        </div>
        <button 
          onClick={refreshAI} 
          disabled={loading}
          className="p-1.5 rounded-md text-gray-500 hover:text-primary transition-colors disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide space-y-3 relative">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <AILoadingState message="Generating suggestions..." />
            </motion.div>
          ) : suggestions.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-8">
              <span className="text-4xl mb-2 block">✨</span>
              <p className="text-sm text-gray-500">You are all caught up! No active suggestions right now.</p>
            </motion.div>
          ) : (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
              {suggestions.map((suggestion, idx) => (
                <motion.div 
                  key={suggestion.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-3 rounded-xl bg-white dark:bg-gray-800/80 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow"
                >
                  <h4 className="font-medium text-sm text-gray-900 dark:text-gray-100 mb-1">{suggestion.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{suggestion.reason}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full text-xs py-1"
                    onClick={() => onActionClick && onActionClick(suggestion)}
                  >
                    {suggestion.actionLabel} <ChevronRight size={14} className="ml-1" />
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
