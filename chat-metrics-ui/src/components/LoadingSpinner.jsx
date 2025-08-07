import React, { memo } from 'react';

const LoadingSpinner = memo(() => (
  <div className="loading-container" role="status" aria-label="Loading">
    <div className="loading-spinner">
      <div className="spinner-ring"></div>
      <div className="spinner-ring"></div>
      <div className="spinner-ring"></div>
      <div className="spinner-ring"></div>
    </div>
    <p className="loading-text">Loading chat metrics...</p>
  </div>
));

LoadingSpinner.displayName = 'LoadingSpinner';
export default LoadingSpinner;