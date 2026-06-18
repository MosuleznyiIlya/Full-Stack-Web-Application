# Full Stack Web Application

Task Management System built with Django REST Framework, PostgreSQL and React + TypeScript.

## Features

- Email/password registration and login
- JWT access and refresh tokens
- Logout with refresh token blacklist
- Roles: `user` and `admin`
- Task CRUD with `todo`, `in_progress`, `done`
- Priority support: `low`, `medium`, `high`
- Search by title and filters by status/priority
- Admin API for users and statistics
- Responsive React UI with protected routes

## Docker Start

```bash
docker compose up --build
```

Services:

- Frontend: `http://127.0.0.1:5173`
- Backend API: `http://127.0.0.1:8000/api`
- Django admin: `http://127.0.0.1:8000/django-admin/`

## Local Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Fast SQLite demo:

```bash
cd backend
python -m pip install --target .deps -r requirements.txt
python manage_sqlite.py migrate
python manage_sqlite.py runserver 127.0.0.1:8000
```

## Local Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

## API

- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `POST /api/auth/refresh/`
- `POST /api/auth/logout/`
- `GET /api/tasks/?status=todo&priority=high&search=text`
- `POST /api/tasks/`
- `GET /api/tasks/{id}/`
- `PUT /api/tasks/{id}/`
- `DELETE /api/tasks/{id}/`
- `GET /api/admin/users/`
- `DELETE /api/admin/users/{id}/`
- `GET /api/admin/stats/`
