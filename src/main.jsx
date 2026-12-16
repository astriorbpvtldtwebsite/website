import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { logWebVitals } from './utils/webVitals.js';
import './index.css';

// index.html and the per-route files from scripts/prerender.mjs ship head tags marked
// data-rh="true" for crawlers that don't run JavaScript. Under React 19, react-helmet-async
// renders its own tags without removing these, so drop them before the app mounts to avoid
// duplicate <title>, description and canonical tags.
document.querySelectorAll('head [data-rh="true"]').forEach((el) => el.remove());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

// Monitor Web Vitals in development
logWebVitals();
