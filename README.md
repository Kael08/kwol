## Тестовое задание — двухшаговая регистрация

### Стек
- Frontend: React, TypeScript, Vite, Tailwind CSS
- Backend: Node.js, NestJS, TypeScript, TypeORM
- База данных: PostgreSQL

### 1. Запуск через Docker Compose

Требования:
- Docker
- Docker Compose

Из корня проекта (`C:\kwol`) выполните:

docker compose up --build


Сервисы:
- Backend: `http://localhost:4000`
- Frontend: `http://localhost:5173`
- PostgreSQL (в контейнере): `db:5432`, с хоста доступен по `localhost:5433` (БД `kwol`, пользователь/пароль `kwol/kwol`)

Откройте в браузере:
- Регистрация: `http://localhost:5173/register`
- Список пользователей: `http://localhost:5173/users`


### 2. Локальный запуск без Docker (опционально)

#### Подготовка БД

Создайте базу данных `kwol` в PostgreSQL (через pgAdmin или CLI).

#### Backend

cd backend
npm install
npm run start:dev

Переменные подключения к БД берутся из `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` (по умолчанию `localhost:5432`, `kwol/kwol`, БД `kwol`).

#### Frontend

cd frontend
npm install
npm run dev


---

### 3. Функциональность
- Шаг 1 регистрации: ввод корпоративного e‑mail (обязательное поле, проверка формата e‑mail)
- Шаг 2 регистрации: ввод имени и пароля (оба обязательны, пароль ≥ 6 символов, только латиница)
- После регистрации: данные сохраняются в БД, происходит переход на экран со списком пользователей
- Список пользователей: отображение всех зарегистрированных пользователей (e‑mail + имя)
- Бонус: из списка можно удалить пользователя

Вся навигация реализована как SPA (React Router), без перезагрузки страницы.
