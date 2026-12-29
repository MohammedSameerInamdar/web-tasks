# Task 34 - Schema Reference

Express + Mongoose backend with a React (Vite) frontend. Each post stores a reference to a user, and `populate()` returns the user's name and email with the post.

## Routes
- POST /users - add a user
- GET /users - list users (for the dropdown)
- POST /posts - add a post linked to a user
- GET /posts - all posts with user info

## Run locally
Backend: create `backend/.env` with `MONGO_URI=your_connection_string`, then `npm install` and `npm start`.

Frontend: `cd frontend`, `npm install`, `npm run dev`.
