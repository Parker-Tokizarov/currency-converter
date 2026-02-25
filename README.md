# Конвертер валют 💱

Современное веб-приложение для конвертации валют с графиком изменения курса.

## 🚀 Особенности

- **Мгновенная конвертация** — пересчёт при вводе суммы
- **График динамики** — 30 дней истории курса
- **Тёмная тема** — с сохранением выбора в localStorage
- **Кэширование** — данные кэшируются на 1 час (курсы) и 24 часа (история)
- **PWA** — работает офлайн, можно установить на устройство
- **Адаптивность** — корректно работает на мобильных устройствах
- **Индикатор изменения** — показывает рост/падение курса
- **Доступность в РФ** — не требует VPN и API-ключей

## 📋 Технологии

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Recharts** (графики)

## 🛠️ Установка и запуск

### 1. Установка зависимостей

```bash
cd currency-converter
npm install
```

### 2. Запуск в режиме разработки

```bash
npm run dev
```

Приложение будет доступно по адресу: http://localhost:3000

### 3. Сборка для продакшена

```bash
npm run build
npm start
```

### 4. Деплой на Vercel

```bash
# Установите Vercel CLI
npm i -g vercel

# Задеплойте проект
vercel
```

Или подключите репозиторий на [vercel.com](https://vercel.com)

## 📁 Структура проекта

```
currency-converter/
├── app/                    # Next.js App Router
│   ├── globals.css        # Глобальные стили
│   ├── layout.tsx         # Корневой layout
│   └── page.tsx           # Главная страница
├── components/            # React компоненты
│   ├── CurrencyInput.tsx  # Поле ввода с выбором валюты
│   ├── CurrencySelect.tsx # Выпадающий список валют
│   ├── RateChart.tsx      # График курса
│   ├── ThemeToggle.tsx    # Переключатель темы
│   ├── Loader.tsx         # Индикатор загрузки
│   ├── RateChangeIndicator.tsx # Индикатор изменения курса
│   └── Toast.tsx          # Toast уведомления
├── hooks/                 # Кастомные React хуки
│   ├── useTheme.ts        # Управление темой
│   ├── useCurrencyRates.ts # Загрузка текущих курсов
│   ├── useHistoricalRates.ts # Загрузка истории
│   └── useDebounce.ts     # Debounce для ввода
├── services/              # API сервисы
│   └── currencyApi.ts     # Работа с API и кэшем
├── types/                 # TypeScript типы
│   └── index.ts           # Основные типы
├── utils/                 # Утилиты
│   └── currencies.ts      # Список валют, форматирование
└── public/                # Статические файлы
    ├── manifest.json      # PWA манифест
    └── icon.svg           # Иконка приложения
```

## 🌐 API

### Основной источник
- **exchangerate.guru** — https://api.exchangerate.guru/v1
  - `/latest?base=RUB` — текущие курсы
  - `/history?base=RUB&target=USD&interval=day&range=30` — история

### Резервный источник
- **CBR API** — https://www.cbr-xml-daily.ru/daily_json.js
  - Курсы ЦБ РФ

## 💾 Кэширование

Данные сохраняются в localStorage:

| Тип данных | Ключ | Время жизни |
|------------|------|-------------|
| Текущие курсы | `currency_current_rates_XXX` | 1 час |
| История | `currency_history_XXX_YYY_30` | 24 часа |

## 🎨 Доступные валюты

- RUB — Российский рубль
- USD — Доллар США
- EUR — Евро
- CNY — Китайский юань
- GBP — Британский фунт
- JPY — Японская иена
- KZT — Казахстанский тенге
- BYN — Белорусский рубль
- UAH — Украинская гривна
- TRY — Турецкая лира
- GEL — Грузинский лари
- AMD — Армянский драм
- AZN — Азербайджанский манат
- MDL — Молдавский лей
- UZS — Узбекский сум

## 🔧 Конфигурация

### TailwindCSS (tailwind.config.ts)

```typescript
darkMode: 'class' // Тёмная тема через класс на html
```

### Next.js (next.config.js)

```javascript
output: 'export' // Статический экспорт для деплоя
```

## 📱 PWA возможности

Приложение поддерживает:
- Установку на домашний экран
- Работу офлайн (кэшированные данные)
- Отображение в отдельном окне

## 🐛 Обработка ошибок

- При недоступности API используется резервный источник
- При отсутствии сети показываются кэшированные данные
- Toast уведомления об ошибках

## 📄 Лицензия

MIT

## 🤝 Вклад

Проект открыт для улучшений. Создавайте pull request'ы и issue'ы.

---

## 📦 Быстрый старт для публикации

### 1️⃣ Загрузка на GitHub

```bash
cd C:\Users\Andre\Desktop\VS\currency-converter
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ВАШ_НИК/currency-converter.git
git push -u origin main
```

### 2️⃣ Деплой на Vercel

1. Откройте https://vercel.com/new
2. Войдите через GitHub
3. Импортируйте репозиторий `currency-converter`
4. Нажмите **Deploy**

Готово! Приложение доступно по ссылке вида `https://currency-converter.vercel.app`

📖 **Подробная инструкция**: см. [DEPLOY.md](./DEPLOY.md)
