import React from 'react';
import './ResultsPanel.css';

const ResultsPanel = ({ result, onRestart }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDifficultyLabel = (difficulty) => {
    return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  };

  return (
    <div className="results-panel">
      <div className="results-card">
        <h2 className="results-title">Test Complete!</h2>
        
        <div className="results-grid">
          <div className="result-item">
            <div className="result-label">WPM</div>
            <div className="result-value result-wpm">{result.wpm}</div>
          </div>
          
          <div className="result-item">
            <div className="result-label">Accuracy</div>
            <div className="result-value result-accuracy">{result.accuracy}%</div>
          </div>
          
          <div className="result-item">
            <div className="result-label">Errors</div>
            <div className="result-value result-errors">{result.errors}</div>
          </div>
          
          <div className="result-item">
            <div className="result-label">Correct Characters</div>
            <div className="result-value">{result.correctChars}</div>
          </div>
          
          <div className="result-item">
            <div className="result-label">Difficulty</div>
            <div className="result-value">{getDifficultyLabel(result.difficulty)}</div>
          </div>
          
          <div className="result-item">
            <div className="result-label">Duration</div>
            <div className="result-value">{result.duration}s</div>
          </div>
        </div>

        <div className="result-timestamp">
          <span className="timestamp-label">Completed:</span>
          <span className="timestamp-value">{formatDate(result.createdAt)}</span>
        </div>

        <button className="restart-button" onClick={onRestart}>
          Restart Test
        </button>
      </div>
    </div>
  );
};

export default ResultsPanel;

