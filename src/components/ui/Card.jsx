// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/ui/Card.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const Card = ({ children, className, hoverable = false, ...props }) => {
  return (
    <motion.div
      {...(hoverable ? { whileHover: { scale: 1.02 }, transition: { duration: 0.2 } } : {})}
      className={clsx("glass-light dark:glass p-4 rounded-2xl", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};
