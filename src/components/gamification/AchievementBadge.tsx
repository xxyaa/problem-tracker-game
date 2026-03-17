import React from 'react';
import { motion } from 'framer-motion';
import { Achievement } from '../../types';
import { format } from 'date-fns';

interface AchievementBadgeProps {
  achievement: Achievement;
  size?: 'sm' | 'md' | 'lg';
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({
  achievement,
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'w-12 h-12 text-xl',
    md: 'w-16 h-16 text-2xl',
    lg: 'w-24 h-24 text-4xl',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`flex flex-col items-center ${achievement.unlocked ? '' : 'opacity-40 grayscale'}`}
      title={achievement.description}
    >
      <div
        className={`${sizeClasses[size]} rounded-2xl flex items-center justify-center ${
          achievement.unlocked
            ? 'bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg shadow-orange-300/40 dark:shadow-orange-600/30'
            : 'bg-gray-200 dark:bg-gray-700'
        }`}
      >
        <span>{achievement.icon}</span>
      </div>
      {size !== 'sm' && (
        <div className="text-center mt-2">
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">{achievement.title}</p>
          {achievement.unlocked && achievement.unlockedAt && (
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {format(new Date(achievement.unlockedAt), 'MMM d')}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
};
