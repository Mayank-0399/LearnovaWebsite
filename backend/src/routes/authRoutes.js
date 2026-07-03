import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
const tokenFor = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
const userPayload = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role });

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "All fields are required." });
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters." });
    if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: "An account with that email already exists." });
    const role = email.toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase() ? "admin" : "student";
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), role });
    res.status(201).json({ token: tokenFor(user._id), user: userPayload(user) });
  } catch (error) { res.status(500).json({ message: "Could not create your account." }); }
});

router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email?.toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(req.body.password || "", user.password))) return res.status(401).json({ message: "Invalid email or password." });
  res.json({ token: tokenFor(user._id), user: userPayload(user) });
});

router.get("/me", protect, (req, res) => res.json({ user: userPayload(req.user) }));
export default router;
