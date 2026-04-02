// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/utils/dateHelpers.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { isToday, isTomorrow, isThisWeek, isPast, format, differenceInDays } from 'date-fns';

export const getDueDateCategory = (dateString) => {
  if (!dateString) return 'later';
  const date = new Date(dateString);
  
  if (isPast(date) && !isToday(date)) return 'overdue';
  if (isToday(date)) return 'today';
  if (isTomorrow(date)) return 'tomorrow';
  if (isThisWeek(date)) return 'this-week';
  return 'later';
};

export const formatDueDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return format(date, 'MMM d, yyyy h:mm a');
};

export const getDaysOverdue = (dateString) => {
  if (!dateString) return 0;
  const date = new Date(dateString);
  if (isPast(date) && !isToday(date)) {
    return differenceInDays(new Date(), date);
  }
  return 0;
};
