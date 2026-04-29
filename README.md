# 📋 Tasks API

A backend REST API built with **Express.js**, **TypeScript**, **Prisma**, and **PostgreSQL** featuring full authentication (Signup, Email Verification, Login with JWT) and a Tasks CRUD module linked to authenticated users.

---

## ✨ Features

- **Signup** with Zod schema validation + email verification via Nodemailer
- **Email Verification** using a secure random token
- **Login** with JWT Access Token (15m) + Refresh Token (7d) with token rotation
- **JWT Middleware** to protect all task routes
- **Tasks CRUD** — fully linked to the authenticated user (no cross-user access)
- Clean layered architecture: `controllers → services → repositories`

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Express.js + TypeScript |
| Database | PostgreSQL (via [Neon](https://neon.tech) or local) |
| ORM | Prisma |
| Validation | Zod |
| Auth | JWT (`jsonwebtoken`) + bcryptjs |
| Email | Nodemailer (Gmail SMTP) |

---

## 📁 Project Structure

```
src/
├── controllers/     # Request handlers (auth, task)
├── services/        # Business logic
├── repositories/    # Data access layer (Prisma queries)
├── routes/          # Route definitions with middleware
├── schema/          # Zod validation schemas
├── middleware/      # Auth (JWT) + Validation middlewares
├── lib/             # Prisma client, JWT helpers, Nodemailer
└── server.ts        # Entry point
prisma/
└── schema.prisma    # DB schema (User, Task)
```

---

## ⚙️ Setup & Installation

### 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd tasks-api
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in your `.env`:

```env
APP_NAME="Tasks API"
PORT=8000
NODE_ENV=development
DATABASE_URL="postgresql://..."     # Get from Neon.tech or local Postgres
BACKEND_URL="http://localhost:8000"
JWT_SECRET=your_strong_random_secret
FRONTEND_URL="http://localhost:3000"
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASSWORD=your_gmail_app_password   # See: https://youtu.be/74QQfPrk4vE
SMTP_FROM=your@gmail.com
```

> **Generate JWT_SECRET:**
> ```bash
> node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
> ```

### 3. Set up the database

```bash
npm run db:generate    # Generate Prisma Client
npm run db:migrate     # Run migrations (creates tables)
```

### 4. Start the development server

```bash
npm run dev
```

Server runs at `http://localhost:8000`

---

## 📡 API Endpoints

### 🔑 Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/v1/signup` | Register a new account | No |
| `GET` | `/api/auth/v1/verify-email?token=...` | Verify email address | No |
| `POST` | `/api/auth/v1/login` | Login and receive tokens | No |
| `POST` | `/api/auth/v1/refresh-token` | Rotate access + refresh tokens | No |
| `POST` | `/api/auth/v1/logout` | Revoke refresh token | Yes |

### 📋 Tasks (all protected — requires `Authorization: Bearer <accessToken>`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks/v1/` | Get all tasks for the logged-in user |
| `GET` | `/api/tasks/v1/:id` | Get a single task by ID |
| `POST` | `/api/tasks/v1/` | Create a new task |
| `PATCH` | `/api/tasks/v1/:id` | Update a task |
| `DELETE` | `/api/tasks/v1/:id` | Delete a task |

---

## 📬 Request / Response Examples

### POST `/api/auth/v1/signup`
```json
// Body
{
  "name": "Juan Dela Cruz",
  "email": "juan@example.com",
  "password": "Password123"
}

// Response 201
{
  "success": true,
  "message": "Account created. Please check your email to verify your account.",
  "userId": "clxyz..."
}
```

### POST `/api/auth/v1/login`
```json
// Body
{
  "email": "juan@example.com",
  "password": "Password123"
}

// Response 200
{
  "success": true,
  "accessToken": "eyJ...",
  "refreshToken": "eyJ...",
  "user": { "id": "clxyz...", "name": "Juan Dela Cruz", "email": "juan@example.com" }
}
```

### POST `/api/tasks/v1/`
```json
// Headers: Authorization: Bearer <accessToken>
// Body
{
  "title": "Finish the backend activity",
  "description": "Build Express API with auth and CRUD",
  "priority": "HIGH",
  "status": "IN_PROGRESS",
  "dueDate": "2026-05-15T00:00:00.000Z"
}

// Response 201
{
  "success": true,
  "data": {
    "id": "clxyz...",
    "title": "Finish the backend activity",
    "status": "IN_PROGRESS",
    "priority": "HIGH",
    "userId": "clxyz...",
    ...
  }
}
```

---

## 🗃️ Database Schema

```prisma
model User {
  id                     String   @id @default(cuid())
  name                   String
  email                  String   @unique
  password               String
  isEmailVerified        Boolean  @default(false)
  emailVerificationToken String?
  refreshToken           String?
  tasks                  Task[]
}

model Task {
  id          String     @id @default(cuid())
  title       String
  description String?
  status      TaskStatus @default(PENDING)   // PENDING | IN_PROGRESS | DONE
  priority    Priority   @default(MEDIUM)    // LOW | MEDIUM | HIGH
  dueDate     DateTime?
  userId      String
  user        User       @relation(...)
}
```

---

## 🏗️ Build for Production

```bash
npm run build    # Compiles TypeScript to dist/
npm start        # Runs dist/server.js
```
