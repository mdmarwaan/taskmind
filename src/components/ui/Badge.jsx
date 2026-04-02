// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/ui/Badge.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import clsx from 'clsx';

export const Badge = ({ children, variant = 'default', className }) => {
  const variants = {
    default: 'bg-white/10 text-gray-200',
    primary: 'bg-primary/20 text-indigo-300 border border-primary/30',
    success: 'bg-success/20 text-emerald-300 border border-success/30',
    warning: 'bg-warning/20 text-amber-300 border border-warning/30',
    danger: 'bg-danger/20 text-rose-300 border border-danger/30',
  };

  return (
    <span className={clsx("inline-flex items-center px-2 py-0.5 rounded text-xs font-medium", variants[variant], className)}>
      {children}
    </span>
  );
};
