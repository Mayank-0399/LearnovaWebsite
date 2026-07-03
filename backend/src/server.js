import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import bcrypt from "bcryptjs";
import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import Course from "./models/Course.js";
import User from "./models/User.js";
import Contact from "./models/Contact.js";
import { seedCourses } from "./data/seedCourses.js";

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is required.");
  process.exit(1);
}

const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) return res.status(400).json({ message: "Please complete all fields." });
  await Contact.create({ name, email, subject, message });
  res.status(201).json({ message: "Thanks! We’ll get back to you within one business day." });
});

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientPath = path.resolve(__dirname, "../../frontend/dist");
if (process.env.NODE_ENV === "production") {
  app.use(express.static(clientPath));
  app.use((_req, res) => res.sendFile(path.join(clientPath, "index.html")));
}

const start = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  if (await Course.countDocuments() === 0) await Course.insertMany(seedCourses);
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && !(await User.findOne({ email: process.env.ADMIN_EMAIL.toLowerCase() }))) {
    await User.create({ name: "Learnova Admin", email: process.env.ADMIN_EMAIL, password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12), role: "admin" });
  }
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`Learnova running on port ${port}`));
};
start().catch((error) => { console.error("Startup failed:", error.message); process.exit(1); });
