// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/utils/priorityHelpers.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { PRIORITIES } from './constants';

export const getPriorityWeight = (priority) => {
  switch (priority) {
    case PRIORITIES.CRITICAL: return 1.0;
    case PRIORITIES.HIGH: return 0.75;
    case PRIORITIES.MEDIUM: return 0.5;
    case PRIORITIES.LOW: return 0.25;
    default: return 0;
  }
};

export const getPriorityRank = (priority) => {
   switch (priority) {
    case PRIORITIES.CRITICAL: return 4;
    case PRIORITIES.HIGH: return 3;
    case PRIORITIES.MEDIUM: return 2;
    case PRIORITIES.LOW: return 1;
    default: return 0;
  }
};
