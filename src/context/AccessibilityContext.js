import React, { createContext, useContext, useEffect, useState } from 'react';

const AccessibilityContext = createContext();

const FONT_MIN = 0.85; // relative scale
const FONT_MAX = 1.4;
const FONT_STEP = 0.1;

export function AccessibilityProvider({ children }) {
  const [fontScale, setFontScale] = useState(() => {
    const stored = localStorage.getItem('a11y_fontScale');
    return stored ? parseFloat(stored) : 1;
  });
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('a11y_contrast') === '1');

  useEffect(() => {
    document.documentElement.style.setProperty('--app-font-scale', fontScale.toString());
    localStorage.setItem('a11y_fontScale', fontScale.toString());
  }, [fontScale]);

  useEffect(() => {
    const cls = 'high-contrast';
    if (highContrast) document.documentElement.classList.add(cls); else document.documentElement.classList.remove(cls);
    localStorage.setItem('a11y_contrast', highContrast ? '1' : '0');
  }, [highContrast]);

  function increaseFont() { setFontScale(prev => Math.min(FONT_MAX, +(prev + FONT_STEP).toFixed(2))); }
  function decreaseFont() { setFontScale(prev => Math.max(FONT_MIN, +(prev - FONT_STEP).toFixed(2))); }
  function resetFont() { setFontScale(1); }
  function toggleContrast() { setHighContrast(c => !c); }

  return (
    <AccessibilityContext.Provider value={{ fontScale, increaseFont, decreaseFont, resetFont, highContrast, toggleContrast }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() { return useContext(AccessibilityContext); }
