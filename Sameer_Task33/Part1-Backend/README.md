# Part 1 - To-Do List Backend (Node.js + Express.js + MongoDB)

## Overview
A REST API for a To-Do List app. It saves the tasks in a MongoDB database using Mongoose. The code is split into **routes -> controllers -> services -> model**, with validation and error handling in middleware.

## Tech used
- Node.js, Express.js (v5)
- MongoDB with Mongoose
- dotenv (environment variables), cors

## Setup
1. Install Node.js 18 or newer
2. Open this folder in a terminal and run `npm install`
3. Copy `.env.example` to `.env` and fill in the values (see the table below)
4. Start the server
   - development (restarts on file change): `npm run dev`
   - normal: `npm start`
5. Open http://localhost:5000/api/health, it should show `{"status":"ok", ...}`

### Environment variables (`.env`)
| Variable | Meaning | Example |
|----------|---------|---------|
| `PORT` | Port of the server (hosting sites set it by themselves) | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:password@cluster0.abcde.mongodb.net/todo-app?retryWrites=true&w=majority` |
| `CLIENT_ORIGIN` | Address of the React app that is allowed to call the API (CORS). Use a comma between more than one address | `http://localhost:5173` |
| `MONGODB_URI_TEST` | (only for `npm test`) a **separate** database for the tests, because the tests delete tasks | `mongodb://127.0.0.1:27017/todo-app-test` |

The `.env` file is in `.gitignore`, so the password is never pushed to GitHub.

## MongoDB Atlas (free database) in short
1. Create a free account and a free **M0** cluster at https://www.mongodb.com/atlas
2. **Database Access** -> add a database user (username + password)
3. **Network Access** -> add the IP address `0.0.0.0/0` (needed because hosting sites have changing addresses)
4. **Connect -> Drivers** -> copy the connection string, put your password in it and add the database name `todo-app` before the `?`

## Folder structure
```
Part1-Backend/
  server.js                    starts the app: connects to MongoDB, then listens on the port
  src/
    app.js                     express app: cors, json, routes, 404 and error handler
    config/db.js               MongoDB connection
    models/Task.js             Mongoose schema (title, description, completed + timestamps)
    routes/task.routes.js      which URL + method goes to which controller
    controllers/task.controller.js   reads the request, calls the service, sends the response
    services/task.service.js   all the database work
    middleware/validateTask.js       checks the data sent by the client
    middleware/notFound.js           404 for unknown routes
    middleware/errorHandler.js       one JSON format for every error
    utils/ApiError.js, asyncHandler.js
  test/api.test.js             automatic tests (20 tests)
  postman/Todo-API.postman_collection.json   Postman collection (18 requests)
  test-results/                results of the test runs
```

## APIs
Base URL: `http://localhost:5000/api`

| Operation | Method | Endpoint | Success |
|-----------|--------|----------|---------|
| Add a task | POST | `/tasks` | 201 |
| Get all tasks (filter, search, sort) | GET | `/tasks?completed=true&search=react&sort=-createdAt` | 200 |
| Get one task | GET | `/tasks/:id` | 200 |
| Update a task (full) | PUT | `/tasks/:id` | 200 |
| Update a task (partly, e.g. mark as done) | PATCH | `/tasks/:id` | 200 |
| Delete a task | DELETE | `/tasks/:id` | 200 |
| Delete all completed tasks | DELETE | `/tasks?completed=true` | 200 |
| Health check | GET | `/health` | 200 |

### Task format
```json
{
  "id": "676d0c1f2b8e4a0012ab34cd",
  "title": "Finish React assignment",
  "description": "Submit it before Friday",
  "completed": false,
  "createdAt": "2026-12-26T08:00:00.000Z",
  "updatedAt": "2026-12-26T08:00:00.000Z"
}
```
The `id` is the MongoDB `_id` (the database makes it, so it is always unique). It is sent as `id` and `_id` / `__v` are hidden.

### Examples
**POST /api/tasks**
```json
{ "title": "Finish React assignment", "description": "Submit it before Friday" }
```
-> `201` with the new task. Only `title` (required, 1 to 100 characters) and `description` (optional, up to 500 characters) are used, `id`, `completed` and dates are set by the server.

**PATCH /api/tasks/:id** - only the fields that are sent are changed
```json
{ "completed": true }
```
**PUT /api/tasks/:id** - replaces the task (`title` is required, `description` and `completed` go back to the default values if they are not sent)

**GET /api/tasks** -> `{ "count": 2, "tasks": [ ... ] }` (newest first). Query options: `completed` (`true` / `false`), `search` (text inside the title, not case sensitive), `sort` (`createdAt`, `-createdAt`, `title`, `-title`).

**DELETE /api/tasks/:id** -> `{ "message": "Task deleted successfully", "id": "..." }`
**DELETE /api/tasks?completed=true** -> `{ "message": "Completed tasks deleted successfully", "deletedCount": 3 }`

### Errors
Every error has the same shape:
```json
{ "status": 400, "error": "Bad Request", "message": "Validation failed", "details": ["title is required and can not be empty"] }
```
| Status | When |
|--------|------|
| 400 | wrong data (empty title, wrong type, unknown field, broken JSON, bad id, wrong query value) |
| 404 | task or route not found |
| 413 | request body too large |
| 500 | unexpected server error (the real reason is only written in the server log, not sent to the client) |

## Validation and error handling
- `validateTask.js` checks the body and the query before the controller runs (title length, types, unknown fields, at least one field for PATCH...)
- The Mongoose schema also checks the data (second safety net)
- A bad id (not 24 hexadecimal characters) gives 400 and an id that does not exist gives 404
- `DELETE /api/tasks` without `completed=true` is refused, so the whole list can never be deleted by mistake
- `errorHandler.js` turns every error (our own, Mongoose, broken JSON...) into the JSON format above

## Testing
### Postman
1. Start the server
2. In Postman click **Import** and choose `postman/Todo-API.postman_collection.json`
3. The variable `baseUrl` is `http://localhost:5000/api` (change it to the deployed address to test the live server)
4. Run the requests in order (1 to 18) or use **Run collection**. Every request has tests (status code and body checks). The id of the created task is saved in the variable `taskId` automatically.

The collection was also run with Newman (Postman's command line runner): 18 requests, 27 assertions, 0 failed. See `test-results/postman-newman-results.txt`.

### Automatic tests
`npm test` runs 20 tests (every API, validation errors, 404s, filters, search, sort, CORS). It needs a separate test database in `MONGODB_URI_TEST`. All 20 passed, see `test-results/api-tests-output.txt`.

## Deployment (Render)
1. Push the code to GitHub
2. Render -> **New + -> Web Service** -> connect the repository
3. Settings: **Root Directory** = the folder of this backend, **Build Command** = `npm install`, **Start Command** = `npm start`, **Instance Type** = Free
4. **Environment** variables: `MONGODB_URI` (Atlas link) and `CLIENT_ORIGIN` (address of the deployed React app, for example `https://mohammedsameerinamdar.github.io`)
5. Open `<render-address>/api/health` to check that it works

## Challenges faced and how they were solved
- **Where to put the code:** one file with everything gets messy. The code was split into routes, controllers, services and a model, so each file has one job and the database code is only in the service.
- **Mongoose `_id` and `__v`:** the frontend should not see database details. A `toJSON` transform in the schema sends a clean `id` and hides `_id` and `__v`.
- **Checking the id:** Mongoose accepts some 12 character texts as ids, which would give confusing results. The id is checked with a 24 hexadecimal characters rule, so a bad id gives a clear 400.
- **Search text typed by the user:** the search uses a regular expression, so characters like `.` or `*` could change the meaning. The text is escaped first, so it is always searched as normal text.
- **One error format:** errors come from different places (validation, Mongoose, broken JSON, missing routes). One error handler turns all of them into the same JSON and hides the details of 500 errors.
- **PUT and PATCH:** PUT replaces the task and PATCH changes only the sent fields. They have separate validation rules so the checkbox can send just `completed`.
- **CORS:** the browser blocks calls from the React app to a different address. The `cors` package is used and only the addresses in `CLIENT_ORIGIN` are allowed.
- **Keeping secrets safe:** the database password is only in `.env` (ignored by git) and in the hosting site settings, `.env.example` has no real values.
- **Tests that delete data:** the tests and `DELETE ?completed=true` can remove tasks, so the tests only run when a separate `MONGODB_URI_TEST` database is given.
- **Free hosting sleeps:** the Render free server sleeps after some idle time and the first request can take about a minute. The React app shows a loading message for this.
