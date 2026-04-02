// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/tasks/TaskPriorityBadge.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { PRIORITY_COLORS } from '../../utils/constants';
import clsx from 'clsx';

export const TaskPriorityBadge = ({ priority }) => {
  return (
    <div className="flex items-center gap-1.5">
      <div className={clsx("w-2 h-2 rounded-full", PRIORITY_COLORS[priority].split(' ')[0])} />
      <span className="text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400">
        {priority}
      </span>
    </div>
  );
};
