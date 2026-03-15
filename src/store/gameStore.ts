import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameState, Achievement } from '../types';
import { getDefaultAchievements } from '../utils/achievementChecker';
import { getLevelFromPoints } from '../utils/pointsCalculator';

interface GameStore {
  gameState: GameState;
  addPoints: (points: number) => void;
  updateStreak: () => void;
  unlockAchievement: (achievementId: string) => number;
  resetGame: () => void;
  incrementCompletedMilestones: () => void;
  importGameState: (state: GameState) => void;
}

const defaultGameState: GameState = {
  totalPoints: 0,
  currentStreak: 0,
  longestStreak: 0,
  achievements: getDefaultAchievements(),
  completedMilestones: 0,
  level: 1,
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      gameState: defaultGameState,

      addPoints: (points) => {
        set((state) => {
          const newTotal = state.gameState.totalPoints + points;
          return {
            gameState: {
              ...state.gameState,
              totalPoints: newTotal,
              level: getLevelFromPoints(newTotal),
            },
          };
        });
      },

      incrementCompletedMilestones: () => {
        set((state) => ({
          gameState: {
            ...state.gameState,
            completedMilestones: state.gameState.completedMilestones + 1,
          },
        }));
      },

      updateStreak: () => {
        const today = new Date().toDateString();
        const last = get().gameState.lastActivityDate;
        if (last === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        set((state) => {
          const isConsecutive = last === yesterday.toDateString();
          const newStreak = isConsecutive ? state.gameState.currentStreak + 1 : 1;
          return {
            gameState: {
              ...state.gameState,
              currentStreak: newStreak,
              longestStreak: Math.max(newStreak, state.gameState.longestStreak),
              lastActivityDate: today,
            },
          };
        });
      },

      unlockAchievement: (achievementId) => {
        const achievement = get().gameState.achievements.find(
          (a: Achievement) => a.id === achievementId
        );
        if (!achievement || achievement.unlocked) return 0;

        set((state) => ({
          gameState: {
            ...state.gameState,
            achievements: state.gameState.achievements.map((a: Achievement) =>
              a.id === achievementId
                ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() }
                : a
            ),
          },
        }));

        return achievement.points;
      },

      resetGame: () => {
        set({ gameState: defaultGameState });
      },

      importGameState: (state) => {
        set({ gameState: state });
      },
    }),
    {
      name: 'ptg-game',
    }
  )
);
