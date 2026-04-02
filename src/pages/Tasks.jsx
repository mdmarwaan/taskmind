// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/pages/Tasks.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React, { useState, useMemo } from 'react';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { TaskList } from '../components/tasks/TaskList';
import { TaskForm } from '../components/tasks/TaskForm';
import { Modal } from '../components/ui/Modal';
import { PageTransition } from '../components/layout/PageTransition';
import { useTasks } from '../hooks/useTasks';
import { useDebounce } from '../hooks/useDebounce';
import { sortByAIScore } from '../utils/aiEngine';
import { getDueDateCategory } from '../utils/dateHelpers';
import { getPriorityRank } from '../utils/priorityHelpers';

export const Tasks = () => {
  const { tasks, dispatch } = useTasks();
  
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [filter, setFilter] = useState('active'); // all, active, completed, overdue
  const [sort, setSort] = useState('ai'); // ai, dueDate, priority, createdAt
  const [view, setView] = useState('list'); // list, kanban
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // Search
    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(lowerSearch) || 
        t.description.toLowerCase().includes(lowerSearch) ||
        t.tags?.some(tag => tag.toLowerCase().includes(lowerSearch))
      );
    }

    // Filter
    if (filter === 'active') {
      result = result.filter(t => t.status !== 'done');
    } else if (filter === 'completed') {
      result = result.filter(t => t.status === 'done');
    } else if (filter === 'overdue') {
      result = result.filter(t => t.status !== 'done' && getDueDateCategory(t.dueDate) === 'overdue');
    }

    // Sort
    if (sort === 'ai') {
      result = sortByAIScore(result);
    } else if (sort === 'dueDate') {
      result.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    } else if (sort === 'priority') {
      result.sort((a, b) => getPriorityRank(b.priority) - getPriorityRank(a.priority));
    } else if (sort === 'createdAt') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }, [tasks, debouncedSearch, filter, sort]);

  const handleCreateOrUpdate = (taskData) => {
    if (editingTask) {
      dispatch({ type: 'UPDATE_TASK', payload: taskData });
    } else {
       // new task already got uuid
      dispatch({ type: 'ADD_TASK', payload: taskData });
    }
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const openNewModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  return (
    <PageTransition>
      <div className="h-full flex flex-col max-w-7xl mx-auto">
        <TaskFilters 
          searchTerm={searchTerm} setSearchTerm={setSearchTerm}
          filter={filter} setFilter={setFilter}
          sort={sort} setSort={setSort}
          view={view} setView={setView}
          onNewTask={openNewModal}
        />
        
        <div className="flex-1 min-h-0">
          <TaskList 
            tasks={filteredAndSortedTasks} 
            view={view} 
            onEditTask={openEditModal} 
          />
        </div>

        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          title={editingTask ? "Edit Task" : "New Task"}
        >
          <TaskForm 
            initialData={editingTask} 
            onSubmit={handleCreateOrUpdate}
            onCancel={() => setIsModalOpen(false)}
          />
        </Modal>
      </div>
    </PageTransition>
  );
};
