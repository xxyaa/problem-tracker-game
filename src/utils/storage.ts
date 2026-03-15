import { Problem, ActivityLog } from '../types';

const PROBLEMS_KEY = 'ptg_problems';
const ACTIVITY_KEY = 'ptg_activity';

export function loadProblems(): Problem[] {
  try {
    const data = localStorage.getItem(PROBLEMS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveProblems(problems: Problem[]): void {
  localStorage.setItem(PROBLEMS_KEY, JSON.stringify(problems));
}

export function loadActivity(): ActivityLog[] {
  try {
    const data = localStorage.getItem(ACTIVITY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveActivity(activity: ActivityLog[]): void {
  localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity));
}
