# Freely – Freelancer Platform Backend

Django REST Framework backend for the **Freely** platform — Algeria's freelancer marketplace (currency: DZD).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Django 4.2 + Django REST Framework |
| Auth | JWT via `djangorestframework-simplejwt` |
| Database | PostgreSQL |
| Filtering | `django-filter` |
| CORS | `django-cors-headers` |
| Images | Pillow |
| Config | `python-decouple` |

---

## Project Structure

```
freelancer_backend/
├── manage.py
├── requirements.txt
├── seed_db.py               ← populate DB with sample data
├── .env.example
├── src/
│   └── services/
│       └── api.js           ← drop into your React src/services/
├── config/
│   ├── urls.py
│   ├── wsgi.py
│   └── settings/
│       ├── base.py
│       ├── development.py
│       └── production.py
└── apps/
    ├── users/               roles, JWT auth, freelancer/client profiles
    ├── projects/            project listings + applications
    ├── deliverables/        work submission & review
    ├── messaging/           direct messages between users
    ├── notifications/       in-app notification system
    ├── subscriptions/       Basic / Pro / Enterprise plans
    ├── reviews/             ratings & comments
    ├── payments/            DZD payment tracking
    └── admin_panel/         platform statistics & admin APIs
```

---

## Setup

### 1. Clone & create virtual environment

```bash
git clone <your-repo>
cd freelancer_backend

python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
SECRET_KEY=your-secret-key-here
DEBUG=True

DB_NAME=freely_db
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_HOST=localhost
DB_PORT=5432
```

### 3. Create the PostgreSQL database

```bash
psql -U postgres
CREATE DATABASE freely_db;
\q
```

### 4. Run migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Seed sample data

```bash
python seed_db.py
```

This creates:
- 1 admin, 3 clients, 5 freelancers
- 3 subscription plans (Basic 1500 DZD / Pro 3500 DZD / Enterprise 7000 DZD)
- 10 projects across all categories
- Applications, deliverables, messages, payments, reviews

**Login credentials after seeding:**

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `admin1234` |
| Client | `amira_client` | `password123` |
| Client | `karim_client` | `password123` |
| Client | `nadia_client` | `password123` |
| Freelancer | `yacine_dev` | `password123` |
| Freelancer | `sara_design` | `password123` |
| Freelancer | `omar_mobile` | `password123` |
| Freelancer | `lina_data` | `password123` |
| Freelancer | `riad_marketing` | `password123` |

### 6. Run the server

```bash
python manage.py runserver
```

API is available at: `http://localhost:8000/api/`  
Django Admin: `http://localhost:8000/django-admin/`

---

## API Reference

All endpoints require `Authorization: Bearer <access_token>` unless noted.

### Auth
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register/` | ❌ | Register new user |
| POST | `/api/auth/login/` | ❌ | Login, receive JWT tokens |
| POST | `/api/auth/logout/` | ✅ | Invalidate refresh token |
| POST | `/api/auth/refresh/` | ❌ | Refresh access token |
| GET/PATCH | `/api/auth/me/` | ✅ | Get or update own profile |

**Register body:**
```json
{
  "username": "john",
  "email": "john@example.dz",
  "password": "secure123",
  "password2": "secure123",
  "first_name": "John",
  "last_name": "Doe",
  "role": "freelancer"
}
```

**Login response:**
```json
{
  "user": { "id": 1, "username": "john", "role": "freelancer", ... },
  "tokens": { "access": "eyJ...", "refresh": "eyJ..." }
}
```

### Freelancers
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/freelancers/` | List + search freelancers |
| GET | `/api/freelancers/{id}/` | Freelancer detail |
| GET | `/api/freelancers/{id}/portfolio/` | Portfolio projects |
| GET | `/api/freelancers/{id}/reviews/` | Reviews received |

**Query params:** `search`, `skill`, `availability`, `min_rate`, `max_rate`, `min_rating`, `ordering`

### Projects
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/projects/` | ✅ | List projects |
| POST | `/api/projects/` | Client | Create project |
| GET | `/api/projects/{id}/` | ✅ | Project detail |
| PATCH | `/api/projects/{id}/` | Client | Update project |
| DELETE | `/api/projects/{id}/` | Client | Delete project |
| POST | `/api/projects/{id}/apply/` | Freelancer | Apply to project |
| GET | `/api/projects/{id}/applications/` | Owner | List applications |
| PUT | `/api/projects/{id}/applications/{app_id}/accept/` | Client | Accept application |
| PUT | `/api/projects/{id}/applications/{app_id}/reject/` | Client | Reject application |

**Query params:** `status`, `category`, `min_budget`, `max_budget`, `skill`, `search`

### Deliverables
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/deliverables/` | List your deliverables |
| POST | `/api/deliverables/` | Submit deliverable (freelancer) |
| GET/PATCH | `/api/deliverables/{id}/` | Detail / update |
| POST | `/api/deliverables/{id}/review/` | Approve/reject (client) |

**Review body:** `{ "action": "approve" | "reject" | "request_revision", "reviewer_notes": "..." }`

### Messages
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/messages/` | List conversations |
| POST | `/api/messages/send/` | Send a message |
| GET | `/api/messages/{user_id}/` | Conversation thread |
| PUT | `/api/messages/msg/{id}/read/` | Mark message read |

### Notifications
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notifications/` | List notifications |
| PUT | `/api/notifications/{id}/read/` | Mark one read |
| PUT | `/api/notifications/read-all/` | Mark all read |

### Subscriptions
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/subscriptions/plans/` | List plans |
| POST | `/api/subscriptions/subscribe/` | Subscribe to a plan |
| GET | `/api/subscriptions/my/` | My current subscription |

### Reviews
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reviews/` | Submit a review |
| GET | `/api/reviews/{user_id}/` | Reviews for a user |

### Payments
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/payments/` | List payments |
| POST | `/api/payments/request/` | Request payment (client) |
| PUT | `/api/payments/{id}/status/` | Update status (admin) |

### Admin
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/stats/` | Platform statistics |
| GET | `/api/admin/users/` | All users (paginated) |
| GET | `/api/admin/projects/` | All projects (paginated) |
| GET | `/api/admin/payments/` | All payments (paginated) |

---

## Frontend Integration

### 1. Add the API service

Copy `src/services/api.js` into your React project at `src/services/api.js`.

### 2. Add environment variable

In your React project root, create/edit `.env`:
```env
VITE_API_URL=http://localhost:8000/api
```

### 3. Replace localStorage calls

```jsx
// ── BEFORE ──────────────────────────────────────────────────────────────────
const user = JSON.parse(localStorage.getItem('userProfile'));
localStorage.setItem('publications', JSON.stringify(newProject));

// ── AFTER ────────────────────────────────────────────────────────────────────
import api from '../services/api';

const user = await api.auth.me.get();
const project = await api.projects.create({ title, description, budget_min, ... });
```

### 4. Update LoginRegister.jsx

```jsx
import api from '../services/api';

const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const { user } = await api.auth.login(username, password);
    if (user.role === 'client') navigate('/dashboard-client');
    else if (user.role === 'freelancer') navigate('/dashboard-freelancer');
    else navigate('/dashboard-admin');
  } catch (err) {
    setError(err.message);
  }
};
```

### 5. Update NotificationContext.jsx

```jsx
import api from '../services/api';

// Replace: useState notifications array
// With:
useEffect(() => {
  if (api.auth.isLoggedIn()) {
    api.notifications.list().then(data => setNotifications(data.results || data));
  }
}, []);

const markAllRead = () => api.notifications.markAllRead();
```

### 6. Update MessagingContext.jsx

```jsx
import api from '../services/api';

const loadConversations = () => api.messages.conversations();
const sendMessage = (receiverId, content) =>
  api.messages.send({ receiver_id: receiverId, content });
const loadThread = (userId) => api.messages.thread(userId);
```

---

## Permissions Summary

| Role | Can do |
|---|---|
| **Client** | Post projects, review deliverables, request payments, review freelancers |
| **Freelancer** | Apply to projects, submit deliverables, view open projects |
| **Admin** | Everything + platform stats, user management, payment status updates |

---

## Running in Production

```bash
# Set environment
export DJANGO_SETTINGS_MODULE=config.settings.production

# Collect static files
python manage.py collectstatic --noinput

# Run with gunicorn
pip install gunicorn
gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3
```

---

## Common Commands

```bash
# Create a superuser manually
python manage.py createsuperuser

# Reset and re-seed the database
python manage.py flush --no-input
python seed_db.py

# Make and run migrations after model changes
python manage.py makemigrations
python manage.py migrate

# Open Django shell
python manage.py shell
```
