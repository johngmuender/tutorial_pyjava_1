import React, { useCallback, useEffect, useState } from 'react';
import { CheatSheetPage } from './components/CheatSheetPage';
import { LandingPage } from './components/LandingPage';
import { LessonsPage } from './components/LessonsPage';
import { Navbar, RouteKey } from './components/Navbar';
import { ReferencesPage } from './components/ReferencesPage';
import { ALL_ENTRIES } from './data/cheatsheetData';
import { REPO_BASE_URL } from './data/referencesData';

const STORAGE_EXPLORED = 'pyjava_frc_explored_v1';
const STORAGE_THEME = 'pyjava_frc_theme_v1';

function parseHashRoute(): { route: RouteKey; topic?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === '') return { route: 'home' };
  if (raw.startsWith('cheatsheet')) {
    const [, queryStr] = raw.split('?');
    const params = new URLSearchParams(queryStr ?? '');
    return { route: 'cheatsheet', topic: params.get('topic') ?? undefined };
  }
  if (raw === 'lessons/1' || raw === 'lesson1') return { route: 'lesson1' };
  if (raw === 'lessons') return { route: 'lessons' };
  if (raw === 'references') return { route: 'references' };
  return { route: 'home' };
}

function routeToHash(route: RouteKey, topic?: string): string {
  switch (route) {
    case 'cheatsheet':
      return topic ? `#/cheatsheet?topic=${encodeURIComponent(topic)}` : '#/cheatsheet';
    case 'lessons':
      return '#/lessons';
    case 'lesson1':
      return '#/lessons/1';
    case 'references':
      return '#/references';
    case 'home':
    default:
      return '#/';
  }
}

export const App: React.FC = () => {
  const [navState, setNavState] = useState<{ route: RouteKey; topic?: string }>(() =>
    parseHashRoute(),
  );

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage failures
    }
    return 'dark';
  });

  const [exploredIds, setExploredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_EXPLORED);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return new Set(arr.filter((v): v is string => typeof v === 'string'));
      }
    } catch {
      // Ignore storage failures
    }
    return new Set();
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setNavState(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((route: RouteKey, topic?: string) => {
    const nextHash = routeToHash(route, topic);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setNavState({ route, topic });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExplored = useCallback((id: string) => {
    setExploredIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem(STORAGE_EXPLORED, JSON.stringify([...next]));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const handleJumpToFrc = useCallback(() => {
    navigate('cheatsheet', 'FRC / WPILib');
  }, [navigate]);

  return (
    <div className="app-shell">
      <Navbar
        route={navState.route}
        onNavigate={(r) => navigate(r)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        exploredCount={exploredIds.size}
        totalEntries={ALL_ENTRIES.length}
      />

      <main className="main-content">
        {navState.route === 'home' && (
          <LandingPage onNavigate={(r) => navigate(r)} onJumpToFrc={handleJumpToFrc} />
        )}

        {navState.route === 'cheatsheet' && (
          <CheatSheetPage
            key={navState.topic ?? 'All'}
            initialTopic={navState.topic ?? 'All'}
            exploredIds={exploredIds}
            onExplored={handleExplored}
          />
        )}

        {navState.route === 'lessons' && (
          <LessonsPage mode="path" onNavigate={(r) => navigate(r)} />
        )}

        {navState.route === 'lesson1' && (
          <LessonsPage mode="lesson1" onNavigate={(r) => navigate(r)} />
        )}

        {navState.route === 'references' && <ReferencesPage onJumpToFrc={handleJumpToFrc} />}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <strong>Py → Java // FRC Pit Pass</strong>
            <span>
              Targets Java 17 &amp; WPILib 2026.2.1 (Commands v2). Static site — zero sign-ins, zero trackers.
            </span>
          </div>
          <div className="footer-links">
            <button type="button" onClick={() => navigate('cheatsheet')}>
              Cheat Sheet
            </button>
            <button type="button" onClick={() => navigate('lesson1')}>
              Lesson 1
            </button>
            <button type="button" onClick={() => navigate('references')}>
              References
            </button>
            <a href={`${REPO_BASE_URL}/tree/main/robot-code`} target="_blank" rel="noreferrer">
              /robot-code
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
