import { Achievement, GameState, Problem } from '../types';

export function getDefaultAchievements(): Achievement[] {
  return [
    {
      id: 'starter',
      title: 'First Step',
      description: 'Complete your first milestone',
      icon: '🏆',
      unlocked: false,
      points: 50,
    },
    {
      id: 'progress_maker',
      title: 'Progress Maker',
      description: 'Complete 10 milestones',
      icon: '⭐',
      unlocked: false,
      points: 200,
    },
    {
      id: 'expert',
      title: 'Expert',
      description: 'Complete 50 milestones',
      icon: '💎',
      unlocked: false,
      points: 1000,
    },
    {
      id: 'persistent',
      title: 'Persistent',
      description: 'Maintain a 7-day streak',
      icon: '🔥',
      unlocked: false,
      points: 300,
    },
    {
      id: 'challenger',
      title: 'Challenger',
      description: 'Complete a milestone with difficulty 5',
      icon: '💪',
      unlocked: false,
      points: 250,
    },
    {
      id: 'planner',
      title: 'Planner',
      description: 'Create 5 problems',
      icon: '📋',
      unlocked: false,
      points: 150,
    },
    {
      id: 'speed_runner',
      title: 'Speed Runner',
      description: 'Complete a milestone before its target date',
      icon: '⚡',
      unlocked: false,
      points: 200,
    },
    {
      id: 'comeback',
      title: 'Comeback Kid',
      description: 'Resume a paused problem',
      icon: '🔄',
      unlocked: false,
      points: 100,
    },
  ];
}

export function checkAchievements(
  gameState: GameState,
  problems: Problem[],
  context: {
    justCompletedMilestone?: boolean;
    justCreatedProblem?: boolean;
    justResumedProblem?: boolean;
    milestoneWeight?: number;
    milestoneCompletedEarly?: boolean;
  }
): string[] {
  const newlyUnlocked: string[] = [];

  const isUnlocked = (id: string) =>
    gameState.achievements.find((a) => a.id === id)?.unlocked;

  if (context.justCompletedMilestone && gameState.completedMilestones >= 1 && !isUnlocked('starter')) {
    newlyUnlocked.push('starter');
  }
  if (gameState.completedMilestones >= 10 && !isUnlocked('progress_maker')) {
    newlyUnlocked.push('progress_maker');
  }
  if (gameState.completedMilestones >= 50 && !isUnlocked('expert')) {
    newlyUnlocked.push('expert');
  }
  if (gameState.currentStreak >= 7 && !isUnlocked('persistent')) {
    newlyUnlocked.push('persistent');
  }
  if (context.milestoneWeight === 5 && context.justCompletedMilestone && !isUnlocked('challenger')) {
    newlyUnlocked.push('challenger');
  }
  if (problems.length >= 5 && !isUnlocked('planner')) {
    newlyUnlocked.push('planner');
  }
  if (context.milestoneCompletedEarly && context.justCompletedMilestone && !isUnlocked('speed_runner')) {
    newlyUnlocked.push('speed_runner');
  }
  if (context.justResumedProblem && !isUnlocked('comeback')) {
    newlyUnlocked.push('comeback');
  }

  return newlyUnlocked;
}
