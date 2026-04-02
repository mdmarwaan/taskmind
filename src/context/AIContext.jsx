// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/context/AIContext.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getInsights, getSuggestions } from '../api/aiApi';
import { useTasks } from '../hooks/useTasks';

export const AIContext = createContext();

export const AIProvider = ({ children }) => {
  const { tasks } = useTasks();
  const [insights, setInsights] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const refreshAI = async () => {
    setLoading(true);
    try {
      const [newInsights, newSuggestions] = await Promise.all([
        getInsights(tasks),
        getSuggestions(tasks)
      ]);
      setInsights(newInsights);
      setSuggestions(newSuggestions);
    } catch (e) {
      console.error("AI Refresh failed", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tasks.length > 0) {
      refreshAI();
    }
  }, [tasks.length]); // Simplistic refresh trigger

  return (
    <AIContext.Provider value={{ insights, suggestions, loading, refreshAI }}>
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => useContext(AIContext);
