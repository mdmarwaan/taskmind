// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/tasks/TaskForm.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Button } from '../ui/Button';
import { PRIORITIES, STATUSES } from '../../utils/constants';

export const TaskForm = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: PRIORITIES.MEDIUM,
    dueDate: '',
    estimatedMinutes: '',
    tags: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        dueDate: initialData.dueDate ? new Date(initialData.dueDate).toISOString().slice(0, 16) : '',
        tags: initialData.tags ? initialData.tags.join(', ') : ''
      });
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (formData.dueDate && new Date(formData.dueDate) < new Date(new Date().setHours(0,0,0,0))) {
      newErrors.dueDate = 'Due date cannot be in the past';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const task = {
      ...initialData,
      id: initialData?.id || uuidv4(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
      status: initialData?.status || STATUSES.TODO,
      column: initialData?.column || STATUSES.TODO,
      dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : null,
      estimatedMinutes: parseInt(formData.estimatedMinutes) || null,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      createdAt: initialData?.createdAt || new Date().toISOString(),
      completedAt: initialData?.completedAt || null,
      aiScore: initialData?.aiScore || 0
    };

    onSubmit(task);
  };

  const inputClass = "w-full p-2.5 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all text-gray-900 dark:text-white";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Title <span className="text-danger">*</span></label>
        <input
          autoFocus
          type="text"
          value={formData.title}
          onChange={e => setFormData({ ...formData, title: e.target.value })}
          className={inputClass}
          placeholder="What needs to be done?"
        />
        {errors.title && <p className="text-danger text-xs mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Description</label>
        <textarea
          value={formData.description}
          onChange={e => setFormData({ ...formData, description: e.target.value })}
          className={inputClass}
          rows="3"
          placeholder="Add details..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-300">Priority</label>
          <select
            value={formData.priority}
            onChange={e => setFormData({ ...formData, priority: e.target.value })}
            className={inputClass}
          >
            <option value={PRIORITIES.LOW}>Low</option>
            <option value={PRIORITIES.MEDIUM}>Medium</option>
            <option value={PRIORITIES.HIGH}>High</option>
            <option value={PRIORITIES.CRITICAL}>Critical</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1 dark:text-gray-300">Est. Minutes</label>
          <input
            type="number"
            min="1"
            value={formData.estimatedMinutes}
            onChange={e => setFormData({ ...formData, estimatedMinutes: e.target.value })}
            className={inputClass}
            placeholder="e.g. 30"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Due Date & Time</label>
        <input
          type="datetime-local"
          value={formData.dueDate}
          onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
          className={inputClass}
        />
        {errors.dueDate && <p className="text-danger text-xs mt-1">{errors.dueDate}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 dark:text-gray-300">Tags (comma separated)</label>
        <input
          type="text"
          value={formData.tags}
          onChange={e => setFormData({ ...formData, tags: e.target.value })}
          className={inputClass}
          placeholder="frontend, bug, urgent"
        />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">
          {initialData ? 'Save Changes' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};
