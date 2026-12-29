import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import workoutRoutes from "./routes/workouts.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/workouts", workoutRoutes);

// bad JSON and other errors
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log("MongoDB connected, server on port " + PORT)))
  .catch((err) => console.log("Connection failed:", err.message));
