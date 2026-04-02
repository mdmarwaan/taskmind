// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/context/TaskContext.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React, { createContext, useReducer, useEffect } from 'react';
import { taskReducer } from '../store/taskReducer';
import { initialState } from '../store/initialState';
import { useLocalStorage, TASKS_STORAGE_KEY } from '../hooks/useLocalStorage';
import { computeAIScore } from '../utils/aiEngine';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [storedTasks, setStoredTasks] = useLocalStorage(TASKS_STORAGE_KEY, null);
  
  const [tasks, dispatch] = useReducer(taskReducer, [], () => {
    let initial = storedTasks || initialState;
    // ensure AI scores are computed initially
    return initial.map(t => ({ ...t, aiScore: computeAIScore(t, initial) }));
  });

  // Sync to local storage
  useEffect(() => {
    setStoredTasks(tasks);
  }, [tasks, setStoredTasks]);

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};
