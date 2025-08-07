import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { BiTable, BiSearch, BiFilter, BiDownload, BiColumns } from 'react-icons/bi';
import { IoChevronDown, IoChevronUp, IoClose, IoEyeOffOutline } from 'react-icons/io5';
import { MdPrint, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

// Custom styles for the date picker
const datePickerStyles = `
  .table-wrapper, .table-container {
    overflow: visible !important;
  }
  .date-picker-container {
    position: relative;
    display: inline-block;
  }

  .date-picker-trigger {
    margin-left: 10px;
    padding: 8px 12px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 14px;
    background-color: white;
    cursor: pointer;
    min-width: 200px;
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    color: #374151;
    font-weight: 400;
    letter-spacing: 0.1px;
  }

  .date-picker-calendar {
    position: absolute;
    top: 100%;
    left: 10px;
    margin-top: 4px;
    z-index: 1000;
    background: white;
    border: 1px solid #ccc;
    border-radius: 4px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }

  .date-picker-container .dropdown-arrow {
    margin-left: 8px;
  }

  .react-datepicker {
    font-family: inherit !important;
    border: none !important;
    box-shadow: none !important;
  }

  .react-datepicker__month-container {
    background: white;
  }

  .react-datepicker__header {
    background-color: #f8f9fa !important;
    border-bottom: 1px solid #e9ecef !important;
    padding: 10px !important;
  }

  .react-datepicker__day {
    margin: 2px !important;
    border-radius: 4px !important;
    width: 2rem !important;
    line-height: 2rem !important;
  }

  .react-datepicker__day:hover {
    background-color: #e9ecef !important;
  }

  .react-datepicker__day--selected,
  .react-datepicker__day--in-range {
    background-color: #0078d4 !important;
    color: white !important;
  }

  .react-datepicker__day--in-selecting-range {
    background-color: rgba(0, 120, 212, 0.2) !important;
  }

  .react-datepicker-popper {
    position: static !important;
    transform: none !important;
  }

  .date-picker-input:focus {
    outline: none;
    border-color: #0078d4;
    box-shadow: 0 0 0 2px rgba(0, 120, 212, 0.2);
  }

  .react-datepicker {
    font-family: inherit;
    border: 1px solid #ccc;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .react-datepicker__header {
    background-color: #f8f9fa;
    border-bottom: 1px solid #e9ecef;
    padding: 10px;
  }

  .react-datepicker__navigation {
    top: 15px;
  }

  .react-datepicker__month-select,
  .react-datepicker__year-select {
    padding: 4px;
    border-radius: 4px;
    border: 1px solid #ccc;
  }

  .react-datepicker__day {
    margin: 2px;
    border-radius: 4px;
    width: 2rem;
    line-height: 2rem;
  }

  .react-datepicker__day:hover {
    background-color: #e9ecef;
  }

  .react-datepicker__day--selected,
  .react-datepicker__day--in-range {
    background-color: #0078d4 !important;
    color: white !important;
  }

  .react-datepicker__day--in-selecting-range {
    background-color: rgba(0, 120, 212, 0.2);
  }

  .react-datepicker {
    position: absolute !important;
    top: calc(100% + 4px) !important;
    left: 10px !important;
    margin-top: 0 !important;
    z-index: 1000 !important;
    background: white !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15) !important;
    border-radius: 4px !important;
    border: 1px solid #ccc !important;
  }

  .react-datepicker-popper {
    position: static !important;
    transform: none !important;
  }
`;

// Add styles to document
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = datePickerStyles;
document.head.appendChild(styleSheet);

// Sample data
const SAMPLE_DATA = [
  // Last Month (July 2025) - 10 days
  { id: -1, totalChats: 39, date: '01-07-2025', readChats: 29, unreadChats: 10, repeatedChats: 7 },
  { id: -2, totalChats: 32, date: '02-07-2025', readChats: 29, unreadChats: 3, repeatedChats: 10 },
  { id: -3, totalChats: 22, date: '03-07-2025', readChats: 16, unreadChats: 6, repeatedChats: 9 },
  { id: -4, totalChats: 33, date: '04-07-2025', readChats: 18, unreadChats: 15, repeatedChats: 5 },
  { id: -5, totalChats: 37, date: '05-07-2025', readChats: 32, unreadChats: 5, repeatedChats: 10 },
  { id: -6, totalChats: 25, date: '06-07-2025', readChats: 16, unreadChats: 9, repeatedChats: 6 },
  { id: -7, totalChats: 30, date: '07-07-2025', readChats: 16, unreadChats: 14, repeatedChats: 9 },
  { id: -8, totalChats: 32, date: '08-07-2025', readChats: 27, unreadChats: 5, repeatedChats: 5 },
  { id: -9, totalChats: 23, date: '09-07-2025', readChats: 21, unreadChats: 2, repeatedChats: 9 },
  { id: -10, totalChats: 28, date: '10-07-2025', readChats: 25, unreadChats: 3, repeatedChats: 6 },

  // Last Week (July 30 - August 5, 2025)
  { id: 11, totalChats: 33, date: '30-07-2025', readChats: 28, unreadChats: 5, repeatedChats: 13 },
  { id: 12, totalChats: 38, date: '31-07-2025', readChats: 31, unreadChats: 7, repeatedChats: 10 },
  { id: 13, totalChats: 35, date: '01-08-2025', readChats: 25, unreadChats: 10, repeatedChats: 5 },
  { id: 14, totalChats: 40, date: '02-08-2025', readChats: 34, unreadChats: 6, repeatedChats: 14 },
  { id: 15, totalChats: 37, date: '03-08-2025', readChats: 21, unreadChats: 16, repeatedChats: 11 },
  { id: 16, totalChats: 27, date: '04-08-2025', readChats: 26, unreadChats: 1, repeatedChats: 6 },
  { id: 17, totalChats: 24, date: '05-08-2025', readChats: 24, unreadChats: 0, repeatedChats: 11 },

  // Original Data (August 10-19, 2025)
  { id: 1, totalChats: 29, date: '10-08-2025', readChats: 28, unreadChats: 1, repeatedChats: 11 },
  { id: 2, totalChats: 25, date: '11-08-2025', readChats: 20, unreadChats: 3, repeatedChats: 7 },
  { id: 3, totalChats: 31, date: '12-08-2025', readChats: 25, unreadChats: 4, repeatedChats: 9 },
  { id: 4, totalChats: 27, date: '13-08-2025', readChats: 22, unreadChats: 3, repeatedChats: 8 },
  { id: 5, totalChats: 33, date: '14-08-2025', readChats: 28, unreadChats: 3, repeatedChats: 11 },
  { id: 6, totalChats: 28, date: '15-08-2025', readChats: 24, unreadChats: 2, repeatedChats: 10 },
  { id: 7, totalChats: 35, date: '16-08-2025', readChats: 30, unreadChats: 3, repeatedChats: 12 },
  { id: 8, totalChats: 22, date: '17-08-2025', readChats: 18, unreadChats: 2, repeatedChats: 6 },
  { id: 9, totalChats: 26, date: '18-08-2025', readChats: 21, unreadChats: 3, repeatedChats: 8 },
  { id: 10, totalChats: 30, date: '19-08-2025', readChats: 25, unreadChats: 3, repeatedChats: 9 },
];


const FILTER_COLUMNS = [
  { key: 'totalChats', label: 'Total Chats' },
  { key: 'date', label: 'Date' },
  { key: 'readChats', label: 'Read Chats' },
  { key: 'unreadChats', label: 'Unread Chats' },
  { key: 'repeatedChats', label: 'Repeated Chats' }
];

const FILTER_OPERATORS = [
  { key: 'contains', label: 'contains' },
  { key: 'equals', label: 'equals' },
  { key: 'greater', label: 'greater than' },
  { key: 'less', label: 'less than' }
];

const ChatMetricsDashboard = () => {
  // Main state
  const [data] = useState(SAMPLE_DATA);
  const [timePeriod, setTimePeriod] = useState('This Week');
  const [dateRange, setDateRange] = useState([null, null]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  
  // Sort state
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  
  // Column visibility state
  const [columnVisibility, setColumnVisibility] = useState({
    totalChats: true,
    date: true,
    readChats: true,
    unreadChats: true,
    repeatedChats: true
  });
  
  // Filter state
  const [filters, setFilters] = useState([]);
  const [activeFilter, setActiveFilter] = useState({
    column: 'totalChats',
    operator: 'contains',
    value: ''
  });
  
  // Dropdown states
  const [dropdownStates, setDropdownStates] = useState({
    timePeriod: false,
    export: false,
    filter: false,
    manageColumns: false,
    sortDropdown: null,
    datePicker: false
  });

  // Ref for header cell to position portal dropdown
  const headerRefs = useRef({});
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

  // Get visible columns
  const visibleColumns = useMemo(() => 
    FILTER_COLUMNS.filter(col => columnVisibility[col.key])
  , [columnVisibility]);

  // Process data (filter, search, sort)
  const processedData = useMemo(() => {
    let result = [...data];

    // Get the date range based on selected time period
    let startDate, endDate;

    if (timePeriod === 'This Week' || !timePeriod) {
      // We're in August 6, 2025, so show August 4-10
      startDate = new Date(2025, 7, 4, 0, 0, 0); // August 4, 2025 (Monday)
      endDate = new Date(2025, 7, 10, 23, 59, 59); // August 10, 2025 (Sunday)
    } else if (timePeriod === 'This Month') {
      startDate = new Date(2025, 7, 1, 0, 0, 0); // August 1, 2025
      endDate = new Date(2025, 7, 31, 23, 59, 59); // August 31, 2025
    } else if (timePeriod === 'Custom' && dateRange[0] && dateRange[1]) {
      startDate = new Date(dateRange[0].setHours(0, 0, 0, 0));
      endDate = new Date(dateRange[1].setHours(23, 59, 59, 999));
    }

    // Apply date filtering
    if (startDate && endDate) {
      result = result.filter(item => {
        const [day, month, year] = item.date.split('-');
        const itemDate = new Date(year, month - 1, day, 12, 0, 0); // Set to noon to avoid timezone issues
        return itemDate >= startDate && itemDate <= endDate;
      });
    }

    // Apply search
    if (searchTerm) {
      result = result.filter(item =>
        Object.values(item).some(value =>
          value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Apply filters
    filters.forEach(filter => {
      if (filter.value) {
        result = result.filter(item => {
          const itemValue = item[filter.column];
          const filterValue = filter.value.toLowerCase();
          
          switch (filter.operator) {
            case 'contains':
              return itemValue.toString().toLowerCase().includes(filterValue);
            case 'equals':
              return itemValue.toString().toLowerCase() === filterValue;
            case 'greater':
              return parseFloat(itemValue) > parseFloat(filter.value);
            case 'less':
              return parseFloat(itemValue) < parseFloat(filter.value);
            default:
              return true;
          }
        });
      }
    });

    // Apply sorting
    if (sortConfig.key) {
      result.sort((a, b) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];
        
        if (sortConfig.key === 'date') {
          aVal = new Date(aVal.split('-').reverse().join('-')).getTime();
          bVal = new Date(bVal.split('-').reverse().join('-')).getTime();
        }
        
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, searchTerm, filters, sortConfig, timePeriod, dateRange]);

  // Pagination
  const totalPages = Math.ceil(processedData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, processedData.length);
  const currentData = processedData.slice(startIndex, endIndex);

  // Event handlers
  const handleDropdownToggle = useCallback((dropdownName) => {
    setDropdownStates(prev => {
      const newState = { ...prev };
      // Close all dropdowns
      Object.keys(newState).forEach(key => {
        newState[key] = key === dropdownName ? !prev[key] : false;
      });
      return newState;
    });
  }, []);

  const handleSort = useCallback((columnKey) => {
    setSortConfig(prev => {
      if (prev.key === columnKey) {
        if (prev.direction === 'asc') {
          return { key: columnKey, direction: 'desc' };
        } else {
          return { key: null, direction: 'asc' };
        }
      } else {
        return { key: columnKey, direction: 'asc' };
      }
    });
  }, []);

  const handleSortOption = useCallback((columnKey, direction) => {
    if (direction === 'none') {
      setSortConfig({ key: null, direction: 'asc' });
    } else {
      setSortConfig({ key: columnKey, direction });
    }
    setDropdownStates(prev => ({ ...prev, sortDropdown: null }));
  }, []);

  const handleColumnToggle = useCallback((columnKey) => {
    setColumnVisibility(prev => ({
      ...prev,
      [columnKey]: !prev[columnKey]
    }));
  }, []);

  const handleShowAllColumns = useCallback(() => {
    const newVisibility = {};
    FILTER_COLUMNS.forEach(col => {
      newVisibility[col.key] = true;
    });
    setColumnVisibility(newVisibility);
  }, []);

  const handleHideAllColumns = useCallback(() => {
    const newVisibility = {};
    FILTER_COLUMNS.forEach(col => {
      newVisibility[col.key] = false;
    });
    setColumnVisibility(newVisibility);
  }, []);

  const handleAddFilter = useCallback(() => {
    if (activeFilter.value.trim()) {
      setFilters(prev => [...prev, { ...activeFilter, id: Date.now() }]);
      setActiveFilter({ column: 'totalChats', operator: 'contains', value: '' });
      setDropdownStates(prev => ({ ...prev, filter: false }));
    }
  }, [activeFilter]);

  const handleRemoveFilter = useCallback((filterId) => {
    setFilters(prev => prev.filter(filter => filter.id !== filterId));
  }, []);

  const handleClearAllFilters = useCallback(() => {
    setFilters([]);
  }, []);

  const handleExport = useCallback((type) => {
    if (type === 'csv') {
      const headers = visibleColumns.map(col => col.label);
      const csvContent = [
        headers,
        ...currentData.map(row => visibleColumns.map(col => {
          if (col.key === 'date') {
            // Format date as '="dd-mm-yyyy"' to force Excel to treat as text
            const [day, month, year] = row[col.key].split('-');
            return `="${day}-${month}-${year}"`;
          }
          return row[col.key];
        }))
      ].map(row => row.join(',')).join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'chat-metrics.csv';
      a.click();
      window.URL.revokeObjectURL(url);
    } else if (type === 'print') {
      window.print();
    }
    setDropdownStates(prev => ({ ...prev, export: false }));
  }, [currentData, visibleColumns]);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  }, [totalPages]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container') && !event.target.closest('.date-picker-container')) {
        setDropdownStates({
          timePeriod: false,
          export: false,
          filter: false,
          manageColumns: false,
          sortDropdown: null,
          datePicker: false
        });
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Pagination pages
  const getPaginationPages = () => {
    const pages = [];
    const maxVisible = 5;
    const start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(totalPages, start + maxVisible - 1);
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="metrics-container">
      {/* Header */}
      <div className="header">
        <div className="header-left">
          <h1 className="title">Chat Metrics</h1>
          <p className="date-range">
            {(() => {
              const formatDate = (date) => {
                return date.toLocaleDateString('en-US', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric'
                });
              };

              if (timePeriod === 'This Week' || !timePeriod) {
                const startDate = new Date(2025, 7, 4); // August 4, 2025 (Monday)
                const endDate = new Date(2025, 7, 10);  // August 10, 2025 (Sunday)
                return `${formatDate(startDate)} - ${formatDate(endDate)}`;
              } else if (timePeriod === 'This Month') {
                const startDate = new Date(2025, 7, 1);  // August 1, 2025
                const endDate = new Date(2025, 7, 31);   // August 31, 2025
                return `${formatDate(startDate)} - ${formatDate(endDate)}`;
              } else if (timePeriod === 'Custom' && dateRange[0] && dateRange[1]) {
                return `${formatDate(dateRange[0])} - ${formatDate(dateRange[1])}`;
              }
              return '';
            })()}
          </p>
        </div>
        <div className="header-right">
          <button className="table-view-btn">
            <BiTable className="icon" />
            Table View
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="controls">
        <div className="left-controls">
          <div className="dropdown-container">
            <button 
              className="dropdown-button"
              onClick={() => handleDropdownToggle('timePeriod')}
            >
              {timePeriod} <IoChevronDown className="dropdown-arrow" />
            </button>
            {dropdownStates.timePeriod && (
              <div className="dropdown-menu">
                <div className="dropdown-item" onClick={() => {
                  setTimePeriod('This Week');
                  handleDropdownToggle('');
                }}>
                  This Week
                </div>
                <div className="dropdown-item" onClick={() => {
                  setTimePeriod('This Month');
                  handleDropdownToggle('');
                }}>
                  This Month
                </div>
                <div className="dropdown-item" onClick={() => {
                  setTimePeriod('Custom');
                  handleDropdownToggle('');
                }}>
                  Custom
                </div>
              </div>
            )}
          </div>
          
          {timePeriod === 'Custom' && (
            <div className="date-picker-container">
              <button 
                className="date-picker-trigger"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDropdownToggle('datePicker');
                }}
              >
                {dateRange[0] && dateRange[1]
                  ? `${dateRange[0].toLocaleDateString()} - ${dateRange[1].toLocaleDateString()}`
                  : "Select date range"}
                <IoChevronDown className="dropdown-arrow" />
              </button>
              {dropdownStates.datePicker && (
                <div className="date-picker-calendar">
                  <DatePicker
                    inline
                    selectsRange
                    selected={dateRange[0]}
                    startDate={dateRange[0]}
                    endDate={dateRange[1]}
                    onChange={(dates) => {
                      setDateRange(dates);
                      // If both dates are selected, set them to start and end of day respectively
                      if (dates[0] && dates[1]) {
                        const [start, end] = dates;
                        start.setHours(0, 0, 0, 0);
                        end.setHours(23, 59, 59, 999);
                        handleDropdownToggle(''); // Close the calendar after selection
                      }
                    }}
                    monthsShown={1}
                    showMonthDropdown
                    showYearDropdown
                    dateFormat="dd MMM yyyy"
                    calendarStartDay={1}
                    minDate={new Date(2025, 0, 1)}
                    maxDate={new Date(2025, 11, 31)}
                    popperModifiers={[
                      {
                        name: 'preventOverflow',
                        options: {
                          padding: 10
                        }
                      }
                    ]}
                  />
                </div>
              )}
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
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
          )}
          
          <div className="action-buttons">
            {/* Search Button */}
            <div className="animated-button-container">
              <button 
                className={`animated-action-btn ${showSearch ? 'active' : ''}`}
                onClick={() => setShowSearch(!showSearch)}
                title="Search"
              >
                <BiSearch className="button-icon" />
                <span className="button-label">Search</span>
              </button>
            </div>
            
            {/* Filter Button */}
            <div className="dropdown-container filter-container">
              <div className="animated-button-container">
                <button 
                  className={`animated-action-btn ${filters.length > 0 || dropdownStates.filter ? 'active' : ''}`}
                  onClick={() => handleDropdownToggle('filter')}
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
                      onClick={() => handleDropdownToggle('')}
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
                          onChange={(e) => setActiveFilter({...activeFilter, column: e.target.value})}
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
                          onChange={(e) => setActiveFilter({...activeFilter, operator: e.target.value})}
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
                          onChange={(e) => setActiveFilter({...activeFilter, value: e.target.value})}
                          placeholder="Filter value"
                          className="filter-input"
                          onKeyPress={(e) => e.key === 'Enter' && handleAddFilter()}
                        />
                      </div>
                    </div>
                    
                    <div className="filter-actions">
                      <button 
                        className="add-filter-btn"
                        onClick={handleAddFilter}
                        disabled={!activeFilter.value.trim()}
                      >
                        Add Filter
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Manage Columns Button */}
            <div className="dropdown-container">
              <div className="animated-button-container">
                <button 
                  className={`animated-action-btn ${dropdownStates.manageColumns ? 'active' : ''}`}
                  onClick={() => handleDropdownToggle('manageColumns')}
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
                      onClick={() => handleDropdownToggle('')}
                    >
                      <IoClose />
                    </button>
                  </div>
                  
                  <div className="manage-columns-content">
                    <div className="column-controls">
                      <button className="column-control-btn" onClick={handleShowAllColumns}>
                        <MdVisibility className="control-icon" />
                        Show All
                      </button>
                      <button className="column-control-btn" onClick={handleHideAllColumns}>
                        <MdVisibilityOff className="control-icon" />
                        Hide All
                      </button>
                    </div>
                    
                    <div className="columns-list">
                      {FILTER_COLUMNS.map(column => (
                        <div key={column.key} className="column-item">
                          <label className="column-checkbox-label">
                            <input
                              type="checkbox"
                              checked={columnVisibility[column.key]}
                              onChange={() => handleColumnToggle(column.key)}
                              className="column-checkbox"
                            />
                            <span className="column-name">{column.label}</span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Export Button */}
            <div className="dropdown-container">
              <div className="animated-button-container">
                <button 
                  className={`animated-action-btn ${dropdownStates.export ? 'active' : ''}`}
                  onClick={() => handleDropdownToggle('export')}
                  title="Export"
                >
                  <BiDownload className="button-icon" />
                  <span className="button-label">Export</span>
                </button>
              </div>
              
              {dropdownStates.export && (
                <div className="dropdown-menu export-dropdown">
                  <div className="dropdown-item" onClick={() => handleExport('csv')}>
                    <BiDownload className="dropdown-icon" />
                    Download as CSV
                  </div>
                  <div className="dropdown-item" onClick={() => handleExport('print')}>
                    <MdPrint className="dropdown-icon" />
                    Print
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Active Filters */}
      {filters.length > 0 && (
        <div className="active-filters">
          <div className="active-filters-header">
            <span>Active Filters:</span>
            <button className="clear-all-btn" onClick={handleClearAllFilters}>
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
                  onClick={() => handleRemoveFilter(filter.id)}
                >
                  <IoClose />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="table-wrapper">
        <div className="table-container">
          <table className="metrics-table">
            <thead>
              <tr>
                {visibleColumns.map((column) => (
                  <th
                    key={column.key}
                    className="sortable-header"
                    ref={el => headerRefs.current[column.key] = el}
                  >
                    <div className="th-content">
                      <span className="header-text">
                        {column.label}
                      </span>
                      <button
                        className="sort-dropdown-toggle"
                        onClick={e => {
                          e.stopPropagation();
                          if (dropdownStates.sortDropdown !== column.key) {
                            const rect = headerRefs.current[column.key]?.getBoundingClientRect();
                            setDropdownPosition({
                              top: rect.bottom + window.scrollY,
                              left: rect.left + window.scrollX,
                              width: Math.max(180, rect.width)
                            });
                          }
                          setDropdownStates(prev => ({
                            ...prev,
                            sortDropdown: prev.sortDropdown === column.key ? null : column.key
                          }));
                        }}
                      >
                        <IoChevronDown className={`sort-arrow ${dropdownStates.sortDropdown === column.key ? 'open' : ''}`} />
                      </button>
                      {/* Portal Dropdown */}
                      {dropdownStates.sortDropdown === column.key && typeof window !== 'undefined' && createPortal(
                        <div
                          className="sort-dropdown-menu"
                          style={{
                            position: 'absolute',
                            top: dropdownPosition.top,
                            left: dropdownPosition.left,
                            minWidth: dropdownPosition.width,
                            maxWidth: 260,
                            zIndex: 9999
                          }}
                          onClick={e => e.stopPropagation()}
                        >
                          <button
                            className={`sort-dropdown-item ${sortConfig.key === column.key && sortConfig.direction === 'asc' ? 'active' : ''}`}
                            onMouseDown={e => { e.preventDefault(); handleSortOption(column.key, 'asc'); }}
                          >
                            <IoChevronUp className="sort-option-icon" />
                            Sort ascending
                          </button>
                          <button
                            className={`sort-dropdown-item ${sortConfig.key === column.key && sortConfig.direction === 'desc' ? 'active' : ''}`}
                            onMouseDown={e => { e.preventDefault(); handleSortOption(column.key, 'desc'); }}
                          >
                            <IoChevronDown className="sort-option-icon" />
                            Sort descending
                          </button>
                          <button
                            className={`sort-dropdown-item ${!(sortConfig.key === column.key) ? 'active' : ''}`}
                            onMouseDown={e => { e.preventDefault(); handleSortOption(column.key, 'none'); }}
                          >
                            No sort
                          </button>
                          <div className="sort-dropdown-divider"></div>
                          <button
                            className="sort-dropdown-item hide-column-item"
                            style={{ color: 'red' }}
                            onMouseDown={e => { e.preventDefault(); handleColumnToggle(column.key); }}
                          >
                            <IoEyeOffOutline className="sort-option-icon" />
                            Hide column
                          </button>
                        </div>,
                        document.body
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentData.length > 0 ? (
                currentData.map((row) => (
                  <tr key={row.id}>
                    {visibleColumns.map(({ key }) => (
                      <td key={key}>{row[key]}</td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={visibleColumns.length} className="no-data">
                    No data found for selected criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <div className="pagination-info">
          <span>
            Showing data {startIndex + 1} to {endIndex} of {processedData.length} entries
            {(filters.length > 0 || searchTerm) && <span> (filtered)</span>}
          </span>
          <div className="rows-per-page">
            <span>Rows per page:</span>
            <select 
              value={rowsPerPage} 
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="rows-select"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
        
        <div className="pagination-controls">
          <button 
            className="page-btn nav-btn" 
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ‹
          </button>
          
          {getPaginationPages().map(page => (
            <button
              key={page}
              className={`page-btn ${currentPage === page ? 'active' : ''}`}
              onClick={() => handlePageChange(page)}
            >
              {String(page).padStart(2, '0')}
            </button>
          ))}
          
          {totalPages > 5 && currentPage < totalPages - 2 && (
            <>
              <span className="ellipsis">...</span>
              <button
                className="page-btn"
                onClick={() => handlePageChange(totalPages)}
              >
                {String(totalPages).padStart(2, '0')}
              </button>
            </>
          )}
          
          <button 
            className="page-btn nav-btn" 
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatMetricsDashboard;