import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Download, Upload, Trophy } from 'lucide-react';
import { useSettingsStore } from '../../store/settingsStore';
import { useGameStore } from '../../store/gameStore';
import { useProblemStore } from '../../store/problemStore';
import { exportData, parseImportData } from '../../utils/dataExport';

export const Header: React.FC = () => {
  const { settings, toggleTheme } = useSettingsStore();
  const { gameState, importGameState } = useGameStore();
  const { problems, activity, importProblems } = useProblemStore();

  const handleExport = () => {
    exportData(problems, gameState, activity);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const text = ev.target?.result as string;
        const data = parseImportData(text);
        if (data) {
          importProblems(data.problems);
          importGameState(data.gameState);
          alert('Data imported successfully!');
        } else {
          alert('Invalid file format.');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <Trophy size={16} className="text-white" />
        </div>
        <h1 className="text-lg font-bold text-gray-900 dark:text-white">Problem Tracker</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1.5 rounded-full">
          <span className="text-yellow-500">⭐</span>
          <span className="font-bold text-yellow-700 dark:text-yellow-400">{gameState.totalPoints.toLocaleString()}</span>
          <span className="text-xs text-yellow-600 dark:text-yellow-500">pts</span>
        </div>

        <div className="flex items-center gap-2 bg-orange-50 dark:bg-orange-900/20 px-3 py-1.5 rounded-full">
          <span>🔥</span>
          <span className="font-bold text-orange-700 dark:text-orange-400">{gameState.currentStreak}</span>
          <span className="text-xs text-orange-600 dark:text-orange-500">streak</span>
        </div>

        <button
          onClick={handleExport}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
          title="Export data"
        >
          <Download size={18} />
        </button>

        <button
          onClick={handleImport}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
          title="Import data"
        >
          <Upload size={18} />
        </button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          {settings.theme === 'dark' ? (
            <Sun size={18} className="text-yellow-500" />
          ) : (
            <Moon size={18} className="text-gray-600" />
          )}
        </motion.button>
      </div>
    </header>
  );
};
