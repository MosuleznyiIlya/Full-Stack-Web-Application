# Task Management API

Django REST API with JWT auth, email users, role-based admin access, PostgreSQL support and a service layer.

## Setup

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Use PostgreSQL by default through `.env`. For a quick local demo without PostgreSQL, set `USE_SQLITE=True`.

Or use the bundled SQLite helper:

```bash
python -m pip install --target .deps -r requirements.txt
python manage_sqlite.py migrate
python manage_sqlite.py runserver 127.0.0.1:8000
```

## API

- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `POST /api/auth/refresh/`
- `POST /api/auth/logout/`
- `GET|POST /api/tasks/`
- `GET|PUT|DELETE /api/tasks/{id}/`
- `GET /api/admin/users/`
- `DELETE /api/admin/users/{id}/`
- `GET /api/admin/stats/`
