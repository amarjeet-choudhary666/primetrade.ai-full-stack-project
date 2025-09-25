'use client';

import React, { useState } from 'react';
import { Task } from '@/lib/api';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { TaskForm } from './TaskForm';
import { api } from '@/lib/api';

interface TaskItemProps {
  task: Task;
  onTaskUpdated: (task: Task) => void;
  onTaskDeleted: (taskId: number) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onTaskUpdated,
  onTaskDeleted,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      const response = await api.updateTask(task.id, {
        completed: !task.completed,
      });
      onTaskUpdated(response.data);
    } catch (error) {
      console.error('Failed to update task:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    setLoading(true);
    try {
      await api.deleteTask(task.id);
      onTaskDeleted(task.id);
    } catch (error) {
      console.error('Failed to delete task:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskUpdated = (updatedTask: Task) => {
    onTaskUpdated(updatedTask);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <Card glass>
        <TaskForm
          task={task}
          onTaskCreated={handleTaskUpdated}
          onCancel={() => setIsEditing(false)}
        />
      </Card>
    );
  }

  return (
    <Card 
      className={`task-card ${loading ? 'opacity-50' : ''} ${task.completed ? 'bg-green-50/80' : ''}`}
      hover
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          <div className="relative">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggleComplete}
              disabled={loading}
              className="w-5 h-5 text-green-600 bg-white border-2 border-gray-300 rounded-full focus:ring-green-500 focus:ring-2 transition-all duration-300 hover:border-green-400"
            />
            {task.completed && (
              <svg className="absolute inset-0 w-5 h-5 text-green-600 pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          
          <div className="flex-1">
            <h3 className={`font-semibold text-lg transition-all duration-300 ${
              task.completed 
                ? 'line-through text-gray-500' 
                : 'text-gray-800 hover:text-blue-600'
            }`}>
              {task.title}
            </h3>
            
            {task.description && (
              <p className={`mt-2 text-sm transition-all duration-300 ${
                task.completed 
                  ? 'line-through text-gray-400' 
                  : 'text-gray-600'
              }`}>
                {task.description}
              </p>
            )}
            
            <div className="flex items-center mt-3 space-x-4">
              <div className="flex items-center text-xs text-gray-500">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {new Date(task.createdAt).toLocaleDateString()}
              </div>
              
              {task.completed && (
                <div className="flex items-center text-xs text-green-600">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Completed
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsEditing(true)}
            disabled={loading}
            className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            disabled={loading}
            className="hover:bg-red-50 hover:text-red-600 hover:border-red-200"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
};