import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { initDarkMode } from './utils/darkMode';
import App from './App';

// Initialize dark mode
initDarkMode();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
