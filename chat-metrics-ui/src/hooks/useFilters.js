import { useState } from 'react';

export const useFilters = () => {
  const [filters, setFilters] = useState([]);
  const [activeFilter, setActiveFilter] = useState({
    column: 'totalChats',
    operator: 'contains',
    value: ''
  });

  const addFilter = () => {
    if (activeFilter.value.trim()) {
      setFilters(prev => [...prev, { ...activeFilter, id: Date.now() }]);
      setActiveFilter({ column: 'totalChats', operator: 'contains', value: '' });
    }
  };

  const removeFilter = (filterId) => {
    setFilters(prev => prev.filter(filter => filter.id !== filterId));
  };

  const clearAllFilters = () => {
    setFilters([]);
  };

  return {
    filters,
    activeFilter,
    setActiveFilter,
    addFilter,
    removeFilter,
    clearAllFilters
  };
};