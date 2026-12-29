# Task 36 - Authentication with JWT

Express backend with a React (Vite) frontend.

## Routes
- POST /register - username and password (password is hashed, users are kept in an array)
- POST /login - returns a JWT valid for 1 hour
- GET /protected - needs `Authorization: Bearer <token>`

The frontend saves the token in localStorage and sends it to the protected route.

Note: since users are stored in an array, they are cleared when the server restarts.

## Run locally
- Backend: `cd backend`, `npm install`, `npm start`
- Frontend: `cd frontend`, `npm install`, `npm run dev`
