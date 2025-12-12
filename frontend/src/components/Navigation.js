import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Navigation.css';

const Navigation = ({ theme, onThemeToggle, activeSection, onSectionChange, onShowAuth }) => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand" onClick={() => onSectionChange('home')}>
          <span className="brand-icon">⌨</span>
          <span className="brand-text">Typing Speed Trainer</span>
        </div>
        
        <div className="nav-links">
          <button
            className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
            onClick={() => onSectionChange('home')}
          >
            <span className="nav-icon">Home</span>
            <span className="nav-text">Home</span>
          </button>
          <button
            className={`nav-link ${activeSection === 'test' ? 'active' : ''}`}
            onClick={() => onSectionChange('test')}
          >
            <span className="nav-icon">Practice</span>
            <span className="nav-text">Practice</span>
          </button>
          <button
            className={`nav-link ${activeSection === 'history' ? 'active' : ''}`}
            onClick={() => onSectionChange('history')}
          >
            <span className="nav-icon">History</span>
            <span className="nav-text">History</span>
          </button>
          <button
            className={`nav-link ${activeSection === 'stats' ? 'active' : ''}`}
            onClick={() => onSectionChange('stats')}
          >
            <span className="nav-icon">Stats</span>
            <span className="nav-text">Statistics</span>
          </button>
        </div>

        <div className="nav-actions">
          {isAuthenticated ? (
            <div className="user-menu">
              <span className="user-name">{user.name}</span>
              <button className="logout-button" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <button className="login-button" onClick={() => onShowAuth('login')}>
              Login
            </button>
          )}
          <button
            className="settings-button-nav"
            onClick={() => onSectionChange('settings')}
            aria-label="Open settings"
            title="Settings"
          >
            ⚙
          </button>
          <button
            className="theme-toggle-nav"
            onClick={onThemeToggle}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '◐' : '◑'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

