import React, { useState, useEffect, useRef, useCallback } from 'react';
import Keyboard from './Keyboard';
import './TypingTest.css';

const TypingTest = ({ passages, onTestComplete }) => {
  const [difficulty, setDifficulty] = useState('beginner');
  const [duration, setDuration] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [passageIndex, setPassageIndex] = useState(0);
  const [passage, setPassage] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [stats, setStats] = useState({
    wpm: 0,
    accuracy: 100,
    errors: 0,
    correctChars: 0,
    typedChars: 0
  });
  const [keyboardLayout, setKeyboardLayout] = useState('qwerty');
  const [showKeyboard, setShowKeyboard] = useState(true);
  const [showFingerGuides, setShowFingerGuides] = useState(true);

  const inputRef = useRef(null);
  const passageRef = useRef(null);
  const timerIntervalRef = useRef(null);
  const handleTestEndRef = useRef(null);

  // Get current passage list
  const getCurrentPassageList = () => {
    return passages[difficulty] || [];
  };

  // Define functions before they're used in useEffect
  const loadPassage = (index = null) => {
    const passageList = getCurrentPassageList();
    if (passageList.length === 0) return;
    
    const targetIndex = index !== null ? index : passageIndex;
    const safeIndex = Math.max(0, Math.min(targetIndex, passageList.length - 1));
    
    setPassageIndex(safeIndex);
    setPassage(passageList[safeIndex]);
    setUserInput('');
    setIsActive(false);
    setTimeLeft(duration);
    setStartTime(null);
  };

  const handlePassageChange = (newIndex) => {
    if (isActive) return; // Don't allow changing during test
    const passageList = getCurrentPassageList();
    const safeIndex = Math.max(0, Math.min(newIndex, passageList.length - 1));
    loadPassage(safeIndex);
  };

  const handlePreviousPassage = () => {
    const passageList = getCurrentPassageList();
    const newIndex = passageIndex > 0 ? passageIndex - 1 : passageList.length - 1;
    handlePassageChange(newIndex);
  };

  const handleNextPassage = () => {
    const passageList = getCurrentPassageList();
    const newIndex = passageIndex < passageList.length - 1 ? passageIndex + 1 : 0;
    handlePassageChange(newIndex);
  };

  const calculateStats = () => {
    const elapsed = (Date.now() - startTime) / 1000 / 60; // minutes
    const typedChars = userInput.length;
    let correctChars = 0;
    let errors = 0;

    for (let i = 0; i < typedChars; i++) {
      if (userInput[i] === passage[i]) {
        correctChars++;
      } else {
        errors++;
      }
    }

    const wpm = elapsed > 0 ? Math.round(correctChars / 5 / elapsed) : 0;
    const accuracy = typedChars > 0 ? Math.round((correctChars / typedChars) * 100) : 100;

    setStats({
      wpm,
      accuracy,
      errors,
      correctChars,
      typedChars
    });
  };

  // Define handleTestEnd before it's used in useEffect
  const handleTestEnd = useCallback(() => {
    setIsActive(false);
    
    // Final calculation using current values
    let finalWpm = 0;
    let finalAccuracy = 100;
    let finalErrors = 0;
    let finalCorrectChars = 0;
    
    if (startTime && userInput.length > 0) {
      const elapsed = (Date.now() - startTime) / 1000 / 60;
      const typedChars = userInput.length;
      let correctChars = 0;
      let errors = 0;

      for (let i = 0; i < typedChars; i++) {
        if (userInput[i] === passage[i]) {
          correctChars++;
        } else {
          errors++;
        }
      }

      finalWpm = elapsed > 0 ? Math.round(correctChars / 5 / elapsed) : 0;
      finalAccuracy = typedChars > 0 ? Math.round((correctChars / typedChars) * 100) : 100;
      finalErrors = errors;
      finalCorrectChars = correctChars;
    }

    const result = {
      difficulty,
      duration,
      wpm: finalWpm,
      accuracy: finalAccuracy,
      errors: finalErrors,
      correctChars: finalCorrectChars,
      createdAt: new Date().toISOString()
    };

    onTestComplete(result);
  }, [difficulty, duration, passage, userInput, startTime, onTestComplete]);

  // Keep handleTestEnd ref updated
  useEffect(() => {
    handleTestEndRef.current = handleTestEnd;
  }, [handleTestEnd]);

  // Load keyboard settings from localStorage
  useEffect(() => {
    const savedLayout = localStorage.getItem('keyboard-layout') || 'qwerty';
    const savedShowKeyboard = localStorage.getItem('show-keyboard') !== 'false';
    const savedShowFingerGuides = localStorage.getItem('show-finger-guides') !== 'false';
    
    setKeyboardLayout(savedLayout);
    setShowKeyboard(savedShowKeyboard);
    setShowFingerGuides(savedShowFingerGuides);
  }, []);

  // Lock body scroll when full-screen test is active
  useEffect(() => {
    if (isActive) {
      document.body.style.overflow = 'hidden';
      // Focus input when test starts
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isActive]);

  // Listen for keyboard setting changes
  useEffect(() => {
    const handleStorageChange = () => {
      const savedLayout = localStorage.getItem('keyboard-layout') || 'qwerty';
      const savedShowKeyboard = localStorage.getItem('show-keyboard') !== 'false';
      const savedShowFingerGuides = localStorage.getItem('show-finger-guides') !== 'false';
      
      setKeyboardLayout(savedLayout);
      setShowKeyboard(savedShowKeyboard);
      setShowFingerGuides(savedShowFingerGuides);
    };

    window.addEventListener('storage', handleStorageChange);
    // Also check periodically for changes (since Settings component uses same localStorage)
    const interval = setInterval(handleStorageChange, 500);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  // Load passage when difficulty changes
  useEffect(() => {
    setPassageIndex(0);
    loadPassage(0);
  }, [difficulty]);

  // Reset timer when duration changes
  useEffect(() => {
    if (!isActive) {
      setTimeLeft(duration);
    }
  }, [duration]);

  // Timer countdown
  useEffect(() => {
    // Clear any existing interval
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    if (!isActive) {
      return;
    }

    // Start the countdown timer
    timerIntervalRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        const newTime = prevTime - 1;
        
        if (newTime <= 0) {
          // Clear interval when time reaches 0
          if (timerIntervalRef.current) {
            clearInterval(timerIntervalRef.current);
            timerIntervalRef.current = null;
          }
          // End test using ref to avoid dependency issues
          setTimeout(() => {
            handleTestEndRef.current();
          }, 100);
          return 0;
        }
        
        return newTime;
      });
    }, 1000);

    // Cleanup function
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, [isActive]); // Only depend on isActive

  // Calculate real-time stats
  useEffect(() => {
    if (isActive && startTime && userInput.length > 0) {
      calculateStats();
    } else if (!isActive) {
      setStats({
        wpm: 0,
        accuracy: 100,
        errors: 0,
        correctChars: 0,
        typedChars: 0
      });
    }
  }, [userInput, isActive, startTime, passage]);

  // Auto-scroll passage view
  useEffect(() => {
    if (passageRef.current) {
      const currentChar = userInput.length;
      const charElement = passageRef.current.querySelector(`[data-index="${currentChar}"]`);
      if (charElement) {
        charElement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }
    }
  }, [userInput]);

  const handleStart = () => {
    if (!passage || passage.length === 0) {
      alert('Please select a passage to type!');
      return;
    }
    
    setIsActive(true);
    setTimeLeft(duration);
    setStartTime(Date.now());
    setUserInput('');
    setStats({
      wpm: 0,
      accuracy: 100,
      errors: 0,
      correctChars: 0,
      typedChars: 0
    });
    inputRef.current?.focus();
  };

  const handleRestart = () => {
    // Clear timer interval
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    
    setIsActive(false);
    setUserInput('');
    setTimeLeft(duration);
    setStartTime(null);
    setStats({
      wpm: 0,
      accuracy: 100,
      errors: 0,
      correctChars: 0,
      typedChars: 0
    });
    inputRef.current?.focus();
  };

  const handleInputChange = (e) => {
    if (!isActive) return;
    let newInput = e.target.value;
    
    // Limit input to passage length
    if (newInput.length > passage.length) {
      newInput = newInput.substring(0, passage.length);
    }
    
    setUserInput(newInput);
    
    // Auto-complete when passage is fully typed
    if (newInput.length >= passage.length && passage.length > 0) {
      // Small delay to ensure the last character is processed
      setTimeout(() => {
        handleTestEnd();
      }, 100);
    }
  };

  const getCharClass = (index) => {
    if (index >= userInput.length) return '';
    if (userInput[index] === passage[index]) {
      return 'char-correct';
    } else {
      return 'char-incorrect';
    }
  };

  const renderPassage = () => {
    return passage.split('').map((char, index) => {
      const isCurrent = index === userInput.length;
      const charClass = getCharClass(index);
      
      return (
        <span
          key={index}
          data-index={index}
          className={`passage-char ${charClass} ${isCurrent ? 'char-current' : ''}`}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      );
    });
  };

  return (
    <>
      {/* Full-Screen Test View */}
      {isActive && (
        <div className="fullscreen-test-view">
          <div className="fullscreen-test-container">
            {/* Header with Stats and Exit */}
            <div className="fullscreen-header">
              <div className="fullscreen-stats">
                <div className="fullscreen-stat-item">
                  <span className="fullscreen-stat-label">WPM</span>
                  <span className="fullscreen-stat-value">{stats.wpm}</span>
                </div>
                <div className="fullscreen-stat-item">
                  <span className="fullscreen-stat-label">Accuracy</span>
                  <span className="fullscreen-stat-value">{stats.accuracy}%</span>
                </div>
                <div className="fullscreen-stat-item">
                  <span className="fullscreen-stat-label">Errors</span>
                  <span className="fullscreen-stat-value">{stats.errors}</span>
                </div>
              </div>
              {/* Prominent Countdown Timer */}
              <div className="countdown-timer-wrapper">
                <div className="countdown-timer" data-time-left={timeLeft} data-duration={duration}>
                  <div className="countdown-circle">
                    <svg className="countdown-svg" viewBox="0 0 100 100">
                      <circle
                        className="countdown-circle-bg"
                        cx="50"
                        cy="50"
                        r="45"
                      />
                      <circle
                        className="countdown-circle-progress"
                        cx="50"
                        cy="50"
                        r="45"
                        style={{
                          strokeDasharray: `${2 * Math.PI * 45}`,
                          strokeDashoffset: `${2 * Math.PI * 45 * (timeLeft / duration)}`
                        }}
                      />
                    </svg>
                    <div className="countdown-text">
                      <span className="countdown-number">{timeLeft}</span>
                      <span className="countdown-label">seconds</span>
                    </div>
                  </div>
                </div>
              </div>
              <button
                className="fullscreen-exit-button"
                onClick={handleRestart}
                title="Exit Test"
              >
                ✕
              </button>
            </div>

            {/* Passage Display */}
            <div className="fullscreen-passage-container" ref={passageRef}>
              <div className="fullscreen-passage-text">
                {renderPassage()}
              </div>
            </div>

            {/* Input Area */}
            <div className="fullscreen-input-wrapper">
              <textarea
                ref={inputRef}
                className="fullscreen-typing-input"
                value={userInput}
                onChange={handleInputChange}
                placeholder="Start typing..."
                disabled={userInput.length >= passage.length}
                autoFocus
              />
            </div>

            {/* Keyboard Display */}
            {showKeyboard && (
              <div className="fullscreen-keyboard-wrapper">
                <Keyboard
                  layout={keyboardLayout}
                  currentKey={userInput.length < passage.length ? passage[userInput.length] : null}
                  showFingerGuides={showFingerGuides}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Test Interface (shown when not active) */}
      <div className="typing-test">
        {/* Controls Panel */}
        <div className="controls-panel">
        <div className="controls-group">
          <label className="controls-label">Difficulty</label>
          <div className="chips-container">
            {['beginner', 'intermediate', 'advanced'].map((level) => (
              <button
                key={level}
                className={`chip ${difficulty === level ? 'chip-active' : ''}`}
                onClick={() => setDifficulty(level)}
                disabled={isActive}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="controls-group">
          <label className="controls-label">Duration</label>
          <div className="chips-container">
            {[30, 60, 120].map((dur) => (
              <button
                key={dur}
                className={`chip ${duration === dur ? 'chip-active' : ''}`}
                onClick={() => setDuration(dur)}
                disabled={isActive}
              >
                {dur}s
              </button>
            ))}
          </div>
        </div>


        <div className="button-group">
          <button
            className="start-button"
            onClick={handleStart}
            disabled={isActive}
          >
            {isActive ? 'Test in Progress...' : 'Start Test'}
          </button>
          {isActive && (
            <button
              className="restart-button-control"
              onClick={handleRestart}
            >
              Restart
            </button>
          )}
        </div>
      </div>

      {/* Test Panel */}
      <div className="test-panel">
        {/* Live Stats */}
        <div className="stats-row">
          <div className="stat-box">
            <div className="stat-label">WPM</div>
            <div className="stat-value">{stats.wpm}</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Accuracy</div>
            <div className="stat-value">{stats.accuracy}%</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Errors</div>
            <div className="stat-value">{stats.errors}</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Time</div>
            <div className="stat-value">{timeLeft}s</div>
          </div>
        </div>

        {/* Passage Display - Only show during active test */}
        {isActive && (
          <div className="passage-container" ref={passageRef}>
            <div className="passage-text">
              {renderPassage()}
            </div>
          </div>
        )}

        {/* Change Passage Button - Above text box */}
        <div className="change-passage-wrapper">
          <label className="change-passage-label">Change the passage</label>
          <button
            className="change-passage-button"
            onClick={handleNextPassage}
            disabled={isActive}
            title="Change passage"
            aria-label="Change passage"
          >
            ↻
          </button>
        </div>

        {/* Input Area - Shows passage before test, typing area during test */}
        <textarea
          ref={inputRef}
          className="typing-input"
          value={isActive ? userInput : passage}
          onChange={handleInputChange}
          placeholder={isActive ? "Start typing..." : "Click 'Start Test' to begin"}
          disabled={!isActive || userInput.length >= passage.length}
          readOnly={!isActive}
          autoFocus
        />
      </div>

      {/* Keyboard Display (only shown when test is not active) */}
      {!isActive && showKeyboard && (
        <div className="keyboard-display">
          <Keyboard
            layout={keyboardLayout}
            currentKey={null}
            showFingerGuides={showFingerGuides}
          />
        </div>
      )}
      </div>
    </>
  );
};

export default TypingTest;

