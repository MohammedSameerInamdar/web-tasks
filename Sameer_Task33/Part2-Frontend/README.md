# Part 2 - To-Do List Frontend (React + Axios)

## Overview
A React (Vite) To-Do List app that is connected to the backend of Part 1 with Axios. Every action of the user (add, edit, tick, delete, search, filter) sends a request to the API, and the screen is updated with the answer of the server. The tasks are saved in MongoDB, so they are still there after a refresh.

## Features
- Show the list of tasks from the backend
- Add a task (title + optional description)
- Edit a task (title and description)
- Mark a task as done / not done (checkbox)
- Delete a task, and clear all the completed tasks with one click
- Search tasks by title (the search is done by the server, it waits until the user stops typing)
- Filter: All, Pending, Completed
- Loading spinner while the data comes, and a message if the free server is waking up
- Error messages if a request fails, with a **Try again** button when the list can not be loaded
- Buttons of a task are disabled while its request is running
- Responsive design (phone, tablet, desktop) and hover transitions

## Tech used
React 19, Vite, Axios, plain CSS

## Setup
1. Install Node.js 18 or newer
2. Start the backend of Part 1 first (see its README)
3. In this folder run `npm install`
4. Copy `.env.example` to `.env` (the default value points to the local backend)
5. `npm run dev` and open the address shown (usually http://localhost:5173)

### Environment variable
| Variable | Meaning | Example |
|----------|---------|---------|
| `VITE_API_URL` | Address of the backend API, with `/api` and no slash at the end | `http://localhost:5000/api` or `https://your-backend.onrender.com/api` |

The value is put into the app when it is built (`npm run build`), so it must be set **before** building. The backend must allow the address of this app in its `CLIENT_ORIGIN` variable.

## Folder structure
```
Part2-Frontend/
  src/
    main.jsx, App.jsx, index.css
    api/taskApi.js          all the Axios calls (one function for every API) and the error message helper
    hooks/useTasks.js       custom hook: tasks, filters, search, loading, errors and all the actions
    components/
      TaskForm.jsx          add a task
      TaskFilters.jsx       search box, filter buttons, clear completed
      TaskList.jsx          the list (or the empty message)
      TaskItem.jsx          one task: normal view and edit view
      Loader.jsx            spinner
      ErrorBanner.jsx       error message box
  public/favicon.svg
  screenshots/              screenshots of the app
  test-results/             log of the integration test
```

## How the frontend uses the APIs
| User action | Axios call | API |
|-------------|-----------|-----|
| Page opens, filter or search changes | `getTasks(params)` | GET `/tasks?completed=...&search=...` |
| Add a task | `createTask(data)` | POST `/tasks` |
| Edit and save | `updateTask(id, data)` | PUT `/tasks/:id` |
| Tick the checkbox | `patchTask(id, { completed })` | PATCH `/tasks/:id` |
| Delete | `deleteTask(id)` | DELETE `/tasks/:id` |
| Clear completed | `deleteCompletedTasks()` | DELETE `/tasks?completed=true` |

State management: `useState` / `useEffect` inside the custom hook `useTasks`. The components only receive data and functions as props.

## Testing
The app was tested in a real browser together with the real backend and a database (see `test-results/integration-test-log.txt`, 24 checks, all passed):
- empty list message, adding tasks (newest first), empty title message
- ticking a task, the Pending / Completed filters, search with and without results
- editing (and the empty title message), reload of the page (data is still there), delete, clear completed
- after every action the data in the backend was checked, so the frontend and the backend are in sync
- error cases: server stopped while adding (error message, the typed text is kept), server stopped while loading (error message + Try again), the list loads again when the server is back
- loading spinner and the "server is waking up" message with a slow server
- mobile screen (no horizontal scroll)

Screenshots are in the `screenshots` folder.

## Deployment
- Backend: Render (see Part 1 README)
- Frontend: build with `VITE_API_URL` set to the Render address, then upload the `dist` folder content to a static host (GitHub Pages, Netlify...)
  ```
  VITE_API_URL=https://your-backend.onrender.com/api npm run build
  ```
  (on Windows Command Prompt: `set VITE_API_URL=https://your-backend.onrender.com/api && npm run build`)
- In Render set `CLIENT_ORIGIN` to the address of the deployed frontend (for GitHub Pages: `https://<username>.github.io`)

## Challenges faced and how they were solved
- **Slow old answers replacing new ones:** when the user types fast in the search box, many requests are sent and an old answer can arrive last. The search waits 300 ms after typing stops, and every new request cancels the old one with an `AbortController`.
- **Keeping the screen and the database in sync:** after add, edit or tick, the list is updated with the task that the **server sent back**, not with a guess. If the task no longer fits the filter (for example a ticked task in the Pending view) it disappears from the list.
- **PUT replaces everything:** when editing the title, the `completed` status is sent again, otherwise it would go back to `false`.
- **Showing useful errors:** the backend sends a clear message and details. One helper (`getErrorMessage`) turns every Axios error (server error, no internet, timeout) into text for the user. Failed adds keep the typed text so the user does not lose it.
- **Double clicks:** while a task is waiting for the server its buttons are disabled.
- **Free server wakes up slowly:** the first request to the free Render server can take up to a minute. The timeout is long and the spinner shows an explanation after 4 seconds.
- **CORS:** the browser blocked calls to the backend until the backend allowed the address of the frontend (`CLIENT_ORIGIN`).
- **API address in the built app:** the address is different on a computer and on the internet, so it is read from `VITE_API_URL`, which is set when the app is built.
