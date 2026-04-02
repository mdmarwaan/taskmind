// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/components/tasks/TaskList.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { TaskCard } from './TaskCard';
import { STATUSES } from '../../utils/constants';
import { Card } from '../ui/Card';
import { useTasks } from '../../hooks/useTasks';

export const TaskList = ({ tasks, view, onEditTask }) => {
  const { dispatch } = useTasks();

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    if (view === 'kanban') {
      const task = tasks.find(t => t.id === draggableId);
      if (task && task.status !== destination.droppableId) {
        dispatch({
          type: 'MOVE_TASK_COLUMN',
          payload: { id: task.id, column: destination.droppableId }
        });
      }
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-40 h-40 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
          <span className="text-6xl">👻</span>
        </div>
        <h3 className="text-xl font-bold mb-2">No tasks found</h3>
        <p className="text-gray-500">Try adjusting your filters or add a new task.</p>
      </div>
    );
  }

  if (view === 'list') {
    return (
      <div className="space-y-3 pb-24">
        <AnimatePresence mode="popLayout">
          {tasks.map((task, index) => (
            <motion.div
              layout
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -50, transition: { duration: 0.2 } }}
              transition={{ delay: index * 0.05 }}
            >
              <TaskCard task={task} onEdit={onEditTask} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    );
  }

  // Kanban View
  const columns = [
    { id: STATUSES.TODO, title: 'To Do' },
    { id: STATUSES.IN_PROGRESS, title: 'In Progress' },
    { id: STATUSES.REVIEW, title: 'Review' },
    { id: STATUSES.DONE, title: 'Done' }
  ];

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-8 h-full min-h-[500px] snap-x">
        {columns.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id);
          
          return (
            <div key={col.id} className="min-w-[300px] w-80 flex flex-col snap-center">
              <div className="flex items-center justify-between mb-4 px-2">
                <h3 className="font-semibold text-gray-700 dark:text-gray-200">{col.title}</h3>
                <span className="bg-gray-200 dark:bg-gray-800 text-xs font-bold px-2 py-1 rounded-full">
                  {colTasks.length}
                </span>
              </div>
              
              <Droppable droppableId={col.id}>
                {(provided, snapshot) => (
                  <Card 
                    className="flex-1 p-3 bg-gray-100/50 dark:bg-gray-900/50 flex flex-col gap-3 min-h-[150px]"
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                  >
                    {colTasks.map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={provided.draggableProps.style}
                          >
                            <TaskCard 
                              task={task} 
                              onEdit={onEditTask} 
                              isDragOverlay={snapshot.isDragging}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                    
                    {colTasks.length === 0 && !snapshot.isDraggingOver && (
                      <div className="h-24 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-400 text-sm">
                        Drop tasks here
                      </div>
                    )}
                  </Card>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
};
