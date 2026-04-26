# Voice-First Task App — API

A RESTful API built with **Express**, **TypeScript**, **MongoDB (Mongoose)**, and **Zod** for validation. Supports JWT-based authentication, full task CRUD, and AI-powered natural language processing via Google Gemini and AssemblyAI for voice transcription.

---

## Table of Contents

- [Requirements](#requirements)
- [Environment Variables](#environment-variables)
- [Setup — Manual](#setup--manual)
- [Seeding Dummy Data](#seeding-dummy-data)
- [Setup — Docker Compose](#setup--docker-compose)
- [Folder Structure](#folder-structure)
- [API Routes](#api-routes)

---

## Requirements

| Tool                    | Version                   |
| ----------------------- | ------------------------- |
| Node.js                 | 22 LTS                    |
| npm                     | >= 10                     |
| MongoDB                 | 8.2.7 (via Docker)        |
| Docker & Docker Compose | Latest (for Docker setup) |

---

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable             | Description                                                     |
| -------------------- | --------------------------------------------------------------- |
| `NODE_ENV`           | `development` or `production`                                   |
| `PORT`               | Port the server listens on (default: `3000`)                    |
| `MONGO_URI`          | Full MongoDB connection string                                  |
| `JWT_SECRET`         | Secret key used to sign JWTs                                    |
| `JWT_TTL`            | Token expiry duration in seconds (e.g. `7200` = 2 hours)       |
| `GEMINI_API_KEY`     | Google Gemini API key for AI task processing                    |
| `ASSEMBLY_AI_API_KEY`| AssemblyAI API key for server-side audio transcription          |

---

## Setup — Manual

Use this approach when running MongoDB locally on your machine.

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Set `MONGO_URI` to point to your **local** MongoDB instance:

```env
MONGO_URI=mongodb://localhost:27017/voice_first_task
```

> If your local MongoDB requires authentication, include credentials:
>
> ```env
> MONGO_URI=mongodb://username:password@localhost:27017/voice_first_task?authSource=admin
> ```

### 3. Run in development mode

```bash
npm run dev
```

### 4. Build and run in production mode

```bash
npm run build
npm run start
```

The server will start at **http://localhost:3000**.

---

## Seeding Dummy Data

The project includes a seeder that reads pre-generated CSV files (`data/users.csv` and `data/tasks.csv`) and bulk-inserts ~400 realistic tasks across 3 users into MongoDB. This is useful for testing analytics KPIs on the dashboard.

> ⚠️ **Warning:** The seeder calls `deleteMany` on both collections before inserting. All existing data will be lost.

#### Manual (local MongoDB)

Ensure your `.env` is configured and MongoDB is running, then run the seeder directly with `tsx`:

```bash
npx tsx src/scripts/seed.ts
```

This will:
1. Drop all existing `users` and `tasks` collections
2. Insert 3 seeded users (passwords are bcrypt-hashed)
3. Insert all tasks linked to their respective users by `userId`

#### Docker (running against the Compose MongoDB container)

Make sure you are inside the `api/` directory first. If the Compose stack is already running (`docker compose up -d`), follow these three steps:

**Step 1 — Navigate to the `api/` directory**

```bash
cd api
```

**Step 2 — Copy the CSV data files into the running API container**

```bash
docker cp data/. voice_first_task_api:/app/data/
```

**Step 3 — Run the seed command inside the container**

```bash
docker exec -it voice_first_task_api npm run seed
```


---

## Setup — Docker Compose

### 1. Configure environment

```bash
cp .env.example .env
```

> ⚠️ **Important:** When running via Docker Compose, the API and MongoDB containers communicate over an internal Docker network. Use **`voice_first_task_mongo`** (the Compose service name) as the host — **not** `localhost`.
>
> ```env
> MONGO_URI=mongodb://root:password@voice_first_task_mongo:27017/voice_first_task?authSource=admin
> ```

### 2. Start all services

```bash
docker compose up --build
```

This will:

1. Build the production image for the API using the multi-stage `Dockerfile`
2. Pull and start the `mongo:8.2.7` container
3. Wait for MongoDB to pass its health check before starting the API
4. Expose the API on **http://localhost:3000**

### 3. Stop all services

```bash
docker compose down
```

To also remove the MongoDB data volume:

```bash
docker compose down -v
```

---

## Folder Structure

```
api/
├── src/
│   ├── index.ts              # App entry point & Express server bootstrap
│   │
│   ├── config/               # Environment variable loading & Zod validation
│   │
│   ├── controllers/          # Route handlers (auth, task, AI)
│   │
│   ├── middlewares/          # JWT auth guard, Zod validation middleware, error handler
│   │
│   ├── models/               # Mongoose models (User, Task)
│   │
│   ├── routes/               # Route definitions (auth, task, AI)
│   │
│   ├── services/             # Business logic (auth, task CRUD, AI processing, AssemblyAI)
│   │
│   ├── types/                # Shared TypeScript types & interfaces
│   │
│   ├── utils/                # Utility functions (e.g., transform-response)
│   │
│   └── validations/          # Zod schemas for request validation & response transformation
│
├── scripts/                  # Database seeder scripts
├── Dockerfile
├── tsconfig.json
├── package.json
├── .env.example
└── .env
```

---

## API Routes

### Health Check

| Method | Path   | Auth | Description                           |
| ------ | ------ | ---- | ------------------------------------- |
| `GET`  | `/api` | ❌   | Returns a simple health check response |

### Auth — `/api/auth`

| Method | Path               | Auth | Description              |
| ------ | ------------------ | ---- | ------------------------ |
| `POST` | `/api/auth/signup` | ❌   | Register a new user      |
| `POST` | `/api/auth/login`  | ❌   | Login and receive a JWT  |

### Tasks — `/api/tasks`

All task routes require a valid JWT in the `Authorization: Bearer <token>` header.

| Method   | Path             | Auth | Description                                    |
| -------- | ---------------- | ---- | ---------------------------------------------- |
| `GET`    | `/api/tasks`     | ✅   | List tasks with optional `status`, `page`, `limit` filtering |
| `POST`   | `/api/tasks`     | ✅   | Create a new task                              |
| `GET`    | `/api/tasks/kpi` | ✅   | Get aggregated KPI analytics for the user      |
| `GET`    | `/api/tasks/:id` | ✅   | Get a single task by ID                        |
| `PATCH`  | `/api/tasks/:id` | ✅   | Update a task by ID                            |
| `DELETE` | `/api/tasks/:id` | ✅   | Delete a task by ID                            |

### AI — `/api/ai`

All AI routes require a valid JWT in the `Authorization: Bearer <token>` header.

| Method | Path                 | Auth | Description                                                   |
| ------ | -------------------- | ---- | ------------------------------------------------------------- |
| `POST` | `/api/ai/process`    | ✅   | Process a natural language message and extract task intent     |
| `POST` | `/api/ai/transcript` | ✅   | Upload an audio file (`multipart/form-data`) for transcription |
