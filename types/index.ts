/**
 * Типы данных для приложения конвертера валют
 */

/** Код валюты (ISO 4217) */
export type CurrencyCode = 
  | 'RUB' | 'USD' | 'EUR' | 'CNY' | 'GBP' 
  | 'JPY' | 'KZT' | 'BYN' | 'UAH' | 'TRY'
  | 'GEL' | 'AMD' | 'AZN' | 'MDL' | 'UZS';

/** Информация о валюте */
export interface Currency {
  code: CurrencyCode;
  name: string;
  symbol: string;
}

/** Текущие курсы валют */
export interface CurrentRatesResponse {
  success: boolean;
  base: CurrencyCode;
  date: string;
  rates: Record<CurrencyCode, number>;
}

/** Исторические данные для графика */
export interface HistoricalRate {
  date: string;
  rate: number;
}

export interface HistoricalRatesResponse {
  success: boolean;
  base: CurrencyCode;
  target: CurrencyCode;
  history: Record<string, number>;
}

/** Кэшированные данные с метаданными */
export interface CachedData<T> {
  data: T;
  timestamp: number;
  date: string; // Дата данных (не кэша)
}

/** Пропсы для компонента ввода валюты */
export interface CurrencyInputProps {
  value: string;
  currency: CurrencyCode;
  onValueChange: (value: string) => void;
  onCurrencyChange: (currency: CurrencyCode) => void;
  currencies: Currency[];
  label: string;
  readOnly?: boolean;
}

/** Пропсы для компонента графика */
export interface ChartProps {
  data: HistoricalRate[];
  currencyPair: string;
  isDark: boolean;
}

/** Состояние приложения */
export interface AppState {
  fromCurrency: CurrencyCode;
  toCurrency: CurrencyCode;
  amount: string;
  chartCurrency: CurrencyCode;
}
