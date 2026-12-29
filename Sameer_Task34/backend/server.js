import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import User from "./models/User.js";
import Post from "./models/Post.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Task 34 API is running"));

// add a new user
app.post("/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    const message = err.code === 11000 ? "Email already exists" : err.message;
    res.status(400).json({ message });
  }
});

// extra route, used to fill the author dropdown
app.get("/users", async (req, res) => {
  try {
    res.json(await User.find());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// add a new post linked to a user
app.post("/posts", async (req, res) => {
  try {
    const exists = await User.findById(req.body.user);
    if (!exists) return res.status(404).json({ message: "User not found" });
    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// get all posts with user info
app.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log("Server running on port " + PORT));
  })
  .catch((err) => {
    console.log("Connection failed:", err.message);
    process.exit(1);
  });
