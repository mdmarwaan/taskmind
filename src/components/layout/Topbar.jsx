// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/layout/Topbar.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React, { useContext } from 'react';
import { Menu, Search, Bell } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { ThemeContext } from '../../context/ThemeContext';
import { useTasks } from '../../hooks/useTasks';
import { getDueDateCategory } from '../../utils/dateHelpers';

export const Topbar = ({ toggleMobileSidebar }) => {
  const location = useLocation();
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const { tasks } = useTasks();

  const overdueCount = tasks.filter(t => t.status !== 'done' && getDueDateCategory(t.dueDate) === 'overdue').length;

  const pageTitles = {
    '/dashboard': 'Dashboard',
    '/tasks': 'Task Board',
    '/analytics': 'Analytics',
  };
  const title = pageTitles[location.pathname] || 'TaskMind';

  return (
    <div className="h-16 flex items-center justify-between px-4 sm:px-6 border-b border-gray-200 dark:border-gray-800 glass-light dark:glass sticky top-0 z-10 w-full rounded-none">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleMobileSidebar}
          className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
          {title}
        </h1>
      </div>

      <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
        <Search size={18} className="absolute left-3 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search everywhere... (Press '/') " 
          className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-none rounded-full text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
        />
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button className="relative p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <Bell size={20} />
          {overdueCount > 0 && (
            <span className="absolute top-1 right-1.5 w-4 h-4 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse-glow">
              {overdueCount}
            </span>
          )}
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent p-[2px]">
           <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center">
             <span className="text-xs font-bold text-primary">JD</span>
           </div>
        </div>
      </div>
    </div>
  );
};
