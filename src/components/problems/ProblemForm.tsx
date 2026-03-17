import React, { useState } from 'react';
import { Button } from '../common/Button';
import { Priority, ProblemStatus } from '../../types';

interface ProblemFormProps {
  onSubmit: (data: {
    title: string;
    description: string;
    priority: Priority;
    category: string;
    status: ProblemStatus;
    targetDate?: string;
    tags: string[];
    parentId?: string;
  }) => void;
  onCancel: () => void;
  initialValues?: Partial<{
    title: string;
    description: string;
    priority: Priority;
    category: string;
    status: ProblemStatus;
    targetDate: string;
    tags: string[];
    parentId: string;
  }>;
  parentProblems?: { id: string; title: string }[];
}

export const ProblemForm: React.FC<ProblemFormProps> = ({
  onSubmit,
  onCancel,
  initialValues,
  parentProblems,
}) => {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [priority, setPriority] = useState<Priority>(initialValues?.priority || 'medium');
  const [category, setCategory] = useState(initialValues?.category || '');
  const [status, setStatus] = useState<ProblemStatus>(initialValues?.status || 'in_progress');
  const [targetDate, setTargetDate] = useState(initialValues?.targetDate || '');
  const [tagsInput, setTagsInput] = useState((initialValues?.tags || []).join(', '));
  const [parentId, setParentId] = useState(initialValues?.parentId || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      category: category.trim(),
      status,
      targetDate: targetDate || undefined,
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
      parentId: parentId || undefined,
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
          placeholder="Problem title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          className={`${inputClass} resize-none h-24`}
          placeholder="Describe the problem..."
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
          <label className={labelClass}>Status</label>
          <select
            className={inputClass}
            value={status}
            onChange={(e) => setStatus(e.target.value as ProblemStatus)}
          >
            <option value="in_progress">In Progress</option>
            <option value="paused">Paused</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Category</label>
          <input
            className={inputClass}
            placeholder="e.g. Technical, Personal"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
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
        <label className={labelClass}>Tags (comma-separated)</label>
        <input
          className={inputClass}
          placeholder="react, typescript, bug"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
        />
      </div>

      {parentProblems && parentProblems.length > 0 && (
        <div>
          <label className={labelClass}>Parent Problem (optional)</label>
          <select
            className={inputClass}
            value={parentId}
            onChange={(e) => setParentId(e.target.value)}
          >
            <option value="">None (top-level problem)</option>
            {parentProblems.map((p) => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <Button type="submit" variant="primary" className="flex-1">
          {initialValues?.title ? 'Save Changes' : 'Create Problem'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};
