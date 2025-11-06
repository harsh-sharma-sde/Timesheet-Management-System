"use client";

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (taskData: {
    project: string;
    workType: string;
    description: string;
    hours: number;
    date: string;
  }) => void;
  date: string;
}

const projects = [
  { value: 'project-name', label: 'Project Name' },
  { value: 'website-redesign', label: 'Website Redesign' },
  { value: 'mobile-app', label: 'Mobile App' },
  { value: 'api-development', label: 'API Development' },
  { value: 'database-migration', label: 'Database Migration' }
];

const workTypes = [
  { value: 'bug-fixes', label: 'Bug fixes' },
  { value: 'feature-development', label: 'Feature Development' },
  { value: 'code-review', label: 'Code Review' },
  { value: 'testing', label: 'Testing' },
  { value: 'documentation', label: 'Documentation' },
  { value: 'meeting', label: 'Meeting' }
];

export function AddTaskModal({ isOpen, onClose, onSubmit, date }: AddTaskModalProps) {
  const [project, setProject] = useState('');
  const [workType, setWorkType] = useState('');
  const [description, setDescription] = useState('');
  const [hours, setHours] = useState(8);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !workType || !description) return;
    
    onSubmit({
      project,
      workType,
      description,
      hours,
      date
    });
    
    // Reset form
    setProject('');
    setWorkType('');
    setDescription('');
    setHours(8);
    onClose();
  };

  const incrementHours = () => setHours(prev => Math.min(prev + 1, 24));
  const decrementHours = () => setHours(prev => Math.max(prev - 1, 0));

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Entry">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Select
          label="Select Project"
          placeholder="Project Name"
          options={projects}
          value={project}
          onChange={(e) => setProject(e.target.value)}
          required
        />

        <Select
          label="Type of Work"
          placeholder="Bug fixes"
          options={workTypes}
          value={workType}
          onChange={(e) => setWorkType(e.target.value)}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Task description <span className="text-red-500">*</span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write text here ..."
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            required
          />
          <p className="text-xs text-gray-500 mt-1">A note for extra info</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Hours <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center space-x-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={decrementHours}
              className="w-8 h-8 p-0"
            >
              <Minus size={16} />
            </Button>
            <Input
              type="number"
              value={hours}
              onChange={(e) => setHours(Math.max(0, Math.min(24, parseInt(e.target.value) || 0)))}
              className="w-16 text-center"
              min="0"
              max="24"
            />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={incrementHours}
              className="w-8 h-8 p-0"
            >
              <Plus size={16} />
            </Button>
          </div>
        </div>

        <div className="flex space-x-3 pt-4">
          <Button
            type="submit"
            disabled={!project || !workType || !description}
            className="flex-1"
          >
            Add entry
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}