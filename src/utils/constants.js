// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/utils/constants.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const PRIORITIES = {
  CRITICAL: 'critical',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
};

export const STATUSES = {
  TODO: 'todo',
  IN_PROGRESS: 'in-progress',
  REVIEW: 'review',
  DONE: 'done'
};

export const PRIORITY_COLORS = {
  [PRIORITIES.CRITICAL]: 'bg-danger text-white',
  [PRIORITIES.HIGH]: 'bg-warning text-white',
  [PRIORITIES.MEDIUM]: 'bg-secondary text-white',
  [PRIORITIES.LOW]: 'bg-success text-white'
};
