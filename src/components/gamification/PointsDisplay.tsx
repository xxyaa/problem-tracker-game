import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { getLevelFromPoints, getPointsForNextLevel } from '../../utils/pointsCalculator';

export const PointsDisplay: React.FC = () => {
  const { gameState } = useGameStore();
  const level = getLevelFromPoints(gameState.totalPoints);
  const nextLevelPoints = getPointsForNextLevel(level + 1);

  return (
    <div className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/20 px-4 py-2 rounded-full">
      <span className="text-yellow-500 text-lg">⭐</span>
      <div>
        <span className="font-bold text-yellow-700 dark:text-yellow-400 text-lg">
          {gameState.totalPoints.toLocaleString()}
        </span>
        <span className="text-xs text-yellow-600 dark:text-yellow-500 ml-1">pts</span>
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-400 ml-1">
        Lv.{level} → {nextLevelPoints.toLocaleString()} pts
      </div>
    </div>
  );
};
