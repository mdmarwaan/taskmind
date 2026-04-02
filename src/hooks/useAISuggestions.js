// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/hooks/useAISuggestions.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import { useState, useEffect, useCallback } from 'react';
import { getSuggestions } from '../api/aiApi';
import { useTasks } from './useTasks';

export const useAISuggestions = () => {
  const { tasks } = useTasks();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSuggestions = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getSuggestions(tasks);
      setSuggestions(data);
    } catch (e) {
      console.error("Failed to load AI suggestions", e);
    } finally {
      setLoading(false);
    }
  }, [tasks]);

  useEffect(() => {
    fetchSuggestions();
  }, [fetchSuggestions]); // Optional: can be debounced or manual

  return { suggestions, loading, fetchSuggestions };
};
