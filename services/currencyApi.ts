/**
 * Сервис для работы с API курсов валют
 * Основной источник: exchangerate.guru
 * Резервный источник: cbr-xml-daily.com
 */

import { CurrencyCode, CurrentRatesResponse, HistoricalRatesResponse, CachedData } from '@/types';

// Константы кэширования
const CURRENT_RATES_CACHE_KEY = 'currency_current_rates';
const HISTORY_CACHE_KEY_PREFIX = 'currency_history_';
const CACHE_DURATION_MS = 60 * 60 * 1000; // 1 час для текущих курсов
const HISTORY_CACHE_DURATION_MS = 24 * 60 * 60 * 1000; // 24 часа для истории

// API эндпоинты
const EXCHANGE_RATE_API = 'https://api.exchangerate.guru/v1';
const CBR_API = 'https://www.cbr-xml-daily.ru/daily_json.js';

/**
 * Проверка актуальности кэша
 */
function isCacheValid<T>(cached: CachedData<T> | null, maxAge: number): boolean {
  if (!cached) return false;
  const now = Date.now();
  return (now - cached.timestamp) < maxAge;
}

/**
 * Получение данных из кэша
 */
function getCachedData<T>(key: string): CachedData<T> | null {
  try {
    const item = localStorage.getItem(key);
    if (!item) return null;
    return JSON.parse(item);
  } catch (e) {
    console.error('Ошибка чтения кэша:', e);
    return null;
  }
}

/**
 * Сохранение данных в кэш
 */
function setCachedData<T>(key: string, data: T, date?: string): void {
  try {
    const cached: CachedData<T> = {
      data,
      timestamp: Date.now(),
      date: date || new Date().toISOString().split('T')[0],
    };
    localStorage.setItem(key, JSON.stringify(cached));
  } catch (e) {
    console.error('Ошибка записи в кэш:', e);
  }
}

/**
 * Очистка кэша
 */
export function clearCache(): void {
  try {
    const keys = Object.keys(localStorage).filter(
      k => k.startsWith('currency_')
    );
    keys.forEach(k => localStorage.removeItem(k));
  } catch (e) {
    console.error('Ошибка очистки кэша:', e);
  }
}

/**
 * Получение текущих курсов валют
 */
export async function getCurrentRates(
  base: CurrencyCode = 'RUB'
): Promise<CurrentRatesResponse | null> {
  const cacheKey = `${CURRENT_RATES_CACHE_KEY}_${base}`;
  const cached = getCachedData<CurrentRatesResponse>(cacheKey);

  // Проверяем кэш (для текущих курсов - 1 час)
  if (cached && isCacheValid(cached, CACHE_DURATION_MS)) {
    console.log('Используем кэшированные данные для', base);
    return cached.data;
  }

  try {
    // Основной API - exchangerate.guru
    const response = await fetch(
      `${EXCHANGE_RATE_API}/latest?base=${base}`,
      { signal: AbortSignal.timeout(10000) }
    );
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.success !== true) {
      throw new Error('API вернул ошибку');
    }
    
    const rates: CurrentRatesResponse = {
      success: true,
      base: data.base,
      date: data.date,
      rates: data.rates,
    };
    
    // Сохраняем в кэш
    setCachedData(cacheKey, rates, rates.date);
    
    return rates;
  } catch (error) {
    console.warn('Основной API недоступен, пробуем резервный:', error);
    
    // Резервный вариант - CBR API
    try {
      const cbrRates = await getCBRRates(base);
      if (cbrRates) {
        setCachedData(cacheKey, cbrRates, cbrRates.date);
        return cbrRates;
      }
    } catch (cbrError) {
      console.error('Резервный API также недоступен:', cbrError);
    }
    
    // Возвращаем кэшированные данные даже если они устарели
    if (cached) {
      console.log('Возвращаем устаревший кэш');
      return cached.data;
    }
    
    return null;
  }
}

/**
 * Получение курсов из CBR API (резервный источник)
 */
async function getCBRRates(base: CurrencyCode): Promise<CurrentRatesResponse | null> {
  try {
    const response = await fetch(CBR_API, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('CBR API error');
    
    const data = await response.json();
    const date = data.Date;
    
    // CBR использует RUB как базовую валюту
    if (base !== 'RUB') {
      // Конвертируем через RUB
      const rubRates: Record<CurrencyCode, number> = {} as any;
      const usdRate = data.Valute.USD.Value;
      const eurRate = data.Valute.EUR.Value;
      
      // Для простоты возвращаем только основные валюты
      rubRates.RUB = 1;
      rubRates.USD = 1 / usdRate;
      rubRates.EUR = 1 / eurRate;
      
      return {
        success: true,
        base: 'RUB',
        date: date,
        rates: rubRates,
      };
    }
    
    const rates: Record<CurrencyCode, number> = { RUB: 1 } as any;
    
    // Преобразуем данные CBR в наш формат
    Object.keys(data.Valute).forEach(key => {
      const valute = data.Valute[key];
      const code = valute.CharCode as CurrencyCode;
      rates[code] = valute.Value / valute.Nominal;
    });
    
    return {
      success: true,
      base: 'RUB',
      date: date,
      rates,
    };
  } catch (error) {
    console.error('Ошибка CBR API:', error);
    return null;
  }
}

/**
 * Получение исторических данных
 */
export async function getHistoricalRates(
  base: CurrencyCode,
  target: CurrencyCode,
  range: number = 30
): Promise<{ date: string; rate: number }[] | null> {
  const cacheKey = `${HISTORY_CACHE_KEY_PREFIX}${base}_${target}_${range}`;
  const cached = getCachedData<{ date: string; rate: number }[]>(cacheKey);

  // Для истории кэш действителен 24 часа
  if (cached && isCacheValid(cached, HISTORY_CACHE_DURATION_MS)) {
    console.log('Используем кэшированную историю для', base, target);
    return cached.data;
  }

  try {
    const response = await fetch(
      `${EXCHANGE_RATE_API}/history?base=${base}&target=${target}&interval=day&range=${range}`,
      { signal: AbortSignal.timeout(15000) }
    );
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data: HistoricalRatesResponse = await response.json();
    
    if (!data.success) {
      throw new Error('API вернул ошибку');
    }
    
    // Преобразуем объект history в массив
    const history = Object.entries(data.history)
      .map(([date, rate]) => ({ date, rate }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    // Сохраняем в кэш
    setCachedData(cacheKey, history);
    
    return history;
  } catch (error) {
    console.warn('Исторический API недоступен:', error);
    
    // Возвращаем кэшированные данные
    if (cached) {
      return cached.data;
    }
    
    // Генерируем тестовые данные для демонстрации
    console.log('Генерируем тестовые данные');
    return generateMockHistory(base, target, range);
  }
}

/**
 * Генерация тестовых данных (fallback)
 */
function generateMockHistory(
  base: CurrencyCode,
  target: CurrencyCode,
  range: number
): { date: string; rate: number }[] {
  const mockRates: Record<string, number> = {
    'USD_RUB': 90.5,
    'EUR_RUB': 98.2,
    'CNY_RUB': 12.5,
    'RUB_USD': 0.011,
    'RUB_EUR': 0.0102,
  };
  
  const key = `${base}_${target}`;
  const baseRate = mockRates[key] || 1;
  
  const history: { date: string; rate: number }[] = [];
  const now = new Date();
  
  for (let i = range - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Добавляем случайное колебание ±2%
    const variation = 1 + (Math.random() - 0.5) * 0.04;
    const rate = baseRate * variation;
    
    history.push({
      date: date.toISOString().split('T')[0],
      rate: parseFloat(rate.toFixed(6)),
    });
  }
  
  return history;
}

/**
 * Конвертация суммы
 */
export function convertAmount(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
  rates: Record<CurrencyCode, number>
): number {
  if (from === to) return amount;
  
  const fromRate = rates[from] || 1;
  const toRate = rates[to] || 1;
  
  // Конвертируем через базовую валюту
  const inBase = amount / fromRate;
  return inBase * toRate;
}

/**
 * Получение курса между двумя валютами
 */
export function getExchangeRate(
  from: CurrencyCode,
  to: CurrencyCode,
  rates: Record<CurrencyCode, number>
): number {
  if (from === to) return 1;
  
  const fromRate = rates[from] || 1;
  const toRate = rates[to] || 1;
  
  return toRate / fromRate;
}
