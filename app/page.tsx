/**
 * Главная страница приложения - Конвертер валют
 */
'use client';

import { useState, useMemo, useCallback } from 'react';
import { CurrencyCode, Currency } from '@/types';
import { currencies, formatCurrency, getExchangeRate } from '@/utils/currencies';
import { useTheme } from '@/hooks/useTheme';
import { useCurrencyRates } from '@/hooks/useCurrencyRates';
import { useHistoricalRates } from '@/hooks/useHistoricalRates';
import { useDebounce } from '@/hooks/useDebounce';
import ThemeToggle from '@/components/ThemeToggle';
import CurrencyInput from '@/components/CurrencyInput';
import RateChart from '@/components/RateChart';
import RateChangeIndicator from '@/components/RateChangeIndicator';
import Loader from '@/components/Loader';
import Toast from '@/components/Toast';

export default function Home() {
  // Состояние темы
  const { isDark } = useTheme();

  // Состояние конвертера
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>('RUB');
  const [toCurrency, setToCurrency] = useState<CurrencyCode>('USD');
  const [amount, setAmount] = useState<string>('100');
  const [chartCurrency, setChartCurrency] = useState<CurrencyCode>('USD');

  // Debounced значение суммы для графика
  const debouncedAmount = useDebounce(amount, 300);

  // Загрузка курсов
  const { rates, isLoading: ratesLoading, isError: ratesError, refreshRates } = 
    useCurrencyRates('RUB');

  // Загрузка истории для графика
  const { history, isLoading: historyLoading, refreshHistory } = 
    useHistoricalRates('RUB', chartCurrency, 30);

  // Toast уведомления
  const [toast, setToast] = useState<{ message: string; type: 'error' | 'warning' | 'info' } | null>(null);

  // Обработка ошибок
  if (ratesError && !rates) {
    setToast({ message: 'Не удалось загрузить курсы валют. Проверьте подключение к интернету.', type: 'error' });
  }

  // Вычисление конвертации
  const convertedAmount = useMemo(() => {
    if (!rates || !amount) return '';
    
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) return '';
    
    const rate = getExchangeRate(fromCurrency, toCurrency, rates.rates);
    const result = numAmount * rate;
    
    return formatCurrency(result, toCurrency);
  }, [amount, fromCurrency, toCurrency, rates]);

  // Текущий курс между выбранными валютами
  const currentRate = useMemo(() => {
    if (!rates) return null;
    return getExchangeRate(fromCurrency, toCurrency, rates.rates);
  }, [fromCurrency, toCurrency, rates]);

  // Предыдущий курс (для индикатора изменения)
  const previousRate = useMemo(() => {
    if (history.length < 2) return null;
    return history[history.length - 2]?.rate || null;
  }, [history]);

  // Обработчик смены валюты "от"
  const handleFromCurrencyChange = useCallback((currency: CurrencyCode) => {
    setFromCurrency(currency);
    // Если выбрали ту же валюту что и "в", меняем их местами
    if (currency === toCurrency) {
      setToCurrency(fromCurrency);
    }
  }, [fromCurrency, toCurrency]);

  // Обработчик смены валюты "в"
  const handleToCurrencyChange = useCallback((currency: CurrencyCode) => {
    setToCurrency(currency);
    // Если выбрали ту же валюту что и "от", меняем их местами
    if (currency === fromCurrency) {
      setFromCurrency(toCurrency);
    }
  }, [fromCurrency, toCurrency]);

  // Обработчик смены валюты для графика
  const handleChartCurrencyChange = useCallback((currency: CurrencyCode) => {
    setChartCurrency(currency);
    refreshHistory();
  }, [refreshHistory]);

  // Индикатор загрузки
  if (ratesLoading && !rates) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader size="lg" />
          <p className="mt-4 text-gray-500 dark:text-gray-400">
            Загрузка курсов валют...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Заголовок и переключатель темы */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Конвертер валют
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Актуальные курсы ЦБ РФ
            </p>
          </div>
          <ThemeToggle />
        </header>

        {/* Карточка конвертера */}
        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Поле "От" */}
            <CurrencyInput
              label="Имею"
              value={amount}
              currency={fromCurrency}
              onValueChange={setAmount}
              onCurrencyChange={handleFromCurrencyChange}
              currencies={currencies}
            />

            {/* Поле "В" */}
            <CurrencyInput
              label="Получаю"
              value={convertedAmount}
              currency={toCurrency}
              onValueChange={() => {}}
              onCurrencyChange={handleToCurrencyChange}
              currencies={currencies}
              readOnly
              placeholder="0"
            />
          </div>

          {/* Информация о курсе */}
          {currentRate && rates && (
            <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-gray-600 dark:text-gray-400">
                  <span className="text-lg">
                    <strong className="text-gray-900 dark:text-white">
                      1 {fromCurrency}
                    </strong>{' '}
                    ={' '}
                    <strong className="text-primary-600 dark:text-primary-400">
                      {formatCurrency(currentRate, toCurrency)} {toCurrency}
                    </strong>
                  </span>
                </div>
                
                {currentRate && previousRate && (
                  <RateChangeIndicator
                    currentRate={currentRate}
                    previousRate={previousRate}
                  />
                )}
              </div>
              
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                Дата обновления: {new Date(rates.date).toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
            </div>
          )}
        </div>

        {/* Карточка графика */}
        <div className="card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Динамика курса за 30 дней
            </h2>
            
            <select
              value={chartCurrency}
              onChange={(e) => handleChartCurrencyChange(e.target.value as CurrencyCode)}
              className="
                px-4 py-2
                bg-gray-50 dark:bg-gray-700
                border border-gray-200 dark:border-gray-600
                rounded-lg
                text-gray-900 dark:text-white
                font-medium
                cursor-pointer
                transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-primary-500
              "
            >
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  RUB / {currency.code}
                </option>
              ))}
            </select>
          </div>

          {historyLoading && history.length === 0 ? (
            <div className="h-64 flex items-center justify-center">
              <Loader />
            </div>
          ) : (
            <RateChart
              data={history}
              currencyPair={`RUB/${chartCurrency}`}
              isDark={isDark}
            />
          )}
        </div>

        {/* Быстрые конвертации */}
        <div className="mt-6 card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Популярные конвертации
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {['USD', 'EUR', 'CNY', 'GBP', 'JPY'].map((code) => (
              <button
                key={code}
                onClick={() => {
                  setToCurrency(code as CurrencyCode);
                  setChartCurrency(code as CurrencyCode);
                }}
                className={`
                  px-4 py-3 rounded-xl font-medium
                  transition-all duration-200
                  ${toCurrency === code
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Футер */}
        <footer className="mt-8 text-center text-sm text-gray-400 dark:text-gray-500">
          <p>Данные предоставлены exchangerate.guru и ЦБ РФ</p>
          <p className="mt-1">Курсы обновляются ежедневно</p>
        </footer>
      </div>

      {/* Toast уведомления */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </main>
  );
}
