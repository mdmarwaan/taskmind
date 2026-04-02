// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/ui/Spinner.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import clsx from 'clsx';
import { Loader2 } from 'lucide-react';

export const Spinner = ({ size = 'md', className }) => {
  const sizes = {
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48
  };
  return (
    <Loader2 
      size={sizes[size]} 
      className={clsx("animate-spin text-primary", className)} 
    />
  );
};
