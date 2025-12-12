import React, { useState, useEffect } from 'react';
import './Settings.css';

const Settings = ({ onClose, currentTheme, onThemeChange }) => {
  const [settings, setSettings] = useState({
    theme: currentTheme || 'light',
    passageFont: 'Courier New',
    textSize: 100, // percentage
    keyboardLayout: 'qwerty',
    showKeyboard: true,
    showFingerGuides: true,
    customColors: {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      background: '#ffffff',
      text: '#0a0e27'
    }
  });

  const themes = [
    { name: 'Light', value: 'light' },
    { name: 'Dark', value: 'dark' },
    { name: 'Blue', value: 'blue' },
    { name: 'Green', value: 'green' },
    { name: 'Purple', value: 'purple' },
    { name: 'Orange', value: 'orange' },
    { name: 'Pink', value: 'pink' },
    { name: 'Custom', value: 'custom' }
  ];

  const fonts = [
    'Courier New',
    'Monaco',
    'Consolas',
    'Roboto Mono',
    'Source Code Pro',
    'Fira Code',
    'JetBrains Mono',
    'Arial',
    'Times New Roman',
    'Georgia'
  ];

  const keyboardLayouts = [
    { name: 'QWERTY', value: 'qwerty' },
    { name: 'AZERTY', value: 'azerty' },
    { name: 'Dvorak', value: 'dvorak' },
    { name: 'Colemak', value: 'colemak' }
  ];

  useEffect(() => {
    // Load saved settings
    const saved = localStorage.getItem('typing-speed-settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Use current theme from props if available, otherwise use saved
        const themeToUse = currentTheme || parsed.theme || 'light';
        const settingsToUse = { ...parsed, theme: themeToUse };
        setSettings(settingsToUse);
        applySettings(settingsToUse);
      } catch (e) {
        console.error('Error loading settings:', e);
      }
    } else {
      // Initialize with current theme
      const initialSettings = { ...settings, theme: currentTheme || 'light' };
      setSettings(initialSettings);
      applySettings(initialSettings);
    }
  }, [currentTheme]);

  const applySettings = (newSettings) => {
    // Apply theme
    document.documentElement.setAttribute('data-theme', newSettings.theme);
    
    // Apply custom colors if custom theme
    if (newSettings.theme === 'custom') {
      document.documentElement.style.setProperty('--custom-primary', newSettings.customColors.primary);
      document.documentElement.style.setProperty('--custom-secondary', newSettings.customColors.secondary);
      document.documentElement.style.setProperty('--custom-bg', newSettings.customColors.background);
      document.documentElement.style.setProperty('--custom-text', newSettings.customColors.text);
    }
    
    // Apply font
    document.documentElement.style.setProperty('--passage-font', newSettings.passageFont);
    
    // Apply text size
    document.documentElement.style.setProperty('--text-size-multiplier', `${newSettings.textSize / 100}`);
    
    // Store keyboard settings in localStorage for TypingTest to access
    localStorage.setItem('keyboard-layout', newSettings.keyboardLayout || 'qwerty');
    localStorage.setItem('show-keyboard', newSettings.showKeyboard !== false ? 'true' : 'false');
    localStorage.setItem('show-finger-guides', newSettings.showFingerGuides !== false ? 'true' : 'false');
  };

  const handleThemeChange = (theme) => {
    const newSettings = { ...settings, theme };
    setSettings(newSettings);
    applySettings(newSettings);
    saveSettings(newSettings);
    // Notify parent component about theme change
    if (onThemeChange) {
      onThemeChange(theme);
    }
  };

  const handleFontChange = (font) => {
    const newSettings = { ...settings, passageFont: font };
    setSettings(newSettings);
    applySettings(newSettings);
    saveSettings(newSettings);
  };

  const handleTextSizeChange = (size) => {
    const newSettings = { ...settings, textSize: parseInt(size) };
    setSettings(newSettings);
    applySettings(newSettings);
    saveSettings(newSettings);
  };

  const handleColorChange = (colorType, value) => {
    const newSettings = {
      ...settings,
      customColors: {
        ...settings.customColors,
        [colorType]: value
      }
    };
    setSettings(newSettings);
    applySettings(newSettings);
    saveSettings(newSettings);
  };

  const handleKeyboardLayoutChange = (layout) => {
    const newSettings = { ...settings, keyboardLayout: layout };
    setSettings(newSettings);
    applySettings(newSettings);
    saveSettings(newSettings);
  };

  const handleToggleSetting = (settingName) => {
    const newSettings = { ...settings, [settingName]: !settings[settingName] };
    setSettings(newSettings);
    applySettings(newSettings);
    saveSettings(newSettings);
  };

  const saveSettings = (settingsToSave) => {
    localStorage.setItem('typing-speed-settings', JSON.stringify(settingsToSave));
  };

  const resetToDefaults = () => {
    const defaults = {
      theme: 'light',
      passageFont: 'Courier New',
      textSize: 100,
      keyboardLayout: 'qwerty',
      showKeyboard: true,
      showFingerGuides: true,
      customColors: {
        primary: '#6366f1',
        secondary: '#8b5cf6',
        background: '#ffffff',
        text: '#0a0e27'
      }
    };
    setSettings(defaults);
    applySettings(defaults);
    saveSettings(defaults);
  };

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Customization Settings</h2>
          <button className="settings-close" onClick={onClose}>×</button>
        </div>

        <div className="settings-content">
          {/* Theme Selection */}
          <div className="settings-section">
            <label className="settings-label">Theme</label>
            <div className="theme-grid">
              {themes.map((theme) => (
                <button
                  key={theme.value}
                  className={`theme-option ${settings.theme === theme.value ? 'active' : ''}`}
                  onClick={() => handleThemeChange(theme.value)}
                  data-theme={theme.value}
                >
                  {theme.name}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Colors (only show if custom theme selected) */}
          {settings.theme === 'custom' && (
            <div className="settings-section">
              <label className="settings-label">Custom Colors</label>
              <div className="color-picker-group">
                <div className="color-picker-item">
                  <label>Primary Color</label>
                  <div className="color-input-wrapper">
                    <input
                      type="color"
                      value={settings.customColors.primary}
                      onChange={(e) => handleColorChange('primary', e.target.value)}
                      className="color-picker"
                    />
                    <input
                      type="text"
                      value={settings.customColors.primary}
                      onChange={(e) => handleColorChange('primary', e.target.value)}
                      className="color-text-input"
                    />
                  </div>
                </div>
                <div className="color-picker-item">
                  <label>Secondary Color</label>
                  <div className="color-input-wrapper">
                    <input
                      type="color"
                      value={settings.customColors.secondary}
                      onChange={(e) => handleColorChange('secondary', e.target.value)}
                      className="color-picker"
                    />
                    <input
                      type="text"
                      value={settings.customColors.secondary}
                      onChange={(e) => handleColorChange('secondary', e.target.value)}
                      className="color-text-input"
                    />
                  </div>
                </div>
                <div className="color-picker-item">
                  <label>Background</label>
                  <div className="color-input-wrapper">
                    <input
                      type="color"
                      value={settings.customColors.background}
                      onChange={(e) => handleColorChange('background', e.target.value)}
                      className="color-picker"
                    />
                    <input
                      type="text"
                      value={settings.customColors.background}
                      onChange={(e) => handleColorChange('background', e.target.value)}
                      className="color-text-input"
                    />
                  </div>
                </div>
                <div className="color-picker-item">
                  <label>Text Color</label>
                  <div className="color-input-wrapper">
                    <input
                      type="color"
                      value={settings.customColors.text}
                      onChange={(e) => handleColorChange('text', e.target.value)}
                      className="color-picker"
                    />
                    <input
                      type="text"
                      value={settings.customColors.text}
                      onChange={(e) => handleColorChange('text', e.target.value)}
                      className="color-text-input"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Font Selection */}
          <div className="settings-section">
            <label className="settings-label">Passage Font</label>
            <select
              className="font-select"
              value={settings.passageFont}
              onChange={(e) => handleFontChange(e.target.value)}
            >
              {fonts.map((font) => (
                <option key={font} value={font} style={{ fontFamily: font }}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          {/* Text Size */}
          <div className="settings-section">
            <label className="settings-label">
              Text Size: {settings.textSize}%
            </label>
            <div className="slider-wrapper">
              <input
                type="range"
                min="70"
                max="150"
                value={settings.textSize}
                onChange={(e) => handleTextSizeChange(e.target.value)}
                className="size-slider"
              />
              <div className="slider-labels">
                <span>70%</span>
                <span>150%</span>
              </div>
            </div>
          </div>

          {/* Keyboard Layout */}
          <div className="settings-section">
            <label className="settings-label">Keyboard Layout</label>
            <div className="theme-grid">
              {keyboardLayouts.map((layout) => (
                <button
                  key={layout.value}
                  className={`theme-option ${settings.keyboardLayout === layout.value ? 'active' : ''}`}
                  onClick={() => handleKeyboardLayoutChange(layout.value)}
                >
                  {layout.name}
                </button>
              ))}
            </div>
          </div>

          {/* Keyboard Display Options */}
          <div className="settings-section">
            <label className="settings-label">Keyboard Display</label>
            <div className="toggle-group">
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={settings.showKeyboard}
                  onChange={() => handleToggleSetting('showKeyboard')}
                />
                <span>Show Keyboard</span>
              </label>
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={settings.showFingerGuides}
                  onChange={() => handleToggleSetting('showFingerGuides')}
                />
                <span>Show Finger Position Guides</span>
              </label>
            </div>
          </div>

          {/* Reset Button */}
          <div className="settings-section">
            <button className="reset-button" onClick={resetToDefaults}>
              Reset to Defaults
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

