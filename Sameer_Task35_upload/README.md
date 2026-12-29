# Workout Buddy (MERN CRUD + Context)

Add, view and delete workouts. React Context with useReducer holds the global state.

## Run the backend
1. `cd backend`
2. Create a `.env` file with `MONGO_URI=your_atlas_connection_string`
3. `npm install`
4. `npm start` (runs on http://localhost:5000)

## Run the frontend
Open a second terminal.
1. `cd frontend`
2. `npm install`
3. `npm run dev` and open the link shown

## API
- GET /api/workouts - all workouts, latest first
- POST /api/workouts - create (title, load, reps)
- DELETE /api/workouts/:id - delete one
