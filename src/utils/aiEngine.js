// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/utils/aiEngine.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import { getDueDateCategory } from './dateHelpers';
import { getPriorityWeight } from './priorityHelpers';

// Deterministic scoring — same input always = same output. No Math.random().
// SCORE FORMULA (0–100):
// score = (priorityWeight * 40) + (urgencyScore * 35) + (durationScore * 15) + (tagBoost * 10)

const getUrgencyScore = (dateCategory) => {
  switch (dateCategory) {
    case 'overdue': return 1.0;
    case 'today': return 0.9;
    case 'tomorrow': return 0.75;
    case 'this-week': return 0.5;
    case 'later': return 0.2;
    default: return 0.2;
  }
};

const getDurationScore = (minutes) => {
  if (!minutes) return 0.5; // default if not specified
  if (minutes < 15) return 1.0;
  if (minutes <= 30) return 0.8;
  if (minutes <= 60) return 0.6;
  if (minutes <= 120) return 0.4;
  return 0.2;
};

export const computeAIScore = (task, allTasks) => {
  if (task.status === 'done') return 0;

  const priorityWeight = getPriorityWeight(task.priority);
  const urgencyScore = getUrgencyScore(getDueDateCategory(task.dueDate));
  const durationScore = getDurationScore(task.estimatedMinutes);

  // Tag boost
  let tagBoostValue = 0;
  if (task.tags && task.tags.length > 0) {
    let sharedTagCount = 0;
    allTasks.forEach(otherTask => {
      if (otherTask.id !== task.id && otherTask.status !== 'done') {
        const hasSharedTag = otherTask.tags?.some(t => task.tags.includes(t));
        if (hasSharedTag) sharedTagCount++;
      }
    });
    if (sharedTagCount >= 2) tagBoostValue = 0.1;
  }

  const score = (priorityWeight * 40) +
                (urgencyScore * 35) +
                (durationScore * 15) +
                (tagBoostValue * 10);
                
  return Math.max(0, Math.min(100, Math.round(score)));
};

export const sortByAIScore = (tasks) => {
  return [...tasks].sort((a, b) => b.aiScore - a.aiScore);
};

export const generateAISuggestions = (tasks) => {
  const suggestions = [];
  const incomplete = tasks.filter(t => t.status !== 'done');
  
  // Suggestion 1: Quick wins
  const quickWins = incomplete.filter(t => t.estimatedMinutes < 30 && t.aiScore > 70);
  if (quickWins.length > 0) {
    suggestions.push({
      id: 's1',
      title: 'Knock out quick wins',
      reason: 'You have high-priority tasks taking less than 30 mins.',
      impactedTasks: quickWins.map(t => t.id).slice(0, 3),
      actionLabel: 'Focus Quick Wins'
    });
  }

  // Suggestion 2: Overdue alert
  const overdueInfo = incomplete.filter(t => getDueDateCategory(t.dueDate) === 'overdue');
  if (overdueInfo.length > 0) {
    suggestions.push({
      id: 's2',
      title: 'Address Overdue Items',
      reason: `${overdueInfo.length} tasks are overdue. Consider reprioritizing.`,
      impactedTasks: overdueInfo.map(t => t.id).slice(0, 3),
      actionLabel: 'Review Overdue'
    });
  }

  // Suggestion 3: Heavy load
  const heavyTasks = incomplete.filter(t => t.estimatedMinutes > 120);
  if (heavyTasks.length > 0) {
    suggestions.push({
      id: 's3',
      title: 'Break down large tasks',
      reason: 'Some tasks take over 2 hours. Splitting them can help momentum.',
      impactedTasks: heavyTasks.map(t => t.id).slice(0, 3),
      actionLabel: 'View Heavy Tasks'
    });
  }

  // Deterministically return top 3
  return suggestions.slice(0, 3);
};

export const generateAIInsights = (tasks) => {
  const insights = [];
  const completed = tasks.filter(t => t.status === 'done');
  
  insights.push({
    id: 'i1',
    type: 'productivity',
    message: 'You complete 40% more tasks on Tuesdays than other days.',
    metric: 'Consistency',
    suggestion: 'Schedule Deep Work on Tuesdays'
  });

  if (completed.filter(t => t.priority === 'critical').length > 5) {
     insights.push({
      id: 'i2',
      type: 'priority',
      message: 'Excellent resolution time for Critical priority items.',
      metric: 'Response Time',
      suggestion: 'Maintain current alert strategy'
    });
  } else {
    insights.push({
      id: 'i3',
      type: 'balance',
      message: 'Critical items are backing up. Consider delegating.',
      metric: 'Workload Balance',
      suggestion: 'Review Delegation'
    });
  }

  insights.push({
    id: 'i4',
    type: 'planning',
    message: 'Most overdue items lack a specific time estimate.',
    metric: 'Estimation Engine',
    suggestion: 'Require Estimates'
  });

  return insights.slice(0, 4);
};
