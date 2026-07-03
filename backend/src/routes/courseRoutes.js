import express from "express";
import Course from "../models/Course.js";
import User from "../models/User.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();
const makeSlug = (title) => title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.category && req.query.category !== "All") filter.category = req.query.category;
  if (req.query.search) filter.$or = [
    { title: { $regex: req.query.search, $options: "i" } },
    { description: { $regex: req.query.search, $options: "i" } }
  ];
  res.json(await Course.find(filter).sort({ featured: -1, createdAt: -1 }));
});
router.get("/mine", protect, async (req, res) => {
  const user = await User.findById(req.user._id).populate("enrolledCourses");
  res.json(user.enrolledCourses);
});
router.get("/:slug", async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug });
  if (!course) return res.status(404).json({ message: "Course not found." });
  res.json(course);
});
router.post("/:id/enroll", protect, async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found." });
  const user = await User.findById(req.user._id);
  if (!user.enrolledCourses.includes(course._id)) {
    user.enrolledCourses.push(course._id);
    course.students += 1;
    await Promise.all([user.save(), course.save()]);
  }
  res.json({ message: "Welcome to the course! It is now in My Learning." });
});
router.post("/", protect, adminOnly, async (req, res) => {
  const course = await Course.create({ ...req.body, slug: req.body.slug || makeSlug(req.body.title) });
  res.status(201).json(course);
});
router.put("/:id", protect, adminOnly, async (req, res) => {
  if (req.body.title && !req.body.slug) req.body.slug = makeSlug(req.body.title);
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.json(course);
});
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  await User.updateMany({}, { $pull: { enrolledCourses: req.params.id } });
  res.json({ message: "Course deleted." });
});
export default router;
