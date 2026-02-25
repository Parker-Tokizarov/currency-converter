/**
 * Компонент графика изменения курса
 */
'use client';

import { useMemo } from 'react';
import {
  Line,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { HistoricalRate } from '@/types';
import { formatDate } from '@/utils/currencies';

interface RateChartProps {
  data: HistoricalRate[];
  currencyPair: string;
  isDark: boolean;
}

export default function RateChart({ data, currencyPair, isDark }: RateChartProps) {
  // Подготовка данных для графика
  const chartData = useMemo(() => {
    return data.map((item) => ({
      ...item,
      formattedDate: formatDate(item.date),
    }));
  }, [data]);

  // Определение цвета линии в зависимости от тренда
  const { lineColor, isPositive } = useMemo(() => {
    if (data.length < 2) {
      return { lineColor: isDark ? '#60a5fa' : '#2563eb', isPositive: true };
    }
    
    const firstRate = data[0]?.rate || 0;
    const lastRate = data[data.length - 1]?.rate || 0;
    const positive = lastRate >= firstRate;
    
    return {
      lineColor: positive 
        ? (isDark ? '#4ade80' : '#16a34a')  // Зелёный для роста
        : (isDark ? '#f87171' : '#dc2626'),  // Красный для падения
      isPositive: positive,
    };
  }, [data, isDark]);

  // Цвета для тёмной/светлой темы
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? '#334155' : '#e2e8f0';
  const bgColor = isDark ? '#1e293b' : '#ffffff';

  // Кастомный тултип
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="
          px-4 py-3
          bg-white dark:bg-gray-800
          border border-gray-200 dark:border-gray-700
          rounded-lg
          shadow-lg
        ">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            {label}
          </p>
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            {payload[0].value.toFixed(6)}
          </p>
        </div>
      );
    }
    return null;
  };

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-400">
        Нет данных для отображения
      </div>
    );
  }

  return (
    <div className="w-full h-64 md:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <CartesianGrid
            stroke={gridColor}
            strokeDasharray="3 3"
            vertical={false}
          />
          <XAxis
            dataKey="formattedDate"
            stroke={textColor}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            minTickGap={30}
            interval="preserveStartEnd"
          />
          <YAxis
            stroke={textColor}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => value.toFixed(4)}
            domain={['auto', 'auto']}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            y={data[data.length - 1]?.rate}
            stroke={lineColor}
            strokeDasharray="3 3"
          />
          <Line
            type="monotone"
            dataKey="rate"
            stroke={lineColor}
            strokeWidth={2.5}
            dot={false}
            activeDot={{
              r: 6,
              fill: lineColor,
              stroke: bgColor,
              strokeWidth: 2,
            }}
            animationDuration={1000}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
