/**
 * Хук для получения и кэширования текущих курсов валют
 */
'use client';

import { useState, useEffect, useCallback } from 'react';
import { CurrencyCode, CurrentRatesResponse } from '@/types';
import { getCurrentRates } from '@/services/currencyApi';

interface UseCurrencyRatesReturn {
  rates: CurrentRatesResponse | null;
  isLoading: boolean;
  isError: boolean;
  baseCurrency: CurrencyCode;
  refreshRates: () => Promise<void>;
}

export function useCurrencyRates(
  baseCurrency: CurrencyCode = 'RUB'
): UseCurrencyRatesReturn {
  const [rates, setRates] = useState<CurrentRatesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const loadRates = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    
    try {
      const data = await getCurrentRates(baseCurrency);
      if (data) {
        setRates(data);
      } else {
        setIsError(true);
      }
    } catch (error) {
      console.error('Ошибка загрузки курсов:', error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, [baseCurrency]);

  useEffect(() => {
    loadRates();
  }, [loadRates]);

  return {
    rates,
    isLoading,
    isError,
    baseCurrency,
    refreshRates: loadRates,
  };
}
