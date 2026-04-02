// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/store/initialState.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import { v4 as uuidv4 } from 'uuid';
import { addDays, subDays } from 'date-fns';

const now = new Date();

export const initialState = [
  {
    id: uuidv4(),
    title: 'Fix payment gateway timeout issue',
    description: 'Stripe webhook sometimes times out under heavy load. Needs retry logic.',
    priority: 'critical',
    status: 'in-progress',
    column: 'in-progress',
    dueDate: addDays(now, 0).toISOString(),
    estimatedMinutes: 120,
    tags: ['backend', 'bug'],
    createdAt: subDays(now, 2).toISOString(),
    completedAt: null,
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'Design new marketing landing page',
    description: 'Framer motion animations for the hero section.',
    priority: 'high',
    status: 'todo',
    column: 'todo',
    dueDate: addDays(now, 2).toISOString(),
    estimatedMinutes: 240,
    tags: ['design', 'frontend'],
    createdAt: subDays(now, 1).toISOString(),
    completedAt: null,
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'Update React to v18',
    description: 'Check library compatibilities and migrate concurrent rendering.',
    priority: 'medium',
    status: 'review',
    column: 'review',
    dueDate: subDays(now, 1).toISOString(),
    estimatedMinutes: 60,
    tags: ['frontend', 'maintenance'],
    createdAt: subDays(now, 5).toISOString(),
    completedAt: null,
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'User research calls for Q3 roadmap',
    description: 'Talk to 5 enterprise customers.',
    priority: 'medium',
    status: 'todo',
    column: 'todo',
    dueDate: addDays(now, 4).toISOString(),
    estimatedMinutes: 300,
    tags: ['research', 'meeting'],
    createdAt: subDays(now, 1).toISOString(),
    completedAt: null,
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'Implement Dark Mode toggle',
    description: 'Use Tailwind class strategy.',
    priority: 'low',
    status: 'done',
    column: 'done',
    dueDate: subDays(now, 2).toISOString(),
    estimatedMinutes: 45,
    tags: ['frontend', 'feature'],
    createdAt: subDays(now, 10).toISOString(),
    completedAt: subDays(now, 1).toISOString(),
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'Weekly sync with engineering',
    description: 'Review sprint velocity.',
    priority: 'medium',
    status: 'todo',
    column: 'todo',
    dueDate: addDays(now, 1).toISOString(),
    estimatedMinutes: 30,
    tags: ['meeting'],
    createdAt: now.toISOString(),
    completedAt: null,
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'Optimize Postgres indexing',
    description: 'Slow queries on the users table.',
    priority: 'high',
    status: 'todo',
    column: 'todo',
    dueDate: subDays(now, 2).toISOString(), // Overdue
    estimatedMinutes: 90,
    tags: ['backend', 'performance'],
    createdAt: subDays(now, 4).toISOString(),
    completedAt: null,
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'Write docs for public API setup',
    description: 'Swagger and Readme updates.',
    priority: 'low',
    status: 'todo',
    column: 'todo',
    dueDate: addDays(now, 7).toISOString(),
    estimatedMinutes: 180,
    tags: ['frontend', 'backend'], // Shared tags test
    createdAt: now.toISOString(),
    completedAt: null,
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'Fix navbar mobile layout',
    description: 'Overflowing when 5+ links are present.',
    priority: 'high',
    status: 'todo',
    column: 'todo',
    dueDate: addDays(now, 0).toISOString(),
    estimatedMinutes: 15, // quick win
    tags: ['frontend', 'bug'],
    createdAt: subDays(now, 1).toISOString(),
    completedAt: null,
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'Clear out Jira backlog',
    description: 'Close stale items over 6 months old.',
    priority: 'low',
    status: 'in-progress',
    column: 'in-progress',
    dueDate: addDays(now, 14).toISOString(),
    estimatedMinutes: 120,
    tags: ['maintenance'],
    createdAt: subDays(now, 2).toISOString(),
    completedAt: null,
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'Deploy v1.4.0 to staging',
    description: 'Check regression tests.',
    priority: 'critical',
    status: 'review',
    column: 'review',
    dueDate: addDays(now, 0).toISOString(),
    estimatedMinutes: 60,
    tags: ['backend', 'feature'],
    createdAt: subDays(now, 1).toISOString(),
    completedAt: null,
    aiScore: 0
  },
  {
    id: uuidv4(),
    title: 'Onboard new QA engineer',
    description: 'Show them test cases.',
    priority: 'medium',
    status: 'todo',
    column: 'todo',
    dueDate: addDays(now, 3).toISOString(),
    estimatedMinutes: 60,
    tags: ['meeting'],
    createdAt: now.toISOString(),
    completedAt: null,
    aiScore: 0
  }
];
