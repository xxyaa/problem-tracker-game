export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type ProblemStatus = 'in_progress' | 'resolved' | 'paused';
export type MilestoneStatus = 'pending' | 'completed';

export interface Milestone {
  id: string;
  problemId: string;
  title: string;
  description: string;
  status: MilestoneStatus;
  priority: Priority;
  weight: number; // difficulty 1-5
  createdAt: string;
  targetDate?: string;
  completedAt?: string;
  issuesEncountered?: string;
  solution?: string;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  category: string;
  status: ProblemStatus;
  createdAt: string;
  targetDate?: string;
  milestones: Milestone[];
  parentId?: string; // for sub-problems
  subProblemIds: string[];
  tags: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  unlocked: boolean;
  points: number;
}

export interface GameState {
  totalPoints: number;
  currentStreak: number;
  longestStreak: number;
  lastActivityDate?: string;
  achievements: Achievement[];
  completedMilestones: number;
  level: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  level: number;
  completedMilestones: number;
  avatar: string;
  isCurrentUser?: boolean;
}

export interface ActivityLog {
  id: string;
  type: 'milestone_completed' | 'problem_created' | 'problem_resolved' | 'achievement_unlocked' | 'problem_paused' | 'problem_resumed';
  description: string;
  timestamp: string;
  points?: number;
  problemId?: string;
  milestoneId?: string;
  achievementId?: string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  notifications: boolean;
  soundEffects: boolean;
  animationsEnabled: boolean;
}

export type ViewType = 'dashboard' | 'problems' | 'timeline' | 'tree' | 'leaderboard' | 'achievements';
