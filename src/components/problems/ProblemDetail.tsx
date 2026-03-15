import React, { useState } from 'react';
import { format } from 'date-fns';
import { Problem } from '../../types';
import { Badge, priorityBadgeVariant, statusBadgeVariant } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { Button } from '../common/Button';
import { MilestoneList } from '../milestones/MilestoneList';
import { useProblemStore } from '../../store/problemStore';
import { Calendar, Tag, Pause, Play, CheckCircle } from 'lucide-react';

interface ProblemDetailProps {
  problem: Problem;
}

export const ProblemDetail: React.FC<ProblemDetailProps> = ({ problem }) => {
  const { setProblemStatus, problems } = useProblemStore();
  const [activeTab, setActiveTab] = useState<'milestones' | 'info'>('milestones');

  const latestProblem = problems.find((p) => p.id === problem.id) || problem;

  const totalMilestones = latestProblem.milestones.length;
  const completedMilestones = latestProblem.milestones.filter((m) => m.status === 'completed').length;
  const progress = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

  const subProblems = problems.filter((p) => p.parentId === problem.id);

  return (
    <div>
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant={priorityBadgeVariant(latestProblem.priority)}>{latestProblem.priority}</Badge>
          <Badge variant={statusBadgeVariant(latestProblem.status)}>
            {latestProblem.status.replace('_', ' ')}
          </Badge>
          {latestProblem.category && <Badge variant="default">{latestProblem.category}</Badge>}
        </div>

        {latestProblem.description && (
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">{latestProblem.description}</p>
        )}

        <div className="flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            Created {format(new Date(latestProblem.createdAt), 'MMM d, yyyy')}
          </span>
          {latestProblem.targetDate && (
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              Target: {format(new Date(latestProblem.targetDate), 'MMM d, yyyy')}
            </span>
          )}
          {latestProblem.tags.length > 0 && (
            <span className="flex items-center gap-1">
              <Tag size={12} />
              {latestProblem.tags.join(', ')}
            </span>
          )}
        </div>

        {totalMilestones > 0 && (
          <ProgressBar value={progress} showPercent label={`${completedMilestones}/${totalMilestones} milestones`} />
        )}

        <div className="flex gap-2 mt-3">
          {latestProblem.status !== 'resolved' && (
            <Button
              variant="success"
              size="sm"
              icon={<CheckCircle size={14} />}
              onClick={() => setProblemStatus(latestProblem.id, 'resolved')}
            >
              Mark Resolved
            </Button>
          )}
          {latestProblem.status === 'in_progress' && (
            <Button
              variant="secondary"
              size="sm"
              icon={<Pause size={14} />}
              onClick={() => setProblemStatus(latestProblem.id, 'paused')}
            >
              Pause
            </Button>
          )}
          {latestProblem.status === 'paused' && (
            <Button
              variant="primary"
              size="sm"
              icon={<Play size={14} />}
              onClick={() => setProblemStatus(latestProblem.id, 'in_progress')}
            >
              Resume
            </Button>
          )}
        </div>
      </div>

      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {(['milestones', 'info'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-sm font-medium capitalize transition-colors ${
              activeTab === tab
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-6">
        {activeTab === 'milestones' && (
          <MilestoneList problem={latestProblem} />
        )}

        {activeTab === 'info' && (
          <div className="space-y-4">
            {subProblems.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Sub-Problems</h4>
                <ul className="space-y-2">
                  {subProblems.map((sp) => (
                    <li key={sp.id} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                      {sp.title}
                      <Badge variant={statusBadgeVariant(sp.status)} size="sm">
                        {sp.status.replace('_', ' ')}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-4">
              <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-3">Statistics</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Total Milestones</p>
                  <p className="font-bold text-gray-900 dark:text-white">{totalMilestones}</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Completed</p>
                  <p className="font-bold text-green-600">{completedMilestones}</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Remaining</p>
                  <p className="font-bold text-blue-600">{totalMilestones - completedMilestones}</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Progress</p>
                  <p className="font-bold text-purple-600">{progress}%</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
