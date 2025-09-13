import React, { useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import './A11yControls.css';

export default function A11yControls() {
  const { fontScale, increaseFont, decreaseFont, resetFont, highContrast, toggleContrast } = useAccessibility();
  const [open, setOpen] = useState(false);
  return (
    <div className="a11y-controls">
      <button
        className="btn a11y-trigger a11y-blue"
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => setOpen(o=>!o)}
        style={{ display: 'flex', alignItems: 'center', gap: 6 }}
      >
        <span role="img" aria-label="Accessibility" style={{fontSize: '1.1em'}}>♿</span> A11y
      </button>
      {open && (
        <div id="a11y-panel" className="a11y-panel" role="dialog" aria-label="Accessibility options">
          <div className="a11y-row icon-row">
            <span className="a11y-label">Text Size</span>
            <div className="icon-button-group" role="group" aria-label="Text size options">
              <button onClick={decreaseFont} disabled={fontScale <= 0.86} aria-label="Decrease text size" className="icon-btn">A-</button>
              <button onClick={resetFont} aria-label="Reset text size" className="icon-btn">A</button>
              <button onClick={increaseFont} disabled={fontScale >= 1.39} aria-label="Increase text size" className="icon-btn">A+</button>
            </div>
            <span className="metric" aria-hidden="true">{Math.round(fontScale*100)}%</span>
          </div>
          <div className="a11y-row icon-row">
            <span className="a11y-label">Contrast</span>
            <button onClick={toggleContrast} aria-pressed={highContrast} className="icon-btn contrast-btn" title="Toggle high contrast mode">{highContrast ? 'HC' : 'Std'}</button>
            <span className="metric" aria-hidden="true">{highContrast ? 'On' : 'Off'}</span>
          </div>
          <div className="a11y-row image-options">
            <span className="a11y-label">Options</span>
            <div className="image-sample-group" aria-label="Sample viewing options">
              <button className="image-sample" aria-label="Sample droplet icon" disabled>
                <span role="img" aria-hidden="true">💧</span>
              </button>
              <button className="image-sample" aria-label="Sample home icon" disabled>
                <span role="img" aria-hidden="true">🏠</span>
              </button>
              <button className="image-sample" aria-label="Sample location icon" disabled>
                <span role="img" aria-hidden="true">📍</span>
              </button>
            </div>
          </div>
          <div className="a11y-hint">Keyboard: Tab, Enter, Space, Esc</div>
        </div>
      )}
    </div>
  );
}
