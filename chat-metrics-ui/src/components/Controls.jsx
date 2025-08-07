import React, { useRef, useEffect } from 'react';
import { BiSearch, BiFilter, BiDownload, BiColumns } from 'react-icons/bi';
import { IoChevronDown, IoClose } from 'react-icons/io5';
import { MdPrint, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { FILTER_COLUMNS, FILTER_OPERATORS } from '../constants/tableConstants';

const Controls = React.memo(({
  timePeriod,
  dateRange,
  searchTerm,
  showSearch,
  filters,
  activeFilter,
  dropdownStates,
  onTimePeriodChange,
  onSearchChange,
  onSearchToggle,
  onFilterAdd,
  onFilterChange,
  onDropdownToggle,
  columnVisibility,
  onColumnVisibilityToggle,
  onShowAllColumns,
  onHideAllColumns,
  onExport
}) => {
  const timePeriodRef = useRef(null);
  const filterRef = useRef(null);
  const manageColumnsRef = useRef(null);
  const exportRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (timePeriodRef.current && !timePeriodRef.current.contains(event.target)) {
        onDropdownToggle('');
      }
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        onDropdownToggle('');
      }
      if (manageColumnsRef.current && !manageColumnsRef.current.contains(event.target)) {
        onDropdownToggle('');
      }
      if (exportRef.current && !exportRef.current.contains(event.target)) {
        onDropdownToggle('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onDropdownToggle]);

  const [startDate, endDate] = dateRange;

  return (
    <div className="controls">
      <div className="left-controls">
        <div className="dropdown-container" ref={timePeriodRef}>
          <button 
            className="dropdown-button"
            onClick={() => onDropdownToggle('timePeriod')}
          >
            {timePeriod} <IoChevronDown className="dropdown-arrow" />
          </button>
          {dropdownStates.timePeriod && (
            <div className="dropdown-menu">
              <div 
                className="dropdown-item"
                onClick={() => onTimePeriodChange('This Week')}
              >
                This Week
              </div>
              <div 
                className="dropdown-item"
                onClick={() => onTimePeriodChange('This Month')}
              >
                This Month
              </div>
              <div 
                className="dropdown-item"
                onClick={() => onTimePeriodChange('Custom')}
              >
                Custom
              </div>
            </div>
          )}
        </div>
        
        {timePeriod === 'Custom' && (
          <div className="date-picker-container">
            <DatePicker
              selectsRange={true}
              startDate={startDate}
              endDate={endDate}
              onChange={(update) => onTimePeriodChange('Custom', update)}
              placeholderText="Select date range"
              className="date-picker-input"
              dateFormat="dd-MM-yyyy"
              maxDate={new Date()}
            />
          </div>
        )}
      </div>
      
      <div className="right-controls">
        {showSearch && (
          <input
            type="text"
            className="search-input"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            autoFocus
          />
        )}
        
        <div className="action-buttons">
          <div className="animated-button-container">
            <button 
              className={`animated-action-btn ${showSearch ? 'active' : ''}`}
              onClick={onSearchToggle}
              title="Search"
            >
              <BiSearch className="button-icon" />
              <span className="button-label">Search</span>
            </button>
          </div>
          
          <div className="dropdown-container filter-container" ref={filterRef}>
            <div className="animated-button-container">
              <button 
                className={`animated-action-btn ${filters.length > 0 || dropdownStates.filter ? 'active' : ''}`}
                onClick={() => onDropdownToggle('filter')}
                title="Filter"
              >
                <BiFilter className="button-icon" />
                <span className="button-label">Filter</span>
              </button>
            </div>
            
            {dropdownStates.filter && (
              <div className="filter-dropdown">
                <div className="filter-header">
                  <span>Add Filter</span>
                  <button 
                    className="close-filter-btn"
                    onClick={() => onDropdownToggle('')}
                  >
                    <IoClose />
                  </button>
                </div>
                
                <div className="filter-form">
                  <div className="filter-row">
                    <div className="filter-group">
                      <label>Column</label>
                      <select
                        value={activeFilter.column}
                        onChange={(e) => onFilterChange({...activeFilter, column: e.target.value})}
                        className="filter-select"
                      >
                        {FILTER_COLUMNS.map(col => (
                          <option key={col.key} value={col.key}>
                            {col.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="filter-group">
                      <label>Operator</label>
                      <select
                        value={activeFilter.operator}
                        onChange={(e) => onFilterChange({...activeFilter, operator: e.target.value})}
                        className="filter-select"
                      >
                        {FILTER_OPERATORS.map(op => (
                          <option key={op.key} value={op.key}>
                            {op.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="filter-group">
                      <label>Value</label>
                      <input
                        type="text"
                        value={activeFilter.value}
                        onChange={(e) => onFilterChange({...activeFilter, value: e.target.value})}
                        placeholder={activeFilter.column === 'date' ? 'dd-mm-yyyy or partial' : 'Filter value'}
                        className="filter-input"
                        onKeyPress={(e) => e.key === 'Enter' && activeFilter.value.trim() && onFilterAdd()}
                      />
                    </div>
                  </div>
                  
                  <div className="filter-actions">
                    <button 
                      className="add-filter-btn"
                      onClick={onFilterAdd}
                      disabled={!activeFilter.value.trim()}
                    >
                      Add Filter
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="dropdown-container" ref={manageColumnsRef}>
            <div className="animated-button-container">
              <button 
                className={`animated-action-btn ${dropdownStates.manageColumns ? 'active' : ''}`}
                onClick={() => onDropdownToggle('manageColumns')}
                title="Manage Columns"
              >
                <BiColumns className="button-icon" />
                <span className="button-label">Columns</span>
              </button>
            </div>
            
            {dropdownStates.manageColumns && (
              <div className="manage-columns-dropdown">
                <div className="manage-columns-header">
                  <span>Manage Columns</span>
                  <button 
                    className="close-filter-btn"
                    onClick={() => onDropdownToggle('')}
                  >
                    <IoClose />
                  </button>
                </div>
                
                <div className="manage-columns-content">
                  <div className="column-controls">
                    <button className="column-control-btn" onClick={onShowAllColumns}>
                      <MdVisibility className="control-icon" />
                      Show All
                    </button>
                    <button className="column-control-btn" onClick={onHideAllColumns}>
                      <MdVisibilityOff className="control-icon" />
                      Hide All
                    </button>
                  </div>
                  
                  <div className="columns-list">
                    {Object.entries(columnVisibility).map(([key, visible]) => (
                      <div key={key} className="column-item">
                        <label className="column-checkbox-label">
                          <input
                            type="checkbox"
                            checked={visible}
                            onChange={() => onColumnVisibilityToggle(key)}
                            className="column-checkbox"
                          />
                          <span className="column-name">
                            {FILTER_COLUMNS.find(col => col.key === key)?.label || key}
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="dropdown-container" ref={exportRef}>
            <div className="animated-button-container">
              <button 
                className={`animated-action-btn ${dropdownStates.export ? 'active' : ''}`}
                onClick={() => onDropdownToggle('export')}
                title="Export"
              >
                <BiDownload className="button-icon" />
                <span className="button-label">Export</span>
              </button>
            </div>
            
            {dropdownStates.export && (
              <div className="dropdown-menu export-dropdown">
                <div className="dropdown-item" onClick={() => onExport('csv')}>
                  <BiDownload className="dropdown-icon" />
                  Download as CSV
                </div>
                <div className="dropdown-item" onClick={() => onExport('print')}>
                  <MdPrint className="dropdown-icon" />
                  Print
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

Controls.displayName = 'Controls';
export default Controls;