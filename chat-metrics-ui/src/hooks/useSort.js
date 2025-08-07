import { useState } from 'react';

export const useSort = () => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (key, direction = null) => {
    if (key === null) {
      setSortConfig({ key: null, direction: 'asc' });
      return;
    }

    if (direction) {
      setSortConfig({ key, direction });
    } else {
      setSortConfig(prevConfig => {
        let newDirection = 'asc';
        if (prevConfig.key === key && prevConfig.direction === 'asc') {
          newDirection = 'desc';
        }
        return { key, direction: newDirection };
      });
    }
  };

  return {
    sortConfig,
    handleSort
  };
};