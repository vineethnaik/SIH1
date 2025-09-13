import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { AccessibilityProvider } from './context/AccessibilityContext';
import reportWebVitals from './reportWebVitals';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
	<AccessibilityProvider>
		<App />
	</AccessibilityProvider>
);

reportWebVitals();
