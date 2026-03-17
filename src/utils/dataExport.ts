import { Problem, ActivityLog } from '../types';
import { GameState } from '../types';

export function exportData(problems: Problem[], gameState: GameState, activity: ActivityLog[]): void {
  const data = {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    problems,
    gameState,
    activity,
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `problem-tracker-export-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export interface ImportedData {
  version: string;
  exportedAt: string;
  problems: Problem[];
  gameState: GameState;
  activity: ActivityLog[];
}

export function parseImportData(json: string): ImportedData | null {
  try {
    const data = JSON.parse(json);
    if (!data.problems || !data.gameState) return null;
    return data as ImportedData;
  } catch {
    return null;
  }
}
