// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/tasks/TaskFilters.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { Search, List, Kanban, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../ui/Button';

export const TaskFilters = ({ 
  searchTerm, setSearchTerm, 
  filter, setFilter, 
  sort, setSort, 
  view, setView,
  onNewTask
}) => {
  return (
    <div className="flex flex-col xl:flex-row gap-4 justify-between items-start xl:items-center mb-6">
      <div className="flex-1 w-full max-w-md relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter by title, description or tags..."
          className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
        <div className="flex bg-gray-200 dark:bg-gray-800 p-1 rounded-lg">
          {['all', 'active', 'completed', 'overdue'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={clsx(
                "px-3 py-1.5 text-sm font-medium rounded-md capitalize transition-colors",
                filter === f ? "bg-white dark:bg-gray-700 shadow-sm text-primary" : "text-gray-500 hover:text-gray-900 dark:hover:text-gray-300"
              )}
            >
              {f === 'overdue' && filter !== f ? <AlertCircle size={14} className="inline mr-1 text-danger" /> : null}
              {f}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="ai">AI Optimized</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
          <option value="createdAt">Created</option>
        </select>

        <div className="flex bg-gray-200 dark:bg-gray-800 p-1 rounded-lg ml-auto xl:ml-0">
          <button
            onClick={() => setView('list')}
            className={clsx("p-1.5 rounded-md transition-colors", view === 'list' ? "bg-white dark:bg-gray-700 text-primary shadow-sm" : "text-gray-500")}
          >
            <List size={18} />
          </button>
          <button
            onClick={() => setView('kanban')}
            className={clsx("p-1.5 rounded-md transition-colors", view === 'kanban' ? "bg-white dark:bg-gray-700 text-primary shadow-sm" : "text-gray-500")}
          >
            <Kanban size={18} />
          </button>
        </div>

        <Button onClick={onNewTask} variant="primary" className="w-full sm:w-auto mt-2 sm:mt-0">
          + New Task
        </Button>
      </div>
    </div>
  );
};
