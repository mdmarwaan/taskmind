// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/api/tasksApi.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import axiosInstance from './axiosInstance';

export const getTasks = async () => {
  const response = await axiosInstance.get('/tasks');
  return response.data;
};

export const createTask = async (data) => {
  const response = await axiosInstance.post('/tasks', data);
  return response.data;
};

export const updateTask = async (id, data) => {
  const response = await axiosInstance.put(`/tasks/${id}`, data);
  return response.data;
};

export const deleteTask = async (id) => {
  await axiosInstance.delete(`/tasks/${id}`);
};

export const bulkDelete = async (ids) => {
  await axiosInstance.delete('/tasks/bulk', { data: { ids } });
};

export const reorderTasks = async (orderedIds) => {
  const response = await axiosInstance.put('/tasks/reorder', { ids: orderedIds });
  return response.data;
};
