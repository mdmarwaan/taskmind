// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/ui/Button.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const Button = ({ children, variant = 'primary', className, onClick, ...props }) => {
  const baseClasses = "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-indigo-600 focus:ring-primary shadow-lg shadow-primary/30",
    secondary: "bg-secondary text-white hover:bg-purple-600 focus:ring-secondary shadow-lg shadow-secondary/30",
    outline: "border-2 border-primary text-primary hover:bg-primary/10 focus:ring-primary",
    ghost: "text-gray-400 hover:text-white hover:bg-white/10",
    danger: "bg-danger text-white hover:bg-red-600 focus:ring-danger"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(baseClasses, variants[variant], sizes[props.size || 'md'], className)}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};
