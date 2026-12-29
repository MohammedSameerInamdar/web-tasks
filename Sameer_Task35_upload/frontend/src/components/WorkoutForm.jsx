import { useState } from "react";
import { API } from "../config.js";
import { useWorkouts } from "../context/WorkoutContext.jsx";

const empty = { title: "", load: "", reps: "" };
const labels = { title: "Exercise Title:", load: "Load (in Kg's):", reps: "Reps:" };

function WorkoutForm() {
  const { dispatch } = useWorkouts();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [badFields, setBadFields] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
        setBadFields(data.fields || []);
        return;
      }
      dispatch({ type: "ADD_WORKOUT", payload: data });
      setForm(empty);
      setError("");
      setBadFields([]);
    } catch {
      setError("Could not reach the server");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add a New Workout</h3>
      {Object.keys(labels).map((name) => (
        <label key={name}>
          {labels[name]}
          <input
            type={name === "title" ? "text" : "number"}
            value={form[name]}
            className={badFields.includes(name) ? "invalid" : ""}
            onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          />
        </label>
      ))}
      <button className="add">Add Workout</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default WorkoutForm;
