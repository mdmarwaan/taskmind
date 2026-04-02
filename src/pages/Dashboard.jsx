// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/pages/Dashboard.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React, { useState } from 'react';
import { PageTransition } from '../components/layout/PageTransition';
import { Card } from '../components/ui/Card';
import { CheckSquare, AlertCircle, Zap, Clock, ChevronRight } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { AISuggestionsPanel } from '../components/ai/AISuggestionsPanel';
import { getDueDateCategory } from '../utils/dateHelpers';
import { sortByAIScore } from '../utils/aiEngine';
import { TaskPriorityBadge } from '../components/tasks/TaskPriorityBadge';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { v4 as uuidv4 } from 'uuid';
import { PRIORITIES } from '../utils/constants';

export const Dashboard = () => {
  const { tasks, dispatch } = useTasks();
  const navigate = useNavigate();
  const [quickAdd, setQuickAdd] = useState('');

  // Stats
  const activeTasks = tasks.filter(t => t.status !== 'done');
  const completedToday = tasks.filter(t => t.status === 'done' && t.completedAt && new Date(t.completedAt).toDateString() === new Date().toDateString()).length;
  const overdueCount = activeTasks.filter(t => getDueDateCategory(t.dueDate) === 'overdue').length;
  
  const avgAIScore = activeTasks.length > 0 
    ? Math.round(activeTasks.reduce((acc, t) => acc + t.aiScore, 0) / activeTasks.length)
    : 100;

  // AI Queue
  const aiQueue = sortByAIScore(activeTasks).slice(0, 5);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!quickAdd.trim()) return;
    dispatch({
      type: 'ADD_TASK',
      payload: {
        id: uuidv4(),
        title: quickAdd.trim(),
        description: '',
        priority: PRIORITIES.MEDIUM,
        status: 'todo',
        column: 'todo',
        dueDate: null,
        tags: [],
        aiScore: 0,
        createdAt: new Date().toISOString()
      }
    });
    setQuickAdd('');
  };

  const statCards = [
    { label: 'Active Tasks', value: activeTasks.length, icon: CheckSquare, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Done Today', value: completedToday, icon: Zap, color: 'text-success', bg: 'bg-success/10' },
    { label: 'Overdue', value: overdueCount, icon: AlertCircle, color: 'text-danger', bg: 'bg-danger/10' },
    { label: 'Avg AI Score', value: avgAIScore, icon: Clock, color: 'text-secondary', bg: 'bg-secondary/10' },
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto space-y-6 pb-12">
        
        {/* STATS ROW */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <Card key={i} className="flex items-center gap-4 relative overflow-hidden border-t-2" style={{ borderTopColor: 'currentColor', color: 'inherit' }}>
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <h4 className="text-xs text-gray-500 font-medium uppercase tracking-wider">{stat.label}</h4>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-0.5">{stat.value}</p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* QUICK ADD BAR */}
        <Card className="p-2 sm:p-2">
          <form onSubmit={handleQuickAdd} className="flex flex-col sm:flex-row items-center gap-2">
            <input 
              type="text" 
              value={quickAdd}
              onChange={(e) => setQuickAdd(e.target.value)}
              placeholder="Press Enter to quick add a task..." 
              className="flex-1 w-full bg-transparent border-none focus:ring-0 text-sm py-2 px-4 outline-none"
            />
            <Button type="submit" variant="primary" size="sm" className="w-full sm:w-auto shrink-0">
              Pick up next
            </Button>
          </form>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* MAIN COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* AI OPTIMIZED QUEUE */}
            <Card className="flex flex-col h-auto pt-5 pl-5 pr-5 pb-2">
              <div className="flex items-center justify-between mb-4 pr-1">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <span className="text-xl">🎯</span> AI-Optimized Queue
                </h3>
                <Button variant="ghost" size="sm" onClick={() => navigate('/tasks')} className="text-xs">
                  View All <ChevronRight size={14} />
                </Button>
              </div>
              
              <div className="flex overflow-x-auto snap-x scrollbar-hide pb-4 gap-4 -mx-1 px-1">
                {aiQueue.map((task) => (
                  <Card key={task.id} className="min-w-[280px] sm:min-w-[320px] snap-start flex-shrink-0 border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <TaskPriorityBadge priority={task.priority} />
                      <span className="text-xs font-bold text-success bg-success/10 px-2 py-0.5 rounded">
                        Score {task.aiScore}
                      </span>
                    </div>
                    <h4 className="font-medium text-sm line-clamp-1 mb-3">{task.title}</h4>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock size={12} /> {task.estimatedMinutes ? `${task.estimatedMinutes}m` : '--'}
                      </span>
                      <Button size="sm" variant="outline" className="text-xs py-1 px-3" onClick={() => navigate('/tasks')}>
                        Start
                      </Button>
                    </div>
                  </Card>
                ))}
                {aiQueue.length === 0 && (
                   <p className="text-sm text-gray-500 py-4">No active tasks. Add one to get started!</p>
                )}
              </div>
            </Card>

            {/* TIMELINE */}
            <Card className="flex flex-col min-h-[300px]">
              <h3 className="font-semibold text-lg mb-4">Upcoming Deadlines</h3>
              <div className="space-y-4">
                {/* Simplified view of upcoming tasks */}
                {activeTasks.filter(t => t.dueDate).sort((a,b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 4).map(task => {
                  const cat = getDueDateCategory(task.dueDate);
                  let color = 'bg-gray-400';
                  if (cat === 'overdue' || cat === 'today') color = 'bg-danger';
                  else if (cat === 'tomorrow') color = 'bg-warning';
                  else if (cat === 'this-week') color = 'bg-success';

                  return (
                    <div key={task.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-3 h-3 rounded-full ${color} mt-1`} />
                        <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-800 my-1" />
                      </div>
                      <div className="pb-4">
                        <p className="font-medium text-sm">{task.title}</p>
                        <p className="text-xs text-gray-500">{new Date(task.dueDate).toLocaleString([], {month:'short', day:'numeric', hour:'numeric', minute:'2-digit'})}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* SIDEBAR COLUMN */}
          <div className="space-y-6">
            <div className="h-[400px]">
              <AISuggestionsPanel onActionClick={() => navigate('/tasks')} />
            </div>
            
            {/* MINI CHARTS */}
            <Card className="h-40 relative overflow-hidden flex flex-col justify-between group">
              <div className="flex justify-between items-start mb-2 relative z-10">
                <span className="text-sm font-medium">Activity Pulse</span>
                <Zap size={16} className="text-primary" />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[10, 25, 15, 30, 45, 20, 50].map((v,i)=>({v, i}))} margin={{top:0, right:0, left:0, bottom:0}}>
                    <Line type="monotone" dataKey="v" stroke="#6366f1" strokeWidth={3} dot={false} animationDuration={2000} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </PageTransition>
  );
};
