# LiveMatch — Футбольный матч-центр

Современный футбольный агрегатор трансляций и матчей с анимированным дизайном.

## 🚀 Быстрый старт

```bash
# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev

# Сборка для production
npm run build
```

## 📁 Структура проекта

```
football-center/
├── src/
│   ├── components/
│   │   ├── AnimatedBackground.jsx  # Анимированный фон с частицами
│   │   ├── HeroBanner.jsx          # Главный баннер ЧМ-2026
│   │   ├── LiveMatchCard.jsx       # Карточка live-матча
│   │   ├── MatchCard.jsx           # Карточка предстоящего матча
│   │   ├── Navbar.jsx              # Навигация с авторизацией
│   │   ├── NewsCard.jsx            # Карточка новости
│   │   ├── PrivateRoute.jsx        # Защита маршрутов
│   │   └── Sidebar.jsx             # Боковая панель
│   ├── data/
│   │   └── matches.js              # Данные матчей, новостей, турниров
│   ├── hooks/
│   │   └── useCountdown.js         # Хук обратного отсчета
│   ├── pages/
│   │   ├── FootballPage.jsx        # Страница футбола
│   │   ├── HomePage.jsx            # Главная страница
│   │   ├── Login.jsx               # Авторизация
│   │   └── NotFoundPage.jsx        # 404 страница
│   ├── App.jsx                     # Layout с Outlet
│   ├── main.jsx                    # Точка входа + Router
│   └── index.css                   # Tailwind + кастомные стили
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## ✨ Особенности

- **Анимированный фон** — градиентные сферы, плавающая сетка, частицы
- **Glass morphism** — полупрозрачные карточки с blur-эффектом
- **Live-индикаторы** — пульсирующие точки для матчей в прямом эфире
- **Обратный отсчет** — реальное время до матчей
- **Авторизация** — защищенные маршруты через localStorage
- **Toast-уведомления** — react-toastify для обратной связи
- **Адаптивный дизайн** — мобильная и десктопная версии

## 🔐 Авторизация

Для входа используйте любой email и пароль (минимум 6 символов).
Данные сохраняются в `localStorage`.

## 🛠 Технологии

- React 19 + Vite
- React Router 7 (createBrowserRouter)
- Tailwind CSS 4
- Lucide React (иконки)
- React Toastify (уведомления)
