/**
 * Выпадающий список выбора валюты
 */
'use client';

import { Currency, CurrencyCode } from '@/types';
import { getCurrencyByCode } from '@/utils/currencies';

interface CurrencySelectProps {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
  currencies: Currency[];
  label?: string;
}

export default function CurrencySelect({
  value,
  onChange,
  currencies,
  label,
}: CurrencySelectProps) {
  const selectedCurrency = getCurrencyByCode(value);

  return (
    <div className="relative">
      {label && (
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
          {label}
        </label>
      )}
      
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as CurrencyCode)}
        className="
          w-full px-4 py-3
          bg-white dark:bg-gray-800
          border-2 border-gray-200 dark:border-gray-700
          rounded-xl
          text-gray-900 dark:text-white
          font-medium
          cursor-pointer
          transition-all duration-200
          focus:outline-none focus:border-primary-500 dark:focus:border-primary-400
          hover:border-gray-300 dark:hover:border-gray-600
          appearance-none
          shadow-sm
        "
        aria-label="Выберите валюту"
      >
        {currencies.map((currency) => (
          <option key={currency.code} value={currency.code}>
            {currency.code} — {currency.name}
          </option>
        ))}
      </select>
      
      {/* Иконка стрелки */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <svg
          className="w-5 h-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
      
      {/* Отображение выбранной валюты (для кастомного стиля) */}
      {selectedCurrency && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center gap-2">
          <span className="text-lg">{selectedCurrency.symbol}</span>
        </div>
      )}
    </div>
  );
}
