# 📦 Полная инструкция по загрузке на GitHub и деплою

## 📋 Содержание

1. [Загрузка на GitHub](#загрузка-на-github)
2. [Деплой на Vercel (рекомендуется)](#деплой-на-vercel-рекомендуется)
3. [Деплой на Render](#деплой-на-render)
4. [Деплой на Netlify](#деплой-на-netlify)
5. [Проверка работы](#проверка-работы)

---

## 🚀 Загрузка на GitHub

### Шаг 1: Инициализация Git репозитория

Откройте терминал в папке проекта:

```bash
cd C:\Users\Andre\Desktop\VS\currency-converter
```

Инициализируйте Git:

```bash
git init
```

### Шаг 2: Создание репозитория на GitHub

1. Откройте https://github.com
2. Войдите в свой аккаунт
3. Нажмите **"+"** → **"New repository"**
4. Заполните данные:
   - **Repository name**: `currency-converter` (или любое другое)
   - **Description**: "Конвертер валют с графиком курса"
   - **Visibility**: Public (чтобы другие могли видеть)
   - **НЕ** ставьте галочки на "Initialize with README"
5. Нажмите **"Create repository"**

### Шаг 3: Привязка удалённого репозитория

Скопируйте команду со страницы созданного репозитория:

```bash
git remote add origin https://github.com/ВАШ_НИК/currency-converter.git
```

### Шаг 4: Коммит и отправка

```bash
# Добавляем все файлы
git add .

# Создаём коммит
git commit -m "Initial commit: Currency Converter App"

# Отправляем на GitHub
git branch -M main
git push -u origin main
```

**Готово!** Ваш код на GitHub 🎉

---

## ⚡ Деплой на Vercel (рекомендуется)

Vercel — лучшая платформа для Next.js приложений. Бесплатный тариф включает:

- ✅ Бесплатный HTTPS
- ✅ Автоматический деплой при push в GitHub
- ✅ Глобальный CDN
- ✅ 100 ГБ трафика в месяц

### Способ 1: Через веб-интерфейс (проще)

1. **Откройте Vercel**: https://vercel.com

2. **Войдите через GitHub**:
   - Нажмите "Sign Up" или "Log In"
   - Выберите "Continue with GitHub"

3. **Импортируйте проект**:
   - Нажмите **"Add New Project"**
   - Выберите **"Import Git Repository"**
   - Найдите ваш репозиторий `currency-converter`
   - Нажмите **"Import"**

4. **Настройте проект**:
   - **Framework Preset**: Next.js (определится автоматически)
   - **Root Directory**: `./` (оставьте как есть)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next` (автоматически)

5. **Нажмите "Deploy"**

6. **Готово!** Через 1-2 минуты приложение будет доступно по ссылке вида:
   ```
   https://currency-converter-ВАШ_НИК.vercel.app
   ```

### Способ 2: Через Vercel CLI

```bash
# Установите Vercel CLI глобально
npm install -g vercel

# Войдите в Vercel
vercel login

# Задеплойте проект
vercel

# Следуйте инструкциям в терминале
```

### Настройка домена (опционально)

1. Откройте проект в Vercel Dashboard
2. Перейдите в **"Settings"** → **"Domains"**
3. Добавьте свой домен (например, `converter.ru`)
4. Следуйте инструкциям по настройке DNS

---

## 🖼️ Деплой на Render

Render — альтернативная платформа с бесплатным тарифом.

### Шаг 1: Подготовка

В файле `package.json` уже есть скрипт `start`, который нужен для Render.

### Шаг 2: Создание сервиса на Render

1. **Откройте Render**: https://render.com
2. **Войдите через GitHub**
3. **Создайте новый сервис**:
   - Нажмите **"New +"** → **"Static Site"**
4. **Выберите репозиторий**:
   - Найдите `currency-converter`
   - Нажмите **"Connect"**
5. **Настройте**:
   - **Name**: `currency-converter`
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `out` (так как у нас `output: 'export'`)

6. **Нажмите "Create Static Site"**

### Шаг 3: Проверка

Через 3-5 минут приложение будет доступно по ссылке:
```
https://currency-converter.onrender.com
```

---

## 🌐 Деплой на Netlify

### Шаг 1: Через веб-интерфейс

1. **Откройте Netlify**: https://netlify.com
2. **Войдите через GitHub**
3. **Нажмите "Add new site"** → **"Import an existing project"**
4. **Выберите GitHub** и найдите репозиторий
5. **Настройте сборку**:
   - **Build command**: `npm run build`
   - **Publish directory**: `out`
6. **Нажмите "Deploy site"**

### Шаг 2: Через Netlify CLI

```bash
# Установите CLI
npm install -g netlify-cli

# Войдите
netlify login

# Инициализируйте проект
netlify init

# Задеплойте
netlify deploy --prod
```

---

## ✅ Проверка работы

### После деплоя проверьте:

1. **Главная страница** открывается
2. **Конвертация работает** — введите сумму, выберите валюты
3. **График отображается** — должна быть линия курса за 30 дней
4. **Тёмная тема переключается** — нажмите на иконку ☀️/🌙
5. **Мобильная версия** — откройте с телефона

### Если что-то не работает:

#### 1. Проверьте логи сборки

**Vercel**: Dashboard → Project → Deployments → кликните на последнем → View Build Logs

**Render**: Dashboard → ваш сайт → Logs

#### 2. Проверьте консоль браузера

Нажмите `F12` → Console → посмотрите ошибки

#### 3. Проверьте API

Откройте Network tab в DevTools и проверьте запросы к API

---

## 🔧 Решение частых проблем

### Ошибка: "Module not found"

```bash
# Убедитесь, что все зависимости установлены
npm install

# Закоммитьте изменения
git add package.json package-lock.json
git commit -m "Fix dependencies"
git push
```

### Ошибка: "Build failed"

Проверьте `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

### Ошибка: "API недоступен"

Приложение использует fallback на тестовые данные, но лучше проверить:

1. Откройте `services/currencyApi.ts`
2. Проверьте URL API
3. При необходимости измените на рабочий API

### Графики не отображаются

Убедитесь, что `recharts` установлен:

```bash
npm install recharts
git add package.json
git commit -m "Add recharts"
git push
```

---

## 📊 Мониторинг и аналитика

### Vercel Analytics (бесплатно)

1. Откройте проект в Vercel
2. Перейдите в **"Analytics"**
3. Включите **Web Analytics**
4. Добавьте скрипт в `app/layout.tsx`

### Google Analytics

Установите пакет:

```bash
npm install @next/third-parties
```

Добавьте в `app/layout.tsx`:

```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
      <GoogleAnalytics gaId="G-XXXXXXXXXX" />
    </html>
  )
}
```

---

## 🔄 Автоматическое обновление

После настройки деплоя:

1. Внесите изменения в код
2. Сделайте коммит:
   ```bash
   git add .
   git commit -m "Описание изменений"
   git push
   ```
3. Vercel/Render автоматически пересоберут проект
4. Через 1-2 минуты изменения будут на сайте

---

## 📱 PWA — Установка на устройство

Пользователи могут установить приложение:

### На Android (Chrome):
1. Откройте сайт
2. Нажмите меню (три точки)
3. Выберите **"Установить приложение"**

### На iOS (Safari):
1. Откройте сайт
2. Нажмите **"Поделиться"**
3. Выберите **"На экран «Домой»"**

### На Desktop:
1. Откройте сайт в Chrome/Edge
2. В адресной строке появится иконка установки
3. Нажмите **"Установить"**

---

## 🎯 Чек-лист перед публикацией

- [ ] Код загружен на GitHub
- [ ] Проект подключён к Vercel/Render
- [ ] Сборка проходит без ошибок
- [ ] Конвертация работает
- [ ] График отображается
- [ ] Тёмная тема переключается
- [ ] Мобильная версия работает
- [ ] PWA манифест настроен
- [ ] README обновлён

---

## 📞 Поддержка

Если возникли вопросы:

1. Проверьте [README.md](./README.md)
2. Посмотрите логи деплоя
3. Проверьте консоль браузера (F12)

**Успешного деплоя!** 🚀
