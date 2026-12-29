import mongoose from "mongoose";
import Workout from "../models/Workout.js";

export const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find().sort({ createdAt: -1 });
    res.status(200).json(workouts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createWorkout = async (req, res) => {
  const { title, load, reps } = req.body || {};
  try {
    const workout = await Workout.create({ title, load, reps });
    res.status(201).json(workout);
  } catch (err) {
    if (err.name !== "ValidationError") {
      return res.status(500).json({ error: err.message });
    }
    const fields = Object.keys(err.errors);
    const error = Object.values(err.errors)
      .map((e) => (e.name === "CastError" ? `${e.path} has an invalid value` : e.message))
      .join(", ");
    res.status(400).json({ error, fields });
  }
};

export const deleteWorkout = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid workout id" });
  }
  try {
    const workout = await Workout.findByIdAndDelete(id);
    if (!workout) return res.status(404).json({ error: "Workout not found" });
    res.status(200).json(workout);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
