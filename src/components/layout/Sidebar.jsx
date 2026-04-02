// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/layout/Sidebar.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, CheckSquare, BarChart2, Lightbulb, User, Sun, Moon, LogOut } from 'lucide-react';
import clsx from 'clsx';
import { ThemeContext } from '../../context/ThemeContext';
import { Tooltip } from '../ui/Tooltip';

export const Sidebar = ({ isMobileOpen, setIsMobileOpen, isCollapsed }) => {
  const { isDark, toggleTheme } = useContext(ThemeContext);

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Tasks', icon: CheckSquare, path: '/tasks' },
    { name: 'Analytics', icon: BarChart2, path: '/analytics' },
  ];

  const sidebarContent = (
    <div className={clsx("h-full flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300", isCollapsed ? "w-16" : "w-60")}>
      {/* Header */}
      <div className="h-16 flex items-center justify-center border-b border-gray-200 dark:border-gray-800 px-4">
        {isCollapsed ? (
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white shadow-lg">
            TM
          </div>
        ) : (
          <div className="w-full flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white shadow-lg">
              TM
            </div>
            <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">TaskMind</span>
          </div>
        )}
      </div>

      {/* Nav Links */}
      <div className="flex-1 py-6 px-3 space-y-2 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const Icon = item.icon;
          const linkContent = (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsMobileOpen?.(false)}
              className={({ isActive }) => clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100"
              )}
            >
              {({ isActive }) => (
                <>
                  {isActive && !isCollapsed && (
                    <motion.div layoutId="activeNav" className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                  )}
                  {isActive && isCollapsed && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1/2 w-1 bg-primary rounded-r-full" />
                  )}
                  <Icon size={20} className={clsx(isActive ? "text-primary" : "opacity-80 group-hover:opacity-100")} />
                  {!isCollapsed && <span className="font-medium text-sm">{item.name}</span>}
                </>
              )}
            </NavLink>
          );

          return isCollapsed ? (
            <Tooltip key={item.name} content={item.name}>
              {linkContent}
            </Tooltip>
          ) : linkContent;
        })}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-800 flex flex-col gap-3">
        {/* User profile */}
        <div className={clsx("flex items-center gap-3", isCollapsed && "justify-center")}>
          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center flex-shrink-0">
            <User size={16} className="text-primary" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-sm font-medium truncate">Dev Team</span>
              <span className="text-xs text-gray-500 truncate">Pro Plan</span>
            </div>
          )}
        </div>

        {/* Theme Toggle & Version */}
        <div className={clsx("flex items-center", isCollapsed ? "justify-center flex-col gap-3" : "justify-between")}>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {!isCollapsed && <span className="text-xs font-mono text-gray-400">v1.0</span>}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:block h-full z-20">
        {sidebarContent}
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden fixed inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="md:hidden fixed inset-y-0 left-0 z-50 shadow-2xl"
            >
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
