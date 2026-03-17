import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  ListTodo,
  GitBranch,
  Trophy,
  Star,
  Clock,
} from 'lucide-react';
import { ViewType } from '../../types';
import { useGameStore } from '../../store/gameStore';
import { getLevelFromPoints, getPointsForNextLevel, getPointsForCurrentLevel } from '../../utils/pointsCalculator';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const navItems: { id: ViewType; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'problems', label: 'Problems', icon: <ListTodo size={20} /> },
  { id: 'timeline', label: 'Timeline', icon: <Clock size={20} /> },
  { id: 'tree', label: 'Problem Tree', icon: <GitBranch size={20} /> },
  { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy size={20} /> },
  { id: 'achievements', label: 'Achievements', icon: <Star size={20} /> },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const { gameState } = useGameStore();
  const level = getLevelFromPoints(gameState.totalPoints);
  const pointsForNext = getPointsForNextLevel(level + 1);
  const pointsForCurrent = getPointsForCurrentLevel(level);
  const pointsRequiredForNextLevel = pointsForNext - pointsForCurrent;
  const progress = pointsRequiredForNextLevel <= 0
    ? 100
    : Math.round(((gameState.totalPoints - pointsForCurrent) / pointsRequiredForNextLevel) * 100);

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
            {level}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500 dark:text-gray-400">Level</p>
            <p className="font-bold text-gray-900 dark:text-white">Level {level}</p>
          </div>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
          <motion.div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-right">
          {gameState.totalPoints} / {pointsForNext} pts
        </p>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            whileTap={{ scale: 0.97 }}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium transition-all duration-200 ${
              currentView === item.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            {item.icon}
            {item.label}
          </motion.button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <div className="grid grid-cols-2 gap-2">
          <div className="text-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-lg font-bold text-gray-900 dark:text-white">{gameState.completedMilestones}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Milestones</p>
          </div>
          <div className="text-center p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-lg font-bold text-orange-500">🔥 {gameState.currentStreak}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Streak</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
