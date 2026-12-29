import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const app = express();
app.use(cors());
app.use(express.json());

// secret comes from Render; random one is used if it is not set
const SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex");
const users = []; // users are stored in an array

app.get("/", (req, res) => res.send("Task 36 API is running"));

app.post("/register", async (req, res) => {
  const { username, password } = req.body || {};
  if (typeof username !== "string" || typeof password !== "string" || !username.trim() || password.length < 6) {
    return res.status(400).json({ message: "Enter a username and a password of at least 6 characters" });
  }
  const hash = await bcrypt.hash(password, 10);
  if (users.find((u) => u.username === username.trim())) {
    return res.status(409).json({ message: "Username already taken" });
  }
  users.push({ username: username.trim(), password: hash });
  res.status(201).json({ message: "Registered successfully, now log in" });
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body || {};
  const user = users.find((u) => u.username === String(username).trim());
  if (!user || !(await bcrypt.compare(String(password), user.password))) {
    return res.status(401).json({ message: "Wrong username or password" });
  }
  const token = jwt.sign({ username: user.username }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

// middleware to check the token
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token, please log in" });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(403).json({ message: "Invalid or expired token" });
  }
}

app.get("/protected", verifyToken, (req, res) => {
  res.json({ message: `Hello ${req.user.username}, you can access the protected route` });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
