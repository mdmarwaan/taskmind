// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/api/mockAdapter.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import MockAdapter from 'axios-mock-adapter';
import axiosInstance from './axiosInstance';
import { initialState } from '../store/initialState';
import { computeAIScore } from '../utils/aiEngine';

export const setupMockAdapter = () => {
  const mock = new MockAdapter(axiosInstance, { delayResponse: 400 });
  
  // Store tasks in module-level array
  let tasks = initialState.map(task => ({
    ...task,
    aiScore: computeAIScore(task, initialState)
  }));

  // GET /tasks
  mock.onGet('/tasks').reply(200, tasks);

  // POST /tasks
  mock.onPost('/tasks').reply((config) => {
    const newTask = JSON.parse(config.data);
    tasks.push(newTask);
    tasks = tasks.map(t => ({ ...t, aiScore: computeAIScore(t, tasks) }));
    return [201, newTask];
  });

  // PUT /tasks/:id
  mock.onPut(new RegExp('/tasks/[0-9a-fA-F-]+$')).reply((config) => {
    const id = config.url.split('/').pop();
    const updates = JSON.parse(config.data);
    
    let updatedTask = null;
    tasks = tasks.map(t => {
      if (t.id === id) {
        updatedTask = { ...t, ...updates };
        return updatedTask;
      }
      return t;
    });
    tasks = tasks.map(t => ({ ...t, aiScore: computeAIScore(t, tasks) }));
    
    return updatedTask ? [200, updatedTask] : [404, { message: 'Task not found' }];
  });

  // DELETE /tasks/:id
  mock.onDelete(new RegExp('/tasks/[0-9a-fA-F-]+$')).reply((config) => {
    const id = config.url.split('/').pop();
    tasks = tasks.filter(t => t.id !== id);
    tasks = tasks.map(t => ({ ...t, aiScore: computeAIScore(t, tasks) }));
    return [204, null];
  });

  // DELETE /tasks/bulk
  mock.onDelete('/tasks/bulk').reply((config) => {
    const ids = JSON.parse(config.data)?.ids || [];
    tasks = tasks.filter(t => !ids.includes(t.id));
    tasks = tasks.map(t => ({ ...t, aiScore: computeAIScore(t, tasks) }));
    return [204, null];
  });

  // PUT /tasks/reorder
  mock.onPut('/tasks/reorder').reply((config) => {
    // Just mock success, local state handles actual reorder tracking
    return [200, { success: true }];
  });
  
  return mock;
};
