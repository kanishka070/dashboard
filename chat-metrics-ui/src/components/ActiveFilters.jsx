import React from 'react';
import { IoClose } from 'react-icons/io5';
import { FILTER_COLUMNS, FILTER_OPERATORS } from '../constants/tableConstants';

const ActiveFilters = React.memo(({ filters, onRemoveFilter, onClearAll }) => {
  if (filters.length === 0) return null;

  return (
    <div className="active-filters">
      <div className="active-filters-header">
        <span>Active Filters:</span>
        <button className="clear-all-btn" onClick={onClearAll}>
          Clear All
        </button>
      </div>
      <div className="filter-tags">
        {filters.map(filter => (
          <div key={filter.id} className="filter-tag">
            <span>
              {FILTER_COLUMNS.find(col => col.key === filter.column)?.label} {' '}
              {FILTER_OPERATORS.find(op => op.key === filter.operator)?.label} {' '}
              "{filter.value}"
            </span>
            <button 
              className="remove-filter-btn"
              onClick={() => onRemoveFilter(filter.id)}
            >
              <IoClose />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
});

ActiveFilters.displayName = 'ActiveFilters';
export default ActiveFilters;