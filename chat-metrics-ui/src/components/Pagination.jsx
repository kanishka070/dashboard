import React, { memo, useMemo } from 'react';

const Pagination = memo(({
  currentPage,
  totalPages,
  rowsPerPage,
  totalEntries,
  startIndex,
  endIndex,
  onPageChange,
  onRowsPerPageChange,
  hasFilters
}) => {
  const getPaginationPages = useMemo(() => {
    const pages = [];
    const maxVisible = 5;
    const start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(totalPages, start + maxVisible - 1);
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }, [currentPage, totalPages]);

  const goToPage = (page) => {
    onPageChange(Math.max(1, Math.min(page, totalPages)));
  };

  return (
    <div className="pagination">
      <div className="pagination-info">
        <span>
          Showing data {startIndex} to {endIndex} of {totalEntries} entries
          {hasFilters && <span> (filtered)</span>}
        </span>
        <div className="rows-per-page">
          <span>Rows per page:</span>
          <select 
            value={rowsPerPage} 
            onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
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
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ‹
        </button>
        
        {getPaginationPages.map(page => (
          <button
            key={page}
            className={`page-btn ${currentPage === page ? 'active' : ''}`}
            onClick={() => goToPage(page)}
          >
            {String(page).padStart(2, '0')}
          </button>
        ))}
        
        {totalPages > 5 && currentPage < totalPages - 2 && (
          <>
            <span className="ellipsis">...</span>
            <button
              className="page-btn"
              onClick={() => goToPage(totalPages)}
            >
              {String(totalPages).padStart(2, '0')}
            </button>
          </>
        )}
        
        <button 
          className="page-btn nav-btn" 
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          ›
        </button>
      </div>
    </div>
  );
});

Pagination.displayName = 'Pagination';
export default Pagination;