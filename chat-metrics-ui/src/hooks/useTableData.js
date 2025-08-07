import { useState, useEffect, useMemo } from 'react';
import { generateMockData } from '../utils/dataUtils';
import { formatDateVerbose } from '../utils/dateUtils';

export const useTableData = (timePeriod, dateRange) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const mockData = generateMockData();
        setData(mockData);
      } catch (err) {
        setError('Failed to load data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const currentDateRange = useMemo(() => {
    const now = new Date();
    
    switch (timePeriod) {
      case 'This Week': {
        const startOfWeek = new Date(now);
        const day = now.getDay();
        const diff = now.getDate() - day + (day === 0 ? -6 : 1);
        startOfWeek.setDate(diff);
        
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        
        return {
          start: startOfWeek,
          end: endOfWeek,
          display: `${formatDateVerbose(startOfWeek)} - ${formatDateVerbose(endOfWeek)}`
        };
      }
      case 'This Month': {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        
        return {
          start: startOfMonth,
          end: endOfMonth,
          display: `${formatDateVerbose(startOfMonth)} - ${formatDateVerbose(endOfMonth)}`
        };
      }
      case 'Custom': {
        if (dateRange && dateRange[0] && dateRange[1]) {
          return {
            start: dateRange[0],
            end: dateRange[1],
            display: `${formatDateVerbose(dateRange[0])} - ${formatDateVerbose(dateRange[1])}`
          };
        }
        return { start: null, end: null, display: 'Select date range' };
      }
      default:
        return { start: null, end: null, display: '' };
    }
  }, [timePeriod, dateRange]);

  return { data, loading, error, currentDateRange };
};