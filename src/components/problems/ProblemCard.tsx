import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Problem } from '../../types';
import { Badge, priorityBadgeVariant, statusBadgeVariant } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { Button } from '../common/Button';
import { Edit, Trash2, Target, Calendar, Tag, ChevronRight } from 'lucide-react';

interface ProblemCardProps {
  problem: Problem;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  onClick,
  onEdit,
  onDelete,
}) => {
  const totalMilestones = problem.milestones.length;
  const completedMilestones = problem.milestones.filter((m) => m.status === 'completed').length;
  const progress = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

  const priorityColors = {
    low: 'border-l-green-400',
    medium: 'border-l-blue-400',
    high: 'border-l-yellow-400',
    critical: 'border-l-red-500',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ y: -2 }}
      className={`bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 border-l-4 ${priorityColors[problem.priority]} shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden`}
      onClick={onClick}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate">{problem.title}</h3>
            {problem.description && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{problem.description}</p>
            )}
          </div>
          <div className="flex items-center gap-1 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="sm" icon={<Edit size={14} />} onClick={onEdit} />
            <Button variant="ghost" size="sm" icon={<Trash2 size={14} />} onClick={onDelete} className="hover:text-red-500" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant={priorityBadgeVariant(problem.priority)}>{problem.priority}</Badge>
          <Badge variant={statusBadgeVariant(problem.status)}>
            {problem.status.replace('_', ' ')}
          </Badge>
          {problem.category && (
            <Badge variant="default">{problem.category}</Badge>
          )}
        </div>

        {totalMilestones > 0 && (
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
              <span className="flex items-center gap-1">
                <Target size={12} />
                {completedMilestones}/{totalMilestones} milestones
              </span>
              <span>{progress}%</span>
            </div>
            <ProgressBar
              value={progress}
              color={problem.status === 'resolved' ? 'green' : problem.priority === 'critical' ? 'red' : 'blue'}
              size="sm"
            />
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500">
          <div className="flex items-center gap-3">
            {problem.targetDate && (
              <span className="flex items-center gap-1">
                <Calendar size={11} />
                {format(new Date(problem.targetDate), 'MMM d, yyyy')}
              </span>
            )}
            {problem.tags.length > 0 && (
              <span className="flex items-center gap-1">
                <Tag size={11} />
                {problem.tags.slice(0, 2).join(', ')}
              </span>
            )}
          </div>
          <ChevronRight size={14} />
        </div>
      </div>
    </motion.div>
  );
};
