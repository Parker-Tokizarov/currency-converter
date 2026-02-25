/**
 * Поле ввода суммы с выбором валюты
 */
'use client';

import { Currency, CurrencyCode } from '@/types';
import CurrencySelect from './CurrencySelect';

interface CurrencyInputProps {
  value: string;
  currency: CurrencyCode;
  onValueChange: (value: string) => void;
  onCurrencyChange: (currency: CurrencyCode) => void;
  currencies: Currency[];
  label: string;
  readOnly?: boolean;
  placeholder?: string;
}

export default function CurrencyInput({
  value,
  currency,
  onValueChange,
  onCurrencyChange,
  currencies,
  label,
  readOnly = false,
  placeholder = '0',
}: CurrencyInputProps) {
  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    
    // Разрешаем только цифры и одну точку/запятую
    if (newValue === '' || /^\d*\.?\d*$/.test(newValue)) {
      onValueChange(newValue);
    }
  };

  const handleBlur = () => {
    // Убираем ведущие нули
    if (value && !isNaN(parseFloat(value))) {
      const normalized = parseFloat(value).toString();
      if (normalized !== value) {
        onValueChange(normalized);
      }
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
        {label}
      </label>
      
      <div className="relative group">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={handleValueChange}
          onBlur={handleBlur}
          readOnly={readOnly}
          placeholder={placeholder}
          className={`
            w-full px-4 py-4
            bg-white dark:bg-gray-800
            border-2 ${readOnly 
              ? 'border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900' 
              : 'border-gray-200 dark:border-gray-700 group-hover:border-gray-300 dark:group-hover:border-gray-600'
            }
            rounded-xl
            text-2xl font-semibold
            text-gray-900 dark:text-white
            transition-all duration-200
            focus:outline-none focus:border-primary-500 dark:focus:border-primary-400
            placeholder:text-gray-300 dark:placeholder:text-gray-600
            ${readOnly ? 'cursor-default' : ''}
            shadow-sm
          `}
          aria-label={label}
        />
      </div>
      
      <CurrencySelect
        value={currency}
        onChange={onCurrencyChange}
        currencies={currencies}
      />
    </div>
  );
}
