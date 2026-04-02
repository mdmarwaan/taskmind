// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/tasks/TaskCard.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Edit2, Trash2, CheckCircle2, Circle } from 'lucide-react';
import clsx from 'clsx';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { TaskPriorityBadge } from './TaskPriorityBadge';
import { formatDueDate, getDueDateCategory } from '../../utils/dateHelpers';
import { useTasks } from '../../hooks/useTasks';

export const TaskCard = ({ task, onEdit, isDragOverlay }) => {
  const { dispatch } = useTasks();
  const isDone = task.status === 'done';
  const dateCategory = getDueDateCategory(task.dueDate);
  const isOverdue = !isDone && dateCategory === 'overdue';

  const toggleComplete = () => {
    dispatch({ type: 'TOGGLE_COMPLETE', payload: task.id });
  };

  const handleDelete = () => {
    dispatch({ type: 'DELETE_TASK', payload: task.id });
  };

  return (
    <Card 
      className={clsx(
        "relative group",
        isDone && "opacity-60",
        isOverdue && "border-l-4 border-l-danger",
        isDragOverlay && "rotate-2 scale-105 shadow-2xl cursor-grabbing"
      )}
      hoverable={!isDragOverlay}
    >
      <div className="flex items-start gap-3">
        <button 
          onClick={toggleComplete}
          className="mt-1 text-gray-400 hover:text-success transition-colors flex-shrink-0"
        >
          {isDone ? <CheckCircle2 className="text-success" /> : <Circle />}
        </button>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className={clsx(
              "font-medium text-gray-900 dark:text-white truncate",
              isDone && "line-through text-gray-500"
            )}>
              {task.title}
            </h3>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button onClick={() => onEdit(task)} className="p-1 text-gray-400 hover:text-primary transition-colors">
                <Edit2 size={16} />
              </button>
              <button onClick={handleDelete} className="p-1 text-gray-400 hover:text-danger transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          {!isDone && task.description && (
            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs">
            <TaskPriorityBadge priority={task.priority} />
            
            {task.dueDate && (
              <div className={clsx(
                "flex items-center gap-1.5",
                isOverdue ? "text-danger" : "text-gray-500 dark:text-gray-400"
              )}>
                <Clock size={14} />
                <span>{formatDueDate(task.dueDate)}</span>
              </div>
            )}
            
            <div className="flex items-center gap-1.5 font-medium">
               <span className="text-primary">✨ AI Score:</span>
               <span className={clsx(
                 task.aiScore > 80 ? "text-success" : 
                 task.aiScore > 50 ? "text-warning" : "text-gray-500"
               )}>{task.aiScore}</span>
            </div>

            {task.tags && task.tags.length > 0 && (
              <div className="flex gap-1 overflow-hidden ml-auto">
                {task.tags.map(tag => (
                  <Badge key={tag} variant="default">{tag}</Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};
