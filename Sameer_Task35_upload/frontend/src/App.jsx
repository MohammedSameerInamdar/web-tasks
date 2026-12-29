import { useEffect, useState } from "react";
import { API } from "./config.js";
import { useWorkouts } from "./context/WorkoutContext.jsx";
import WorkoutCard from "./components/WorkoutCard.jsx";
import WorkoutForm from "./components/WorkoutForm.jsx";

function App() {
  const { workouts, dispatch } = useWorkouts();
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        dispatch({ type: "SET_WORKOUTS", payload: data });
      })
      .catch(() => setError("Could not load workouts. Check that the backend is running."));
  }, [dispatch]);

  return (
    <>
      <header><h1>Workout Budyyy</h1></header>
      <main>
        <section>
          {error && <p className="error">{error}</p>}
          {!error && !workouts && <p>Loading...</p>}
          {workouts?.length === 0 && <p>No workouts yet. Add your first one.</p>}
          {workouts?.map((w) => <WorkoutCard key={w._id} workout={w} />)}
        </section>
        <WorkoutForm />
      </main>
    </>
  );
}

export default App;
