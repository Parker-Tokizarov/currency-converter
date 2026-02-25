# Быстрая отправка проекта на GitHub

## 🚀 Команды для отправки (выполнить по очереди)

```bash
# Перейдите в папку проекта
cd C:\Users\Andre\Desktop\VS\currency-converter

# 1. Инициализация Git (если ещё не инициализирован)
git init

# 2. Добавить все файлы в Git
git add .

# 3. Создать первый коммит
git commit -m "Initial commit: Currency Converter App with Next.js"

# 4. Переименовать ветку в main
git branch -M main

# 5. Добавить удалённый репозиторий (замените YOUR_USERNAME на ваш ник GitHub)
git remote add origin https://github.com/YOUR_USERNAME/currency-converter.git

# 6. Отправить на GitHub
git push -u origin main
```

## 📝 Последующие обновления

После внесения изменений:

```bash
git add .
git commit -m "Описание изменений"
git push
```

## 🔗 Полезные ссылки

- Создать репозиторий: https://github.com/new
- Мои репозитории: https://github.com/YOUR_USERNAME?tab=repositories

## ⚡ Деплой после push

После отправки на GitHub:

1. **Vercel**: https://vercel.com/new — импортируйте репозиторий
2. **Render**: https://render.com — создайте Static Site из репозитория
3. **Netlify**: https://app.netlify.com — импортируйте из GitHub

Деплой произойдёт автоматически!
