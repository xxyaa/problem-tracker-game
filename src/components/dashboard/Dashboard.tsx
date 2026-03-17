import React from 'react';
import { motion } from 'framer-motion';
import {
  ListTodo, CheckCircle, Clock, Target, Flame, Star
} from 'lucide-react';
import { StatsCard } from './StatsCard';
import { RecentActivity } from './RecentActivity';
import { ProgressBar } from '../common/ProgressBar';
import { useProblemStore } from '../../store/problemStore';
import { useGameStore } from '../../store/gameStore';
import { getPointsForNextLevel, getPointsForCurrentLevel } from '../../utils/pointsCalculator';

export const Dashboard: React.FC = () => {
  const { problems, activity } = useProblemStore();
  const { gameState } = useGameStore();

  const totalProblems = problems.length;
  const resolvedProblems = problems.filter((p) => p.status === 'resolved').length;
  const inProgressProblems = problems.filter((p) => p.status === 'in_progress').length;
  const allMilestones = problems.flatMap((p) => p.milestones);
  const completedMilestones = allMilestones.filter((m) => m.status === 'completed').length;
  const totalMilestones = allMilestones.length;
  const unlockedAchievements = gameState.achievements.filter((a) => a.unlocked).length;

  const level = gameState.level;
  const pointsForNext = getPointsForNextLevel(level + 1);
  const pointsForCurrent = getPointsForCurrentLevel(level);
  const pointsRequiredForNextLevel = pointsForNext - pointsForCurrent;
  const levelProgress = pointsRequiredForNextLevel <= 0
    ? 100
    : Math.round(((gameState.totalPoints - pointsForCurrent) / pointsRequiredForNextLevel) * 100);

  const criticalProblems = problems.filter(
    (p) => p.priority === 'critical' && p.status !== 'resolved'
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Track your progress and achievements</p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
        <StatsCard title="Total Problems" value={totalProblems} icon={ListTodo} color="blue" subtitle={`${inProgressProblems} in progress`} />
        <StatsCard title="Resolved" value={resolvedProblems} icon={CheckCircle} color="green" subtitle={`${totalProblems > 0 ? Math.round((resolvedProblems / totalProblems) * 100) : 0}% completion`} />
        <StatsCard title="Milestones Done" value={completedMilestones} icon={Target} color="purple" subtitle={`${totalMilestones} total`} />
        <StatsCard title="Total Points" value={gameState.totalPoints.toLocaleString()} icon={Star} color="yellow" subtitle={`Level ${level}`} />
        <StatsCard title="Current Streak" value={`${gameState.currentStreak} days`} icon={Flame} color="orange" subtitle={`Best: ${gameState.longestStreak} days`} />
        <StatsCard title="Achievements" value={`${unlockedAchievements}/${gameState.achievements.length}`} icon={CheckCircle} color="red" subtitle="Unlocked" />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Level {level}</p>
            <h3 className="font-bold text-gray-900 dark:text-white">Progress to Level {level + 1}</h3>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-gray-900 dark:text-white">{gameState.totalPoints} pts</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Next: {pointsForNext} pts</p>
          </div>
        </div>
        <ProgressBar value={Math.min(levelProgress, 100)} color="blue" size="lg" showPercent />
      </div>

      {problems.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-gray-700">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">Problem Overview</h3>
          <div className="space-y-3">
            {problems.slice(0, 5).map((problem) => {
              const total = problem.milestones.length;
              const done = problem.milestones.filter((m) => m.status === 'completed').length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              return (
                <motion.div key={problem.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{problem.title}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-2 flex-shrink-0">{done}/{total}</span>
                  </div>
                  <ProgressBar
                    value={pct}
                    color={problem.status === 'resolved' ? 'green' : problem.priority === 'critical' ? 'red' : 'blue'}
                    size="sm"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {criticalProblems.length > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 rounded-2xl p-5 border border-red-200 dark:border-red-800">
          <div className="flex items-center gap-2 mb-3">
            <Clock size={18} className="text-red-500" />
            <h3 className="font-bold text-red-700 dark:text-red-400">Critical Problems</h3>
          </div>
          <ul className="space-y-2">
            {criticalProblems.map((p) => (
              <li key={p.id} className="text-sm text-red-600 dark:text-red-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                {p.title}
              </li>
            ))}
          </ul>
        </div>
      )}

      <RecentActivity activity={activity} />
    </div>
  );
};
