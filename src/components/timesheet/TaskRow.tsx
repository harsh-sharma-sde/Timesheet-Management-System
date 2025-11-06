"use client";

import { useState } from 'react';
import { MoreVertical } from 'lucide-react';
import { Task } from '@/types/timesheet';
import { Button } from '@/components/ui/Button';

interface TaskRowProps {
  task: Task;
  onTaskUpdated: () => void;
}

export function TaskRow({ task, onTaskUpdated }: TaskRowProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/timesheets/${task.weekId}/tasks/${task.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        onTaskUpdated();
      } else {
        console.error('Failed to delete task');
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    } finally {
      setIsDeleting(false);
      setIsMenuOpen(false);
    }
  };

  const handleEdit = () => {
    // TODO: Implement edit functionality
    console.log('Edit task:', task.id);
    setIsMenuOpen(false);
  };

  return (
    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-white">
      <span className="text-gray-700 flex-1">{task.description}</span>
      <div className="flex items-center gap-4">
        <span className="text-gray-500 text-sm whitespace-nowrap">{task.hours} hrs</span>
        <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap">
          {task.project}
        </span>
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            disabled={isDeleting}
            className="w-8 h-8 p-0"
          >
            <MoreVertical size={16} />
          </Button>
          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg z-10 border">
              <button 
                onClick={handleEdit}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Edit
              </button>
              <button 
                onClick={handleDelete}
                disabled={isDeleting}
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 disabled:opacity-50"
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}