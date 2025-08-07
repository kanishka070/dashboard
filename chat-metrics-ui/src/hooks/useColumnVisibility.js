import { useState, useMemo } from 'react';

export const useColumnVisibility = () => {
  const [columnVisibility, setColumnVisibility] = useState({
    totalChats: true,
    date: true,
    readChats: true,
    unreadChats: true,
    repeatedChats: true
  });

  const toggleColumnVisibility = (columnKey) => {
    setColumnVisibility(prev => ({
      ...prev,
      [columnKey]: !prev[columnKey]
    }));
  };

  const showAllColumns = () => {
    const newVisibility = {};
    Object.keys(columnVisibility).forEach(key => {
      newVisibility[key] = true;
    });
    setColumnVisibility(newVisibility);
  };

  const hideAllColumns = () => {
    const newVisibility = {};
    Object.keys(columnVisibility).forEach(key => {
      newVisibility[key] = false;
    });
    setColumnVisibility(newVisibility);
  };

  const visibleColumns = useMemo(() => 
    Object.entries(columnVisibility)
      .filter(([key, visible]) => visible)
      .map(([key]) => ({ 
        key, 
        label: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')
      }))
  , [columnVisibility]);

  return {
    columnVisibility,
    toggleColumnVisibility,
    showAllColumns,
    hideAllColumns,
    visibleColumns
  };
};