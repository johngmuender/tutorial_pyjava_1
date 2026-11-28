import React, { useState } from 'react';
import {
  BookOpen,
  Code2,
  Cpu,
  ExternalLink,
  Home,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

export type RouteKey = 'home' | 'cheatsheet' | 'lessons' | 'lesson1' | 'references';

interface NavbarProps {
  route: RouteKey;
  onNavigate: (route: RouteKey) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  exploredCount: number;
  totalEntries: number;
}

const NAV_ITEMS: Array<{ key: RouteKey; label: string; icon: React.ReactNode }> = [
  { key: 'home', label: 'Pit Home', icon: <Home size={16} /> },
  { key: 'cheatsheet', label: 'Cheat Sheet', icon: <Code2 size={16} /> },
  { key: 'lessons', label: 'Lessons', icon: <BookOpen size={16} /> },
  { key: 'references', label: 'WPILib Refs', icon: <ExternalLink size={16} /> },
];

export const Navbar: React.FC<NavbarProps> = ({
  route,
  onNavigate,
  theme,
  onToggleTheme,
  exploredCount,
  totalEntries,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (key: RouteKey) =>
    route === key || (key === 'lessons' && route === 'lesson1');

  const handleNav = (key: RouteKey) => {
    onNavigate(key);
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <button
          type="button"
          className="brand-btn"
          onClick={() => handleNav('home')}
          aria-label="Go to Pit Home"
        >
          <span className="brand-badge">
            <Cpu size={18} />
            <span className="rsl-dot" title="FRC Robot Signal Light" />
          </span>
          <span className="brand-text">
            <span className="brand-title">
              <span className="accent-py">Py</span>
              <span className="brand-arrow">→</span>
              <span className="accent-java">Java</span>
            </span>
            <span className="brand-sub">FRC 2026.2.1 PIT PASS</span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`nav-link ${isNavActive(item.key) ? 'is-active' : ''}`}
              onClick={() => handleNav(item.key)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="xp-pill"
            onClick={() => handleNav('cheatsheet')}
            title="Interactive morphs you have explored on this device"
          >
            <Sparkles size={14} />
            <span>
              {exploredCount}/{totalEntries}
            </span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light workshop theme' : 'Switch to dark pit theme'}
            title={theme === 'dark' ? 'Workshop Light Mode' : 'Pit Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`mobile-nav-link ${isNavActive(item.key) ? 'is-active' : ''}`}
                onClick={() => handleNav(item.key)}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
