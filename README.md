# 🔗 URL Shortener

Вебсервіс для перетворення довгих URL-адрес у короткі посилання з можливістю керування активними лінками та перегляду детальної аналітики переходів.

## 🌐 Посилання на проєкт
- **Live Demo (Frontend):** https://url-shortener-six-jade.vercel.app
- **Backend API:** https://url-shortener-liei.onrender.com
- **API Documentation (OpenAPI / Swagger):** https://url-shortener-liei.onrender.com/api/docs

## 🛠 Стек технологій та обґрунтування вибору
- **Frontend:** React, Vite, React Router, Recharts — швидка збірка, компонентна архітектура та адаптивна візуалізація статистики переходів.
- **Backend:** Node.js, Express — легкий і швидкий REST API із підтримкою версійності (`/api/v1/...`), кешуванням публічних редиректів та інтеграцією OpenAPI (Swagger).
- **База даних:** PostgreSQL (Neon) — надійне реляційне сховище для зв'язків користувачів, посилань та історії кліків (`link_clicks`).
- **Автентифікація:** JWT у `httpOnly` cookie — захист токенів від XSS-атак.
- **Тестування:** Jest + Supertest (покриття API > 70%).
- **Деплой:** Vercel (Frontend) + Render (Backend).

## ✨ Основний функціонал
- Реєстрація та автентифікація користувачів із валідацією форм і збереженням сесії.
- Створення унікальних коротких посилань із заданим терміном дії.
- Публічний редирект за коротким кодом без авторизації з кешуванням відповідей.
- Дашборд із фільтрацією (усі / лише активні), копіюванням у буфер обміну та видаленням із підтвердженням.
- Сторінка детальної статистики з графіком переходів (Recharts).
- Повна адаптивність (fluid до 375px, mobile, tablet, desktop).

## 📌 Прийняті командні рішення (Деталі реалізації)
- Для візуалізації динаміки переходів додатково реалізовано таблицю `link_clicks` та інтерактивний графік на базі `Recharts`.
- Для коректної роботи SPA-маршрутизації на Vercel додано конфігурацію `vercel.json` із правилами `rewrites`.
- Стан авторизації синхронізується через запит `/api/v1/auth/me` із передачею `httpOnly` cookie (`credentials: 'include'`).

## 🚀 Локальний запуск проєкту

### 1. Клонування репозиторію
```bash
git clone [https://github.com/Zaiets777/url-shortener.git](https://github.com/Zaiets777/url-shortener.git)
cd url-shortener
```

### 2. Налаштування Backend
```bash
cd backend
npm install
cp .env.example .env
# Заповніть змінні середовища у файлі .env (DATABASE_URL, JWT_SECRET, PORT, FRONTEND_URL)
npm run db:init
npm run dev
```

Запуск тестів бекенду:
```bash
npm test
```

### 3. Налаштування Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Вкажіть у .env адреси локального API (VITE_API_BASE_URL, VITE_SHORT_URL_ORIGIN)
npm run dev
```

## 👥 Команда
- **Влад Заєць** — Frontend
- **Влад Клопотенко** — Backend