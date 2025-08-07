import { useState, useMemo } from 'react';
import { useDebounce } from './useDebounce';

export const useSearch = (delay = 300) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  
  const debouncedSearchTerm = useDebounce(searchTerm, delay);

  const searchHelpers = useMemo(() => ({
    clearSearch: () => setSearchTerm(''),
    toggleSearch: () => {
      setShowSearch(prev => {
        if (prev) setSearchTerm('');
        return !prev;
      });
    }
  }), []);

  return {
    searchTerm,
    debouncedSearchTerm,
    showSearch,
    setSearchTerm,
    setShowSearch,
    ...searchHelpers
  };
};