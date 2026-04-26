# Voice-First Task App — Frontend

A React + TypeScript single-page application built with **Vite**, **TailwindCSS v4**, **shadcn/ui**, **TanStack Query**, and **Zustand**. Provides an AI-powered chat interface for natural language task management, a voice input system with hybrid browser/server transcription, and an analytics dashboard.

---

## Table of Contents

- [Requirements](#requirements)
- [Environment Variables](#environment-variables)
- [Setup — Manual](#setup--manual)
- [Setup — Docker Compose](#setup--docker-compose)
- [Folder Structure](#folder-structure)
- [Key Features](#key-features)

---

## Requirements

| Tool                    | Version                   |
| ----------------------- | ------------------------- |
| Node.js                 | 22 LTS                    |
| npm                     | >= 10                     |
| Docker & Docker Compose | Latest (for Docker setup) |

> The frontend connects to the backend API. Ensure the API server is running before starting the frontend.

---

## Environment Variables

Create a `.env` file in the `frontend/` directory:

| Variable        | Description                                  |
| --------------- | -------------------------------------------- |
| `VITE_API_URL`  | Base URL of the backend API (e.g. `http://localhost:3000/api`) |

**Example `.env`:**

```env
VITE_API_URL=http://localhost:3000/api
```

---

## Setup — Manual

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Set `VITE_API_URL` to point to your running API instance:

```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Run in development mode

```bash
npm run dev
```

The app will start at **http://localhost:5173**.

### 4. Build and preview in production mode

```bash
npm run build
npm run preview
```

---

## Setup — Docker Compose

The frontend is served via **nginx** in Docker. Run from the **project root** (not the `frontend/` folder).

### 1. Configure environment

Ensure the `frontend/.env` file exists with the API URL pointing to the Docker API service:

```env
VITE_API_URL=http://localhost:3000/api
```

> ⚠️ **Note:** The `VITE_API_URL` is baked into the static build at image build time. If your deployment URL changes, you must rebuild the image.

### 2. Start all services

```bash
docker compose up --build
```

This will:

1. Build the Vite production bundle using `node:22-alpine`
2. Serve the static output via `nginx:alpine` with SPA routing support
3. Expose the frontend on **http://localhost:80**

### 3. Stop all services

```bash
docker compose down
```

---

## Folder Structure

```
frontend/
├── src/
│   ├── App.tsx                  # Root component with Toaster
│   ├── main.tsx                 # Entry point (React DOM render)
│   ├── index.css                # Global styles & Tailwind tokens
│   │
│   ├── api/                     # TanStack Query hooks & Axios client
│   │   ├── axios-client.ts      # Axios instance with auth & 401 interceptors
│   │   ├── auth/                # Login & signup mutation hooks
│   │   ├── tasks/               # Task CRUD + KPI query hooks
│   │   └── ai/                  # AI process & transcript mutation hooks
│   │
│   ├── components/
│   │   └── ui/                  # shadcn/ui components (Button, Input, Badge, Table…)
│   │
│   ├── constant/                # Route path constants
│   │
│   ├── layout/                  # MainLayout with top navigation & logout
│   │
│   ├── lib/                     # Utility functions (e.g., cn)
│   │
│   ├── module/                  # Page-level feature modules
│   │   ├── auth/                # Login & Signup pages (RHF + Zod)
│   │   ├── chat/                # AI chat interface & action cards
│   │   │   ├── index.tsx        # Chat page
│   │   │   ├── cards/           # CreateCard, UpdateCard, DeleteCard
│   │   │   ├── input/           # MessageInput & VoiceInput components
│   │   │   └── empty.tsx        # Empty chat state
│   │   ├── dashboard/           # Analytics dashboard & task list
│   │   │   ├── index.tsx        # KPI cards & charts
│   │   │   └── task-list.tsx    # Paginated task table
│   │   └── home/                # Home page
│   │
│   ├── providers/               # TanStack QueryClientProvider
│   ├── routes/                  # React Router config & AuthGuard
│   └── store/                   # Zustand auth store (persisted)
│
├── nginx.conf                   # Nginx SPA routing config (used in Docker)
├── Dockerfile
├── vite.config.ts
├── tsconfig.json
├── package.json
└── .env
```

---

## Key Features

### 🔐 Authentication
- JWT-based login and signup with form validation via **React Hook Form** + **Zod**.
- Auth state (user, token) persisted in **Zustand** with `localStorage` via the `persist` middleware.
- Automatic **401 token expiry detection**: the Axios response interceptor clears the auth store and redirects to `/auth` when any protected request returns `401` (excluding login/signup endpoints).

### 💬 AI Chat Interface
- Sends natural language messages to `POST /api/ai/process`.
- Renders structured action cards (`CreateCard`, `UpdateCard`, `DeleteCard`) based on the AI's detected intent — each card manages its own confirm/reject state.
- Supports a **fetch** action to display the located task inline.

### 🎙️ Hybrid Voice Input
- **Native path** (Chrome/Edge): Uses the browser's `SpeechRecognition` API for real-time streaming transcription.
- **Fallback path** (Firefox/Safari): Records audio via `MediaRecorder`, sends the blob to `POST /api/ai/transcript`, and polls AssemblyAI for the completed transcript.

### 📊 Analytics Dashboard
- Displays 7 KPI metric cards sourced from a single MongoDB `$facet` aggregation.
- Includes **Task Status Distribution** and **Completion Health** progress bar charts.
- Paginated task list table with status badges and due date formatting.
