import React, { Suspense, lazy } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

// Simple loading component
const LoadingSpinner = () => (
  <div className="loading-container">
    <div className="loading-spinner">
      <div className="spinner-ring"></div>
      <div className="spinner-ring"></div>
      <div className="spinner-ring"></div>
      <div className="spinner-ring"></div>
    </div>
    <p className="loading-text">Loading chat metrics...</p>
  </div>
);

// Simple error fallback
const ErrorFallback = ({ error, resetErrorBoundary }) => (
  <div className="error-boundary">
    <div className="error-content">
      <h2>Something went wrong</h2>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  </div>
);

const ChatMetricsDashboard = lazy(() => import('./components/ChatMetricsDashboard'));

function App() {
  return (
    <div className="app">
      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <ChatMetricsDashboard />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

export default App;