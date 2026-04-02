// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/main.jsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/globals.css';
import { setupMockAdapter } from './api/mockAdapter.js';

// Initialize mock API adapter if enabled in env
if (import.meta.env.VITE_USE_MOCK === 'true') {
  console.log('Mock API enabled. Intercepting /tasks calls...');
  setupMockAdapter();
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
