'use client';

import { useState, useEffect, useCallback } from 'react';

const HISTORY_KEY = 'goxreme_viewing_history';
const MAX_HISTORY_SIZE = 10;

export function useViewingHistory() {
  const [viewingHistory, setViewingHistory] = useState<string[]>([]);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(HISTORY_KEY);
      if (storedHistory) {
        setViewingHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error('Failed to load viewing history from localStorage', error);
    }
  }, []);

  const addProductToHistory = useCallback((productId: string) => {
    setViewingHistory((prevHistory) => {
      const newHistory = [productId, ...prevHistory.filter((id) => id !== productId)];
      const trimmedHistory = newHistory.slice(0, MAX_HISTORY_SIZE);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmedHistory));
      } catch (error) {
        console.error('Failed to save viewing history to localStorage', error);
      }
      return trimmedHistory;
    });
  }, []);

  return { viewingHistory, addProductToHistory };
}
