import { useState } from 'react';
import type { NavigationState } from './types';
import { ProgressProvider } from './context/ProgressContext';
import { Home } from './pages/Home';
import { LevelMap } from './pages/LevelMap';
import { ExercisePage } from './pages/ExercisePage';
import { TrophyRoom } from './pages/TrophyRoom';
import { ParentSettings } from './pages/ParentSettings';

export default function App() {
  const [nav, setNav] = useState<NavigationState>({ view: 'home' });

  const renderView = () => {
    switch (nav.view) {
      case 'home':
        return <Home onNavigate={setNav} />;
      case 'level-map':
        return nav.levelId ? (
          <LevelMap levelId={nav.levelId} onNavigate={setNav} />
        ) : (
          <Home onNavigate={setNav} />
        );
      case 'exercise':
        return nav.levelId && nav.exerciseId ? (
          <ExercisePage
            key={nav.exerciseId}
            levelId={nav.levelId}
            exerciseId={nav.exerciseId}
            onNavigate={setNav}
          />
        ) : (
          <Home onNavigate={setNav} />
        );
      case 'trophy-room':
        return <TrophyRoom onNavigate={setNav} />;
      case 'parent-settings':
        return <ParentSettings onNavigate={setNav} />;
      default:
        return <Home onNavigate={setNav} />;
    }
  };

  return (
    <ProgressProvider>
      {renderView()}
    </ProgressProvider>
  );
}
