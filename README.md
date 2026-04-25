# Voice First Task App

A project structured to contain both the frontend and backend architectures. This application provides a seamless voice-first experience for managing tasks.

---

## Table of Contents

- [About The Project](#about-the-project)
- [Project Guides](#project-guides)
- [Git Commit Structure](#git-commit-structure)

---

## About The Project

This project is a modern task management application built with a voice-first approach. It utilizes a powerful stack with a Node.js/Express backend (using TypeScript) and is designed to integrate cleanly with a frontend application.

---

## Project Guides

To keep the setup process clean and specific to each environment, the instructions for setting up the backend and frontend are located in their respective directories.

- **Backend Setup & Guide:** Please refer to the [Backend README](./api/README.md) for information on setting up the Express API, environment variables, and running the server.
- **Frontend Setup & Guide:** Please refer to the [Frontend README](./frontend/README.md) for instructions on running the user interface, building components, and styling. (Note: Frontend directory may be added in the future).

---

## Git Commit Structure

To maintain a clean, readable, and structured git history, we strictly enforce the following commit rules:

**1. Never commit frontend and backend code in the same commit.**
Keep commits isolated to the specific stack you are working on.

**2. Commit Message Format:**
You must prefix your commit messages according to the directory you are working in and the type of change:
- For backend changes: `backend_{type}: <message>`
- For frontend changes: `frontend_{type}: <message>`

### Allowed Commit Types (`{type}`)

- **`feat`**: Use when adding new functionality or a new feature to the application.
  - *Example:* `backend_feat: add user authentication endpoint`
  - *Example:* `frontend_feat: implement the authentication module`
- **`fix`**: Use when fixing a bug or resolving an issue.
  - *Example:* `backend_fix: resolve memory leak in task processing`
  - *Example:* `frontend_fix: fix alignment issue on the dashboard modal`
- **`update`**: Use when modifying existing logic, restructuring code, refactoring, or removing unwanted/deprecated code.
  - *Example:* `backend_update: restructure env validation using Zod`
  - *Example:* `frontend_update: remove unused CSS classes from layout`
