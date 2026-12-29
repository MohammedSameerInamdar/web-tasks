import { formatDistanceToNow } from "date-fns";
import { API } from "../config.js";
import { useWorkouts } from "../context/WorkoutContext.jsx";

function WorkoutCard({ workout }) {
  const { dispatch } = useWorkouts();

  const handleDelete = async () => {
    try {
      const res = await fetch(`${API}/${workout._id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      dispatch({ type: "DELETE_WORKOUT", payload: workout._id });
    } catch {
      alert("Could not delete the workout");
    }
  };

  return (
    <article>
      <h3>{workout.title}</h3>
      <p><b>Load (in Kgs):</b> {workout.load}</p>
      <p><b>Reps:</b> {workout.reps}</p>
      <p>{formatDistanceToNow(new Date(workout.createdAt), { addSuffix: true })}</p>
      <button className="delete" onClick={handleDelete} aria-label="Delete workout">🗑</button>
    </article>
  );
}

export default WorkoutCard;
