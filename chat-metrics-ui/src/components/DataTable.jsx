import React, { memo, useMemo } from 'react';
import { IoChevronDown, IoChevronUp, IoEyeOffOutline } from 'react-icons/io5';
import TableRow from './TableRow';

const DataTable = memo(({
  data,
  visibleColumns,
  sortConfig,
  onSort,
  onHideColumn,
  openSortDropdown,
  onSortDropdownToggle
}) => {
  const sortedColumns = useMemo(() => 
    visibleColumns.map(column => ({
      ...column,
      isSorted: sortConfig.key === column.key,
      sortDirection: sortConfig.key === column.key ? sortConfig.direction : null
    }))
  , [visibleColumns, sortConfig]);

  const renderTableHeader = useMemo(() => (
    <thead>
      <tr>
        {sortedColumns.map((column) => (
          <TableHeader
            key={column.key}
            column={column}
            onSort={onSort}
            onHideColumn={onHideColumn}
            isDropdownOpen={openSortDropdown === column.key}
            onDropdownToggle={onSortDropdownToggle}
          />
        ))}
      </tr>
    </thead>
  ), [sortedColumns, onSort, onHideColumn, openSortDropdown, onSortDropdownToggle]);

  const renderTableBody = useMemo(() => (
    <tbody>
      {data.length > 0 ? (
        data.map((row, index) => (
          <TableRow
            key={row.id || index}
            row={row}
            columns={visibleColumns}
            index={index}
          />
        ))
      ) : (
        <tr>
          <td colSpan={visibleColumns.length} className="no-data">
            No data found for selected criteria
          </td>
        </tr>
      )}
    </tbody>
  ), [data, visibleColumns]);

  return (
    <div className="table-wrapper">
      <div className="table-container" role="region" aria-label="Chat metrics table">
        <table className="metrics-table" role="table">
          {renderTableHeader}
          {renderTableBody}
        </table>
      </div>
    </div>
  );
});

const TableHeader = memo(({ 
  column, 
  onSort, 
  onHideColumn, 
  isDropdownOpen, 
  onDropdownToggle 
}) => {
  const handleSort = () => onSort(column.key);
  const handleDropdownToggle = (e) => {
    e.stopPropagation();
    onDropdownToggle(column.key);
  };

  const handleSortOption = (direction) => {
    if (direction === 'none') {
      onSort(null);
    } else {
      onSort(column.key, direction);
    }
  };

  return (
    <th className="sortable-header" role="columnheader">
      <div className="th-content">
        <span 
          className="header-text" 
          onClick={handleSort}
          onKeyDown={(e) => e.key === 'Enter' && handleSort()}
          role="button"
          tabIndex={0}
          aria-sort={
            column.isSorted 
              ? column.sortDirection === 'asc' ? 'ascending' : 'descending'
              : 'none'
          }
        >
          {column.label}
        </span>
        
        <button 
          className="sort-dropdown-toggle"
          onClick={handleDropdownToggle}
          aria-label={`Sort options for ${column.label}`}
          aria-expanded={isDropdownOpen}
          aria-haspopup="menu"
        >
          <IoChevronDown className={`sort-arrow ${isDropdownOpen ? 'open' : ''}`} />
        </button>
        
        {isDropdownOpen && (
          <div className="sort-dropdown-menu" role="menu" onClick={(e) => e.stopPropagation()}>
            <button
              className={`sort-dropdown-item ${column.isSorted && column.sortDirection === 'asc' ? 'active' : ''}`}
              onClick={() => handleSortOption('asc')}
              role="menuitem"
            >
              <IoChevronUp className="sort-option-icon" />
              Sort ascending
            </button>
            <button
              className={`sort-dropdown-item ${column.isSorted && column.sortDirection === 'desc' ? 'active' : ''}`}
              onClick={() => handleSortOption('desc')}
              role="menuitem"
            >
              <IoChevronDown className="sort-option-icon" />
              Sort descending
            </button>
            <button
              className={`sort-dropdown-item ${!column.isSorted ? 'active' : ''}`}
              onClick={() => handleSortOption('none')}
              role="menuitem"
            >
              No sort
            </button>
            <div className="sort-dropdown-divider" role="separator"></div>
            <button
              className="sort-dropdown-item hide-column-item"
              onClick={() => onHideColumn(column.key)}
              role="menuitem"
            >
              <IoEyeOffOutline className="sort-option-icon" />
              Hide column
            </button>
          </div>
        )}
      </div>
    </th>
  );
});

DataTable.displayName = 'DataTable';
TableHeader.displayName = 'TableHeader';

export default DataTable;