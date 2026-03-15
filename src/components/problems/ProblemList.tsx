import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Problem } from '../../types';
import { ProblemCard } from './ProblemCard';
import { ProblemForm } from './ProblemForm';
import { ProblemDetail } from './ProblemDetail';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useProblemStore } from '../../store/problemStore';
import { Plus, Search, Filter } from 'lucide-react';

export const ProblemList: React.FC = () => {
  const { problems, addProblem, updateProblem, deleteProblem } = useProblemStore();
  const [isCreating, setIsCreating] = useState(false);
  const [editingProblem, setEditingProblem] = useState<Problem | null>(null);
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');

  const rootProblems = problems.filter((p) => !p.parentId);

  const filtered = rootProblems.filter((p) => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || p.status === filterStatus;
    const matchPriority = filterPriority === 'all' || p.priority === filterPriority;
    return matchSearch && matchStatus && matchPriority;
  });

  const handleCreate = (data: Parameters<typeof addProblem>[0]) => {
    addProblem(data);
    setIsCreating(false);
  };

  const handleEdit = (data: Parameters<typeof addProblem>[0]) => {
    if (!editingProblem) return;
    updateProblem(editingProblem.id, data);
    setEditingProblem(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this problem and all its milestones?')) {
      deleteProblem(id);
    }
  };

  const selectClass =
    'px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Problems</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{problems.length} total problems</p>
        </div>
        <Button variant="primary" icon={<Plus size={16} />} onClick={() => setIsCreating(true)}>
          New Problem
        </Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search problems..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={14} className="text-gray-400" />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={selectClass}>
            <option value="all">All Status</option>
            <option value="in_progress">In Progress</option>
            <option value="paused">Paused</option>
            <option value="resolved">Resolved</option>
          </select>
          <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className={selectClass}>
            <option value="all">All Priority</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
          <p className="text-4xl mb-3">📋</p>
          <p className="text-gray-500 dark:text-gray-400 font-medium">No problems found</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
            {problems.length === 0 ? 'Create your first problem to get started' : 'Try adjusting filters'}
          </p>
        </div>
      ) : (
        <AnimatePresence>
          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((problem) => (
              <ProblemCard
                key={problem.id}
                problem={problem}
                onClick={() => setSelectedProblem(problem)}
                onEdit={() => setEditingProblem(problem)}
                onDelete={() => handleDelete(problem.id)}
              />
            ))}
          </div>
        </AnimatePresence>
      )}

      <Modal isOpen={isCreating} onClose={() => setIsCreating(false)} title="New Problem" size="md">
        <ProblemForm
          onSubmit={handleCreate}
          onCancel={() => setIsCreating(false)}
          parentProblems={problems.map((p) => ({ id: p.id, title: p.title }))}
        />
      </Modal>

      <Modal
        isOpen={!!editingProblem}
        onClose={() => setEditingProblem(null)}
        title="Edit Problem"
        size="md"
      >
        {editingProblem && (
          <ProblemForm
            onSubmit={handleEdit}
            onCancel={() => setEditingProblem(null)}
            initialValues={editingProblem}
            parentProblems={problems
              .filter((p) => p.id !== editingProblem.id)
              .map((p) => ({ id: p.id, title: p.title }))}
          />
        )}
      </Modal>

      <Modal
        isOpen={!!selectedProblem}
        onClose={() => setSelectedProblem(null)}
        title={selectedProblem?.title || ''}
        size="xl"
      >
        {selectedProblem && (
          <ProblemDetail
            problem={selectedProblem}
          />
        )}
      </Modal>
    </div>
  );
};
