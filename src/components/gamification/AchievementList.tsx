import React from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { AchievementBadge } from './AchievementBadge';

export const AchievementList: React.FC = () => {
  const { gameState } = useGameStore();
  const { achievements } = gameState;

  const unlocked = achievements.filter((a) => a.unlocked);
  const locked = achievements.filter((a) => !a.unlocked);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Achievements</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {unlocked.length}/{achievements.length} unlocked
        </p>
      </div>

      {unlocked.length > 0 && (
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/10 dark:to-orange-900/10 rounded-2xl p-6 border border-yellow-200 dark:border-yellow-800/50">
          <h3 className="font-bold text-yellow-800 dark:text-yellow-300 mb-4">🏆 Unlocked ({unlocked.length})</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-6">
            {unlocked.map((achievement, i) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <AchievementBadge achievement={achievement} />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-4">Locked ({locked.length})</h3>
        <div className="space-y-3">
          {locked.map((achievement) => (
            <div key={achievement.id} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
              <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xl opacity-50 grayscale">
                {achievement.icon}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-700 dark:text-gray-300">{achievement.title}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{achievement.description}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-yellow-600 dark:text-yellow-400">+{achievement.points} pts</p>
                <p className="text-xs text-gray-400">on unlock</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
