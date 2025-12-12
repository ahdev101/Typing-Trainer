import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import './HistoryPanel.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const HistoryPanel = ({ history, filters, onFilterChange }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDifficultyLabel = (difficulty) => {
    return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  };

  // Prepare chart data - memoized to prevent unnecessary re-renders
  const chartData = useMemo(() => {
    const reversedHistory = history.slice().reverse();
    return {
      labels: reversedHistory.map((_, index) => `Test ${history.length - index}`),
      datasets: [
        {
          label: 'WPM',
          data: reversedHistory.map(result => result.wpm),
          borderColor: '#facc15',
          backgroundColor: 'rgba(250, 204, 21, 0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: '#facc15',
          pointBorderColor: '#fff',
          pointBorderWidth: 2
        }
      ]
    };
  }, [history]);

  // Memoize chart options to prevent re-renders
  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 0 // Disable animation to prevent flickering
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 13
        },
        callbacks: {
          label: function(context) {
            return `WPM: ${context.parsed.y}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        },
        ticks: {
          color: '#6b7280'
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: '#6b7280'
        }
      }
    }
  }), []);

  const handleFilterChange = (key, value) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className="history-panel">
      <div className="history-header">
        <h2 className="history-title">Test History</h2>
        
        {/* Filters */}
        <div className="history-filters">
          <select
            className="filter-select"
            value={filters.difficulty}
            onChange={(e) => handleFilterChange('difficulty', e.target.value)}
          >
            <option value="">All Difficulties</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
          
          <select
            className="filter-select"
            value={filters.duration}
            onChange={(e) => handleFilterChange('duration', e.target.value)}
          >
            <option value="">All Durations</option>
            <option value="30">30 seconds</option>
            <option value="60">60 seconds</option>
            <option value="120">120 seconds</option>
          </select>
          
          <select
            className="filter-select"
            value={filters.limit}
            onChange={(e) => handleFilterChange('limit', e.target.value)}
          >
            <option value="10">Last 10</option>
            <option value="20">Last 20</option>
            <option value="50">Last 50</option>
            <option value="100">Last 100</option>
          </select>
          
          {(filters.difficulty || filters.duration) && (
            <button
              className="filter-clear"
              onClick={() => onFilterChange({ difficulty: '', duration: '', limit: 10 })}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>
      
      {history.length === 0 ? (
        <div className="history-empty">
          <p className="empty-text">No history yet.</p>
          <p className="empty-subtext">Complete a test to see your results here!</p>
        </div>
      ) : (
        <>
          {/* Trend Chart */}
          <div className="chart-container">
            <h3 className="chart-title">WPM Trend</h3>
            <div className="chart-wrapper">
              <Line 
                key={`chart-${history.length}`}
                data={chartData} 
                options={chartOptions}
              />
            </div>
          </div>

          {/* Results List */}
          <div className="history-list">
            {history.map((result, index) => (
              <div key={index} className="history-item">
                <div className="history-item-header">
                  <div className="history-item-wpm">{result.wpm} WPM</div>
                  <div className="history-item-accuracy">{result.accuracy}%</div>
                </div>
                <div className="history-item-details">
                  <span className="history-badge history-difficulty">
                    {getDifficultyLabel(result.difficulty)}
                  </span>
                  <span className="history-badge history-duration">
                    {result.duration}s
                  </span>
                  <span className="history-badge history-errors">
                    {result.errors} errors
                  </span>
                </div>
                <div className="history-item-date">
                  {formatDate(result.createdAt)}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HistoryPanel;

