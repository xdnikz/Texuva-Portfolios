
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Framer Motion is loaded via a script tag in index.html,
// but we need to import its types for TypeScript.
// This is a common pattern for CDN-based libraries in a TS environment.
import type {} from 'framer-motion';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
