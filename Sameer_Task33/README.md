# Task: MongoDB - To-Do List App (Node.js + Express.js + MongoDB + React)

This project has two parts. Each part has its own folder and its own README.

| Part | Folder | What it is |
|------|--------|------------|
| Part 1 | `Part1-Backend/` | The backend: REST API built with Node.js, Express.js and MongoDB (Mongoose) |
| Part 2 | `Part2-Frontend/` | The frontend: React app that uses the API with Axios |

The 7 APIs are the ones planned in the earlier task (Identifying APIs for To-Do List App with Express.js).

## Where to read what
- `Part1-Backend/README.md` - Part 1: set up, environment variables, APIs, structure, testing, deployment, challenges
- `Part2-Frontend/README.md` - Part 2: set up, environment variables, features, how the frontend talks to the backend, deployment, challenges

## Quick start (run everything on your computer)
You need Node.js 18 or newer and a MongoDB database (a free MongoDB Atlas cluster or a local MongoDB).

1. Backend (first terminal)
   ```
   cd Part1-Backend
   npm install
   copy .env.example .env      (on Mac/Linux: cp .env.example .env)
   # open .env and write your MongoDB link in MONGODB_URI
   npm run dev
   ```
   The API runs on http://localhost:5000
2. Frontend (second terminal)
   ```
   cd Part2-Frontend
   npm install
   copy .env.example .env      (on Mac/Linux: cp .env.example .env)
   npm run dev
   ```
   Open the address shown in the terminal (usually http://localhost:5173)

## Hosting
- Backend: Render (Web Service, root directory `Sameer_Task33/Part1-Backend`)
- Database: MongoDB Atlas (free cluster)
- Frontend: GitHub Pages
- The live links are given in the submission portal.

## Folder structure
```
Sameer_Task33/
  README.md
  Part1-Backend/    (server.js, src/, test/, postman/, test-results/, README.md)
  Part2-Frontend/   (src/, public/, screenshots/, test-results/, README.md)
```
