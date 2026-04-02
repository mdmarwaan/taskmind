// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/store/taskReducer.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import { computeAIScore } from '../utils/aiEngine';

export const taskReducer = (state, action) => {
  let newState;
  
  switch (action.type) {
    case 'INITIALIZE':
      newState = action.payload;
      break;
    case 'ADD_TASK':
      newState = [...state, action.payload];
      break;
    case 'UPDATE_TASK':
      newState = state.map(task => 
        task.id === action.payload.id ? { ...task, ...action.payload } : task
      );
      break;
    case 'DELETE_TASK':
      newState = state.filter(task => task.id !== action.payload);
      break;
    case 'TOGGLE_COMPLETE':
      newState = state.map(task => {
        if (task.id === action.payload) {
          const isDone = task.status !== 'done';
          return {
            ...task,
            status: isDone ? 'done' : 'todo',
            column: isDone ? 'done' : 'todo',
            completedAt: isDone ? new Date().toISOString() : null
          };
        }
        return task;
      });
      break;
    case 'REORDER_TASKS':
      newState = action.payload; // Already reordered array
      break;
    case 'MOVE_TASK_COLUMN':
      newState = state.map(task => 
        task.id === action.payload.id 
          ? { 
              ...task, 
              status: action.payload.column, 
              column: action.payload.column,
              completedAt: action.payload.column === 'done' ? new Date().toISOString() : null 
            } 
          : task
      );
      break;
    case 'BULK_DELETE':
      newState = state.filter(task => !action.payload.includes(task.id));
      break;
    case 'BULK_COMPLETE':
      newState = state.map(task => 
        action.payload.includes(task.id)
          ? { ...task, status: 'done', column: 'done', completedAt: new Date().toISOString() }
          : task
      );
      break;
    default:
      return state;
  }

  // Recompute AI scores for ALL tasks after state change
  return newState.map(task => ({
    ...task,
    aiScore: computeAIScore(task, newState)
  }));
};
