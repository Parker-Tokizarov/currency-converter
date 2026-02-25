/**
 * Список доступных валют
 */
import { Currency, CurrencyCode } from '@/types';

export const currencies: Currency[] = [
  { code: 'RUB', name: 'Российский рубль', symbol: '₽' },
  { code: 'USD', name: 'Доллар США', symbol: '$' },
  { code: 'EUR', name: 'Евро', symbol: '€' },
  { code: 'CNY', name: 'Китайский юань', symbol: '¥' },
  { code: 'GBP', name: 'Британский фунт', symbol: '£' },
  { code: 'JPY', name: 'Японская иена', symbol: '¥' },
  { code: 'KZT', name: 'Казахстанский тенге', symbol: '₸' },
  { code: 'BYN', name: 'Белорусский рубль', symbol: 'Br' },
  { code: 'UAH', name: 'Украинская гривна', symbol: '₴' },
  { code: 'TRY', name: 'Турецкая лира', symbol: '₺' },
  { code: 'GEL', name: 'Грузинский лари', symbol: '₾' },
  { code: 'AMD', name: 'Армянский драм', symbol: '֏' },
  { code: 'AZN', name: 'Азербайджанский манат', symbol: '₼' },
  { code: 'MDL', name: 'Молдавский лей', symbol: 'L' },
  { code: 'UZS', name: 'Узбекский сум', symbol: "so'm" },
];

/** Валюты по умолчанию */
export const defaultFromCurrency: CurrencyCode = 'RUB';
export const defaultToCurrency: CurrencyCode = 'USD';
export const defaultChartCurrency: CurrencyCode = 'USD';

/**
 * Получить информацию о валюте по коду
 */
export function getCurrencyByCode(code: CurrencyCode): Currency | undefined {
  return currencies.find(c => c.code === code);
}

/**
 * Форматирование числа с учётом валюты
 */
export function formatCurrency(value: number, currencyCode: CurrencyCode): string {
  const currency = getCurrencyByCode(currencyCode);
  
  // Для валют с большим номиналом (UZS) не используем дробные
  const decimals = currencyCode === 'UZS' ? 0 : 2;
  
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Форматирование даты для отображения
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
  }).format(date);
}

/**
 * Форматирование полной даты
 */
export function formatDateFull(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Получение курса между двумя валютами
 */
export function getExchangeRate(
  from: string,
  to: string,
  rates: Record<string, number>
): number {
  if (from === to) return 1;
  
  const fromRate = rates[from] || 1;
  const toRate = rates[to] || 1;
  
  return toRate / fromRate;
}
