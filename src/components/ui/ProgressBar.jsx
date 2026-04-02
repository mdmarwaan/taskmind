// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/ui/ProgressBar.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const ProgressBar = ({ progress, className, colorClass = "bg-primary" }) => {
  return (
    <div className={clsx("w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden", className)}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={clsx("h-full rounded-full", colorClass)}
      />
    </div>
  );
};
