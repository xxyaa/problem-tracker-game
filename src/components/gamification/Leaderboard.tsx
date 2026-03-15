import React from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { useProblemStore } from '../../store/problemStore';
import { LeaderboardEntry } from '../../types';
import { Trophy, Medal } from 'lucide-react';

const MOCK_USERS: LeaderboardEntry[] = [
  { id: 'u1', name: 'Alex Chen', points: 4200, level: 7, completedMilestones: 34, avatar: '👨‍💻' },
  { id: 'u2', name: 'Maria Santos', points: 3800, level: 6, completedMilestones: 28, avatar: '👩‍🔬' },
  { id: 'u3', name: 'James Park', points: 3100, level: 6, completedMilestones: 22, avatar: '👨‍🎨' },
  { id: 'u4', name: 'Sara Johnson', points: 2700, level: 5, completedMilestones: 19, avatar: '👩‍💼' },
  { id: 'u5', name: 'Luca Rossi', points: 1900, level: 4, completedMilestones: 14, avatar: '👨‍🏫' },
  { id: 'u6', name: 'Nina Petrov', points: 1500, level: 4, completedMilestones: 11, avatar: '👩‍🎤' },
];

function getRankIcon(rank: number) {
  switch (rank) {
    case 1: return <Trophy size={18} className="text-yellow-400" />;
    case 2: return <Medal size={18} className="text-gray-400" />;
    case 3: return <Medal size={18} className="text-amber-600" />;
    default: return <span className="text-gray-400 font-bold text-sm w-[18px] text-center">{rank}</span>;
  }
}

export const Leaderboard: React.FC = () => {
  const { gameState } = useGameStore();
  const { problems } = useProblemStore();

  const completedMilestones = problems
    .flatMap((p) => p.milestones)
    .filter((m) => m.status === 'completed').length;

  const currentUser: LeaderboardEntry = {
    id: 'me',
    name: 'You',
    points: gameState.totalPoints,
    level: gameState.level,
    completedMilestones: gameState.completedMilestones || completedMilestones,
    avatar: '🎯',
    isCurrentUser: true,
  };

  const allEntries: LeaderboardEntry[] = [...MOCK_USERS, currentUser]
    .sort((a, b) => b.points - a.points);

  const myRank = allEntries.findIndex((e) => e.isCurrentUser) + 1;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Leaderboard</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">See how you rank against other players</p>
      </div>

      {myRank <= 3 && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-4 text-white text-center">
          <p className="text-2xl font-bold">🎉 You're #{myRank}!</p>
          <p className="text-sm opacity-90">Keep going to maintain your rank!</p>
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 dark:bg-gray-900/50 grid grid-cols-12 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          <span className="col-span-1">Rank</span>
          <span className="col-span-5">Player</span>
          <span className="col-span-2 text-center">Level</span>
          <span className="col-span-2 text-center">Milestones</span>
          <span className="col-span-2 text-right">Points</span>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {allEntries.map((entry, idx) => {
            const rank = idx + 1;
            const isMe = entry.isCurrentUser;

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.03 }}
                className={`grid grid-cols-12 px-4 py-4 items-center transition-colors ${
                  isMe
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-500'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-900/30'
                }`}
              >
                <div className="col-span-1 flex items-center justify-center">
                  {getRankIcon(rank)}
                </div>
                <div className="col-span-5 flex items-center gap-3">
                  <span className="text-2xl">{entry.avatar}</span>
                  <div>
                    <p className={`font-semibold text-sm ${isMe ? 'text-blue-700 dark:text-blue-300' : 'text-gray-900 dark:text-white'}`}>
                      {entry.name} {isMe && <span className="text-xs font-normal">(You)</span>}
                    </p>
                  </div>
                </div>
                <div className="col-span-2 text-center">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-xs font-bold">
                    {entry.level}
                  </span>
                </div>
                <div className="col-span-2 text-center text-sm text-gray-600 dark:text-gray-400">
                  {entry.completedMilestones}
                </div>
                <div className="col-span-2 text-right">
                  <span className="font-bold text-yellow-600 dark:text-yellow-400">
                    {entry.points.toLocaleString()}
                  </span>
                  <span className="text-xs text-gray-400 ml-1">pts</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-gray-700">
        <h3 className="font-bold text-gray-900 dark:text-white mb-3">Your Stats</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
            <p className="text-2xl font-bold text-yellow-600">#{myRank}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Global Rank</p>
          </div>
          <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
            <p className="text-2xl font-bold text-blue-600">{gameState.totalPoints.toLocaleString()}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Points</p>
          </div>
          <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
            <p className="text-2xl font-bold text-purple-600">{gameState.level}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Level</p>
          </div>
          <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
            <p className="text-2xl font-bold text-orange-600">🔥 {gameState.currentStreak}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Day Streak</p>
          </div>
        </div>
      </div>
    </div>
  );
};
