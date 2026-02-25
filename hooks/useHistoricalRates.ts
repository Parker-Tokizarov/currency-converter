/**
 * Хук для получения исторических данных курса
 */
'use client';

import { useState, useEffect, useCallback } from 'react';
import { CurrencyCode } from '@/types';
import { getHistoricalRates } from '@/services/currencyApi';

interface HistoricalRate {
  date: string;
  rate: number;
}

interface UseHistoricalRatesReturn {
  history: HistoricalRate[];
  isLoading: boolean;
  isError: boolean;
  refreshHistory: () => Promise<void>;
}

export function useHistoricalRates(
  base: CurrencyCode,
  target: CurrencyCode,
  range: number = 30
): UseHistoricalRatesReturn {
  const [history, setHistory] = useState<HistoricalRate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const loadHistory = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    
    try {
      const data = await getHistoricalRates(base, target, range);
      if (data) {
        setHistory(data);
      } else {
        setIsError(true);
      }
    } catch (error) {
      console.error('Ошибка загрузки истории:', error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, [base, target, range]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  return {
    history,
    isLoading,
    isError,
    refreshHistory: loadHistory,
  };
}
