# Task Management System

A full-stack Task Management System built with **Node.js + TypeScript** backend and **Next.js + TypeScript** frontend.

---

## Project Structure

```
task-management/
├── backend/          # Node.js + Express + Prisma + SQLite
└── frontend/         # Next.js 14 (App Router) + Tailwind CSS
```

---

## Backend Setup (Node.js API)

### Prerequisites
- Node.js v18+
- npm

### Installation & Run

```bash
cd backend

# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Create database & run migrations
npx prisma db push

# (Optional) View database in browser
npx prisma studio

# 4. Start dev server
npm run dev
```

Server starts at: `http://localhost:5000`

### Environment Variables (`backend/.env`)
```
DATABASE_URL="file:./dev.db"
PORT=5000
NODE_ENV=development
JWT_ACCESS_SECRET=your_super_secret_access_token_key_change_in_production
JWT_REFRESH_SECRET=your_super_secret_refresh_token_key_change_in_production
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3000
```

---

## API Endpoints

### Auth
| Method | Endpoint          | Description                | Auth Required |
|--------|-------------------|----------------------------|---------------|
| POST   | `/auth/register`  | Register new user          | No            |
| POST   | `/auth/login`     | Login, get tokens          | No            |
| POST   | `/auth/refresh`   | Refresh access token       | No            |
| POST   | `/auth/logout`    | Logout, revoke token       | No            |
| GET    | `/auth/me`        | Get current user           | Yes           |

### Tasks
| Method | Endpoint            | Description                         | Auth Required |
|--------|---------------------|-------------------------------------|---------------|
| GET    | `/tasks`            | List tasks (pagination/filter/search) | Yes         |
| POST   | `/tasks`            | Create a task                       | Yes           |
| GET    | `/tasks/stats`      | Get task statistics                 | Yes           |
| GET    | `/tasks/:id`        | Get single task                     | Yes           |
| PATCH  | `/tasks/:id`        | Update task                         | Yes           |
| DELETE | `/tasks/:id`        | Delete task                         | Yes           |
| PATCH  | `/tasks/:id/toggle` | Toggle task status                  | Yes           |

### Query Parameters for GET /tasks
- `page` — Page number (default: 1)
- `limit` — Items per page (default: 10, max: 50)
- `status` — Filter by `PENDING`, `IN_PROGRESS`, `COMPLETED`
- `priority` — Filter by `LOW`, `MEDIUM`, `HIGH`
- `search` — Search by title or description
- `sortBy` — Sort field (default: `createdAt`)
- `sortOrder` — `asc` or `desc`

---

## Frontend Setup (Next.js)

### Installation & Run

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

App starts at: `http://localhost:3000`

### Environment Variables (`frontend/.env.local`)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## Features

### Backend
- ✅ JWT Authentication (Access + Refresh Token rotation)
- ✅ Password hashing with bcrypt
- ✅ Prisma ORM with SQLite database
- ✅ Full CRUD for tasks
- ✅ Pagination, filtering, searching
- ✅ Input validation with express-validator
- ✅ Proper HTTP status codes & error handling
- ✅ TypeScript throughout
- ✅ CORS configured

### Frontend
- ✅ Login & Registration pages
- ✅ Automatic token refresh on 401
- ✅ Task dashboard with stats overview
- ✅ Create, Edit, Delete, Toggle tasks
- ✅ Filter by status & priority
- ✅ Search by title/description
- ✅ Pagination
- ✅ Toast notifications for all actions
- ✅ Responsive design (mobile + desktop)
- ✅ TypeScript throughout

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Backend   | Node.js, Express, TypeScript      |
| Database  | SQLite (via Prisma ORM)           |
| Auth      | JWT (access + refresh tokens)     |
| Frontend  | Next.js 14, TypeScript            |
| Styling   | Tailwind CSS                      |
| Forms     | React Hook Form + Zod validation  |
| HTTP      | Axios (with interceptors)         |
| Toast     | react-hot-toast                   |

---

## Production Build

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

---

## For Production
1. Change `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` to long random strings
2. Switch `DATABASE_URL` to PostgreSQL or MySQL for production
3. Update `FRONTEND_URL` in backend `.env`
4. Update `NEXT_PUBLIC_API_URL` in frontend `.env.local`
