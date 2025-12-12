import React from 'react';
import './StatisticsPanel.css';

const StatisticsPanel = ({ statistics }) => {
  if (!statistics || statistics.totalTests === 0) {
    return (
      <div className="statistics-panel">
        <h2 className="statistics-title">Statistics</h2>
        <div className="statistics-empty">
          <p>Complete tests to see your statistics!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="statistics-panel">
      <h2 className="statistics-title">All-Time Statistics</h2>
      <div className="statistics-grid">
        <div className="stat-card stat-primary">
          <div className="stat-icon">●</div>
          <div className="stat-content">
            <div className="stat-label">Total Tests</div>
            <div className="stat-value">{statistics.totalTests}</div>
          </div>
        </div>
        
        <div className="stat-card stat-best">
          <div className="stat-icon">●</div>
          <div className="stat-content">
            <div className="stat-label">Best WPM</div>
            <div className="stat-value">{statistics.bestWpm}</div>
          </div>
        </div>
        
        <div className="stat-card stat-average">
          <div className="stat-icon">●</div>
          <div className="stat-content">
            <div className="stat-label">Average WPM</div>
            <div className="stat-value">{statistics.averageWpm}</div>
          </div>
        </div>
        
        <div className="stat-card stat-accuracy">
          <div className="stat-icon">●</div>
          <div className="stat-content">
            <div className="stat-label">Average Accuracy</div>
            <div className="stat-value">{statistics.averageAccuracy}%</div>
          </div>
        </div>
        
        <div className="stat-card stat-chars">
          <div className="stat-icon">●</div>
          <div className="stat-content">
            <div className="stat-label">Total Characters</div>
            <div className="stat-value">{statistics.totalCorrectChars.toLocaleString()}</div>
          </div>
        </div>
        
        <div className="stat-card stat-errors">
          <div className="stat-icon">●</div>
          <div className="stat-content">
            <div className="stat-label">Total Errors</div>
            <div className="stat-value">{statistics.totalErrors}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsPanel;

