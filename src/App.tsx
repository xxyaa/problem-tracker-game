import React, { useState, useEffect } from 'react';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './components/dashboard/Dashboard';
import { ProblemList } from './components/problems/ProblemList';
import { Timeline } from './components/timeline/Timeline';
import { ProblemTree } from './components/tree/ProblemTree';
import { Leaderboard } from './components/gamification/Leaderboard';
import { AchievementList } from './components/gamification/AchievementList';
import { useSettingsStore } from './store/settingsStore';
import { ViewType } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const { settings } = useSettingsStore();

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'problems': return <ProblemList />;
      case 'timeline': return <Timeline />;
      case 'tree': return <ProblemTree />;
      case 'leaderboard': return <Leaderboard />;
      case 'achievements': return <AchievementList />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </Layout>
  );
}

export default App;
