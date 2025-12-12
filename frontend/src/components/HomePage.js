import React from 'react';
import { useAuth } from '../context/AuthContext';
import './HomePage.css';

const HomePage = ({ onStartPractice }) => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="homepage">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Master Typing Speed
            <span className="gradient-text"> & Accuracy</span>
          </h1>
          <p className="hero-subtitle">
            Improve your typing skills with real-time feedback, detailed statistics, 
            and personalized practice sessions. Track your progress and become a typing master.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={onStartPractice}>
              Start Practicing
            </button>
            {!isAuthenticated && (
              <p className="hero-note">
                Create a free account to save your progress
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">Why Choose Our Typing Trainer?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <h3>Real-Time Metrics</h3>
            <p>See your WPM, accuracy, and errors as you type. Get instant feedback to improve faster.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <h3>Track Progress</h3>
            <p>View detailed statistics, history charts, and track your improvement over time.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3>Multiple Levels</h3>
            <p>Practice with beginner, intermediate, and advanced passages. Choose your challenge.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <h3>Flexible Timing</h3>
            <p>Test yourself with 30, 60, or 120 second sessions. Practice at your own pace.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </div>
            <h3>Dark Mode</h3>
            <p>Comfortable typing experience with light and dark themes. Your eyes will thank you.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </div>
            <h3>Save Progress</h3>
            <p>Create an account to save all your results and access them from anywhere.</p>
          </div>
        </div>
      </div>

      {isAuthenticated && (
        <div className="welcome-section">
          <div className="welcome-card">
            <h2>Welcome back, {user.name}!</h2>
            <p>Ready to continue improving your typing speed?</p>
            <button className="btn-secondary" onClick={onStartPractice}>
              Start New Test
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;

