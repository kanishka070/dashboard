import React from 'react';
import { BiTable } from 'react-icons/bi';

const Header = React.memo(({ currentDateRange }) => {
  return (
    <div className="header">
      <div className="header-left">
        <h1 className="title">Chat Metrics</h1>
        <p className="date-range">
          {currentDateRange?.display || 'Loading date range...'}
        </p>
      </div>
      <div className="header-right">
        <button className="table-view-btn" aria-label="Table View">
          <BiTable className="icon" />
          Table View
        </button>
      </div>
    </div>
  );
});

Header.displayName = 'Header';
export default Header;