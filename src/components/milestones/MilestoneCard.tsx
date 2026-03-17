import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Milestone } from '../../types';
import { Badge, priorityBadgeVariant } from '../common/Badge';
import { Button } from '../common/Button';
import { CheckCircle, Circle, Edit, Trash2, Star } from 'lucide-react';

interface MilestoneCardProps {
  milestone: Milestone;
  onComplete: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const difficultyStars = (weight: number) =>
  Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      size={12}
      className={i < weight ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}
    />
  ));

export const MilestoneCard: React.FC<MilestoneCardProps> = ({
  milestone,
  onComplete,
  onEdit,
  onDelete,
}) => {
  const isCompleted = milestone.status === 'completed';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      className={`bg-white dark:bg-gray-800 rounded-xl border ${
        isCompleted
          ? 'border-green-200 dark:border-green-800/50 bg-green-50/50 dark:bg-green-900/10'
          : 'border-gray-200 dark:border-gray-700'
      } p-4 transition-all duration-200`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={onComplete}
          disabled={isCompleted}
          className="mt-0.5 flex-shrink-0 disabled:cursor-default"
        >
          {isCompleted ? (
            <CheckCircle size={20} className="text-green-500" />
          ) : (
            <Circle size={20} className="text-gray-300 dark:text-gray-600 hover:text-blue-500 transition-colors" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className={`font-medium text-sm ${isCompleted ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-900 dark:text-white'}`}>
              {milestone.title}
            </h4>
            <div className="flex items-center gap-1 flex-shrink-0">
              {!isCompleted && (
                <Button variant="ghost" size="sm" icon={<Edit size={13} />} onClick={onEdit} />
              )}
              <Button variant="ghost" size="sm" icon={<Trash2 size={13} />} onClick={onDelete} className="hover:text-red-500" />
            </div>
          </div>

          {milestone.description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{milestone.description}</p>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-2">
            <Badge variant={priorityBadgeVariant(milestone.priority)} size="sm">
              {milestone.priority}
            </Badge>
            <div className="flex items-center gap-0.5">{difficultyStars(milestone.weight)}</div>
            <span className="text-xs text-yellow-600 dark:text-yellow-400 font-medium">
              {100 * milestone.weight} pts
            </span>
          </div>

          <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-400 dark:text-gray-500">
            {milestone.targetDate && (
              <span>📅 Target: {format(new Date(milestone.targetDate), 'MMM d, yyyy')}</span>
            )}
            {milestone.completedAt && (
              <span className="text-green-500">✓ Completed: {format(new Date(milestone.completedAt), 'MMM d, yyyy')}</span>
            )}
          </div>

          {isCompleted && milestone.issuesEncountered && (
            <div className="mt-2 p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <p className="text-xs text-orange-700 dark:text-orange-300">
                <strong>Issues:</strong> {milestone.issuesEncountered}
              </p>
            </div>
          )}

          {isCompleted && milestone.solution && (
            <div className="mt-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-xs text-green-700 dark:text-green-300">
                <strong>Solution:</strong> {milestone.solution}
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
