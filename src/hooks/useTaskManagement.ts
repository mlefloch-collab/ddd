import { useState, useCallback } from 'react';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Not Started' | 'In Progress' | 'Pending' | 'Completed';
  assignee: string;
  dueDate: string;
  opportunity: string;
  category: string;
  completed: boolean;
  createdFrom?: string;
  opportunityName?: string;
}

// Mock initial tasks
const INITIAL_TASKS: Task[] = [
  {
    id: 'TSK-001',
    title: 'Complete Investment Memo for TechCorp',
    description: 'Finalize investment memo with updated financial projections',
    priority: 'High',
    status: 'In Progress',
    assignee: 'Sarah Chen',
    dueDate: '2025-01-22',
    opportunity: 'OP-2025-001',
    category: 'Investment Analysis',
    completed: false
  },
  {
    id: 'TSK-002',
    title: 'Legal Due Diligence Review',
    description: 'Review legal DD findings and prepare summary',
    priority: 'Medium',
    status: 'Pending',
    assignee: 'David Kim',
    dueDate: '2025-01-25',
    opportunity: 'OP-2025-002',
    category: 'Legal',
    completed: false
  },
  {
    id: 'TSK-003',
    title: 'IC Presentation Preparation',
    description: 'Prepare slides for Investment Committee meeting',
    priority: 'High',
    status: 'Not Started',
    assignee: 'Lisa Wang',
    dueDate: '2025-01-24',
    opportunity: 'OP-2025-003',
    category: 'IC Preparation',
    completed: false
  }
];

export const useTaskManagement = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const addTask = useCallback((newTask: Omit<Task, 'id'>) => {
    const task: Task = {
      ...newTask,
      id: `TSK-${Date.now()}`
    };
    setTasks(prev => [task, ...prev]);
    return task;
  }, []);

  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  }, []);

  const completeTask = useCallback((taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, completed: true, status: 'Completed' }
        : task
    ));
  }, []);

  const getTasksByOpportunity = useCallback((opportunityId: string) => {
    return tasks.filter(task => task.opportunity === opportunityId);
  }, [tasks]);

  const getTaskStats = useCallback(() => {
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.completed).length,
      inProgress: tasks.filter(t => t.status === 'In Progress').length,
      overdue: tasks.filter(t => new Date(t.dueDate) < new Date() && !t.completed).length
    };
  }, [tasks]);

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    getTasksByOpportunity,
    getTaskStats
  };
};