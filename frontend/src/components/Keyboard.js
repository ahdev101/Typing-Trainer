import React from 'react';
import './Keyboard.css';

// Keyboard layouts
const KEYBOARD_LAYOUTS = {
  qwerty: {
    name: 'QWERTY',
    rows: [
      ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
      ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
      ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
      ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
    ],
    fingerMap: {
      // Left hand
      'q': 'pinky-l', 'a': 'pinky-l', 'z': 'pinky-l',
      'w': 'ring-l', 's': 'ring-l', 'x': 'ring-l',
      'e': 'middle-l', 'd': 'middle-l', 'c': 'middle-l',
      'r': 'index-l', 'f': 'index-l', 'v': 'index-l',
      't': 'index-l', 'g': 'index-l', 'b': 'index-l',
      // Right hand
      'y': 'index-r', 'h': 'index-r', 'n': 'index-r',
      'u': 'index-r', 'j': 'index-r', 'm': 'index-r',
      'i': 'middle-r', 'k': 'middle-r', ',': 'middle-r',
      'o': 'ring-r', 'l': 'ring-r', '.': 'ring-r',
      'p': 'pinky-r', ';': 'pinky-r', '/': 'pinky-r',
      "'": 'pinky-r', '[': 'pinky-r', ']': 'pinky-r', '\\': 'pinky-r',
      // Numbers and symbols
      '1': 'pinky-l', '2': 'ring-l', '3': 'middle-l', '4': 'index-l', '5': 'index-l',
      '6': 'index-r', '7': 'index-r', '8': 'middle-r', '9': 'ring-r', '0': 'pinky-r',
      '-': 'pinky-r', '=': 'pinky-r', '`': 'pinky-l'
    }
  },
  azerty: {
    name: 'AZERTY',
    rows: [
      ['²', '&', 'é', '"', "'", '(', '-', 'è', '_', 'ç', 'à', ')', '='],
      ['a', 'z', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '^', '$'],
      ['q', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'ù', '*'],
      ['w', 'x', 'c', 'v', 'b', 'n', ',', ';', ':', '!']
    ],
    fingerMap: {
      'a': 'pinky-l', 'q': 'pinky-l', 'w': 'pinky-l',
      'z': 'ring-l', 's': 'ring-l', 'x': 'ring-l',
      'e': 'middle-l', 'd': 'middle-l', 'c': 'middle-l',
      'r': 'index-l', 'f': 'index-l', 'v': 'index-l',
      't': 'index-l', 'g': 'index-l', 'b': 'index-l',
      'y': 'index-r', 'h': 'index-r', 'n': 'index-r',
      'u': 'index-r', 'j': 'index-r', ',': 'index-r',
      'i': 'middle-r', 'k': 'middle-r', ';': 'middle-r',
      'o': 'ring-r', 'l': 'ring-r', ':': 'ring-r',
      'p': 'pinky-r', 'm': 'pinky-r', 'ù': 'pinky-r', '*': 'pinky-r'
    }
  },
  dvorak: {
    name: 'Dvorak',
    rows: [
      ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '[', ']'],
      ["'", ',', '.', 'p', 'y', 'f', 'g', 'c', 'r', 'l', '/', '=', '\\'],
      ['a', 'o', 'e', 'u', 'i', 'd', 'h', 't', 'n', 's', '-'],
      [';', 'q', 'j', 'k', 'x', 'b', 'm', 'w', 'v', 'z']
    ],
    fingerMap: {
      "'": 'pinky-l', 'a': 'pinky-l', ';': 'pinky-l',
      ',': 'ring-l', 'o': 'ring-l', 'q': 'ring-l',
      '.': 'middle-l', 'e': 'middle-l', 'j': 'middle-l',
      'p': 'index-l', 'u': 'index-l', 'k': 'index-l',
      'y': 'index-l', 'i': 'index-l', 'x': 'index-l',
      'f': 'index-r', 'd': 'index-r', 'b': 'index-r',
      'g': 'index-r', 'h': 'index-r', 'm': 'index-r',
      'c': 'middle-r', 't': 'middle-r', 'w': 'middle-r',
      'r': 'ring-r', 'n': 'ring-r', 'v': 'ring-r',
      'l': 'pinky-r', 's': 'pinky-r', 'z': 'pinky-r',
      '/': 'pinky-r', '-': 'pinky-r', '=': 'pinky-r', '\\': 'pinky-r'
    }
  },
  colemak: {
    name: 'Colemak',
    rows: [
      ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
      ['q', 'w', 'f', 'p', 'g', 'j', 'l', 'u', 'y', ';', '[', ']', '\\'],
      ['a', 'r', 's', 't', 'd', 'h', 'n', 'e', 'i', 'o', "'"],
      ['z', 'x', 'c', 'v', 'b', 'k', 'm', ',', '.', '/']
    ],
    fingerMap: {
      'q': 'pinky-l', 'a': 'pinky-l', 'z': 'pinky-l',
      'w': 'ring-l', 'r': 'ring-l', 'x': 'ring-l',
      'f': 'middle-l', 's': 'middle-l', 'c': 'middle-l',
      'p': 'index-l', 't': 'index-l', 'v': 'index-l',
      'g': 'index-l', 'd': 'index-l', 'b': 'index-l',
      'j': 'index-r', 'h': 'index-r', 'k': 'index-r',
      'l': 'index-r', 'n': 'index-r', 'm': 'index-r',
      'u': 'middle-r', 'e': 'middle-r', ',': 'middle-r',
      'y': 'ring-r', 'i': 'ring-r', '.': 'ring-r',
      ';': 'pinky-r', 'o': 'pinky-r', '/': 'pinky-r',
      "'": 'pinky-r', '[': 'pinky-r', ']': 'pinky-r', '\\': 'pinky-r'
    }
  }
};

const Keyboard = ({ layout = 'qwerty', currentKey = null, showFingerGuides = true }) => {
  const keyboard = KEYBOARD_LAYOUTS[layout] || KEYBOARD_LAYOUTS.qwerty;
  
  const getFingerClass = (key) => {
    if (!showFingerGuides) return '';
    const finger = keyboard.fingerMap[key?.toLowerCase()];
    return finger ? `finger-${finger}` : '';
  };

  const isCurrentKey = (key) => {
    if (!currentKey) return false;
    // Handle space key
    if (currentKey === ' ' && key === ' ') return true;
    // Handle special characters that might need exact match
    const normalizedKey = key.toLowerCase();
    const normalizedCurrent = currentKey.toLowerCase();
    return normalizedKey === normalizedCurrent;
  };

  return (
    <div className="keyboard-container">
      <div className="keyboard-layout" data-layout={layout}>
        {keyboard.rows.map((row, rowIndex) => (
          <div key={rowIndex} className="keyboard-row">
            {rowIndex === 0 && <div className="keyboard-spacer"></div>}
            {row.map((key) => (
              <div
                key={key}
                className={`keyboard-key ${getFingerClass(key)} ${isCurrentKey(key) ? 'key-current' : ''}`}
                data-key={key}
              >
                <span className="key-label">{key}</span>
                {showFingerGuides && keyboard.fingerMap[key?.toLowerCase()] && (
                  <span className="finger-hint">
                    {keyboard.fingerMap[key.toLowerCase()].split('-')[0]}
                  </span>
                )}
              </div>
            ))}
            {rowIndex === 0 && <div className="keyboard-spacer"></div>}
            {rowIndex === 1 && <div className="keyboard-spacer"></div>}
          </div>
        ))}
        {/* Space bar row */}
        <div className="keyboard-row space-row">
          <div className="keyboard-spacer space-spacer"></div>
          <div className={`keyboard-key key-space ${isCurrentKey(' ') ? 'key-current' : ''}`}>
            <span className="key-label">Space</span>
          </div>
          <div className="keyboard-spacer space-spacer"></div>
        </div>
      </div>
      
      {showFingerGuides && (
        <div className="finger-legend">
          <div className="legend-item">
            <span className="legend-color finger-pinky-l"></span>
            <span>Pinky</span>
          </div>
          <div className="legend-item">
            <span className="legend-color finger-ring-l"></span>
            <span>Ring</span>
          </div>
          <div className="legend-item">
            <span className="legend-color finger-middle-l"></span>
            <span>Middle</span>
          </div>
          <div className="legend-item">
            <span className="legend-color finger-index-l"></span>
            <span>Index</span>
          </div>
          <div className="legend-item">
            <span className="legend-color finger-index-r"></span>
            <span>Index</span>
          </div>
          <div className="legend-item">
            <span className="legend-color finger-middle-r"></span>
            <span>Middle</span>
          </div>
          <div className="legend-item">
            <span className="legend-color finger-ring-r"></span>
            <span>Ring</span>
          </div>
          <div className="legend-item">
            <span className="legend-color finger-pinky-r"></span>
            <span>Pinky</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Keyboard;

