/**
 * Индикатор изменения курса (стрелка вверх/вниз)
 */
'use client';

interface RateChangeIndicatorProps {
  currentRate: number;
  previousRate: number;
}

export default function RateChangeIndicator({
  currentRate,
  previousRate,
}: RateChangeIndicatorProps) {
  const difference = currentRate - previousRate;
  const percentChange = previousRate !== 0 
    ? (difference / previousRate) * 100 
    : 0;
  
  const isPositive = difference >= 0;
  const absPercent = Math.abs(percentChange);

  return (
    <div
      className={`
        inline-flex items-center gap-1 px-3 py-1.5 rounded-full
        text-sm font-medium
        ${isPositive 
          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
          : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
        }
      `}
    >
      {isPositive ? (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      ) : (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      )}
      <span>{absPercent.toFixed(2)}%</span>
    </div>
  );
}
