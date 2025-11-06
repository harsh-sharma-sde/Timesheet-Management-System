"use client";

import { useState } from 'react';
import { TaskRow } from './TaskRow';
import { AddTaskModal } from './AddTaskModal';
import { Task } from '@/types/timesheet';
import { formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

interface DailyTasksProps {
  date: string;
  tasks: Task[];
  weekId: string;
  onTaskAdded: () => void;
}

export function DailyTasks({ date, tasks, weekId, onTaskAdded }: DailyTasksProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddTask = async (taskData: {
    project: string;
    workType: string;
    description: string;
    hours: number;
    date: string;
  }) => {
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/timesheets/${weekId}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });

      if (response.ok) {
        onTaskAdded();
        setIsModalOpen(false);
      } else {
        console.error('Failed to add task');
      }
    } catch (error) {
      console.error('Error adding task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="font-bold text-gray-800 text-lg">{formatDate(date)}</h2>
      <div className="space-y-2">
        {tasks.map(task => (
          <TaskRow key={task.id} task={task} onTaskUpdated={onTaskAdded} />
        ))}
        <Button
          variant="ghost"
          onClick={() => setIsModalOpen(true)}
          disabled={isSubmitting}
          className="w-full justify-start p-3 border border-dashed border-gray-300 text-blue-600 hover:bg-blue-50"
        >
          + Add new task
        </Button>
      </div>

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddTask}
        date={date}
      />
    </div>
  );
}