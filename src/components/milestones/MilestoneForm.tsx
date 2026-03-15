import React, { useState } from 'react';
import { Button } from '../common/Button';
import { Priority } from '../../types';

interface MilestoneFormProps {
  onSubmit: (data: {
    title: string;
    description: string;
    priority: Priority;
    weight: number;
    targetDate?: string;
  }) => void;
  onCancel: () => void;
  initialValues?: Partial<{
    title: string;
    description: string;
    priority: Priority;
    weight: number;
    targetDate: string;
  }>;
}

export const MilestoneForm: React.FC<MilestoneFormProps> = ({
  onSubmit,
  onCancel,
  initialValues,
}) => {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [priority, setPriority] = useState<Priority>(initialValues?.priority || 'medium');
  const [weight, setWeight] = useState(initialValues?.weight || 3);
  const [targetDate, setTargetDate] = useState(initialValues?.targetDate || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      weight,
      targetDate: targetDate || undefined,
    });
  };

  const inputClass =
    'w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm';
  const labelClass = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1';

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <div>
        <label className={labelClass}>Title *</label>
        <input
          className={inputClass}
          placeholder="Milestone title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          className={`${inputClass} resize-none h-20`}
          placeholder="Describe this milestone..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Priority</label>
          <select
            className={inputClass}
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Target Date</label>
          <input
            type="date"
            className={inputClass}
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>
          Difficulty / Weight: <span className="text-blue-500 font-bold">{weight}</span>/5
        </label>
        <input
          type="range"
          min={1}
          max={5}
          value={weight}
          onChange={(e) => setWeight(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>Easy (1)</span>
          <span>Medium (3)</span>
          <span>Hard (5)</span>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Points reward: {100 * weight} base pts (+ time & streak bonuses)
        </p>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" variant="primary" className="flex-1">
          {initialValues?.title ? 'Save Changes' : 'Add Milestone'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};
