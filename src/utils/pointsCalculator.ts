import { Milestone } from '../types';

interface PointsResult {
  base: number;
  timeBonus: number;
  streakBonus: number;
  total: number;
}

export function calculatePoints(milestone: Milestone, streak: number): PointsResult {
  const base = 100 * milestone.weight;

  let timeBonus = 0;
  if (milestone.targetDate && milestone.completedAt) {
    const target = new Date(milestone.targetDate).getTime();
    const completed = new Date(milestone.completedAt).getTime();
    if (completed < target) {
      const daysEarly = Math.floor((target - completed) / (1000 * 60 * 60 * 24));
      timeBonus = Math.min(daysEarly * 10, 100);
    }
  }

  const streakBonus = Math.min(streak * 15, 150);

  return {
    base,
    timeBonus,
    streakBonus,
    total: base + timeBonus + streakBonus,
  };
}

export function getLevelFromPoints(points: number): number {
  return Math.floor(Math.sqrt(points / 100)) + 1;
}

export function getPointsForNextLevel(currentLevel: number): number {
  return Math.pow(currentLevel, 2) * 100;
}

export function getPointsForCurrentLevel(currentLevel: number): number {
  return Math.pow(currentLevel - 1, 2) * 100;
}
