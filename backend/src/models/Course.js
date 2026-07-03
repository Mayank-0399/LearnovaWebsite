import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  instructor: { type: String, required: true },
  level: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
  duration: { type: String, required: true },
  lessons: { type: Number, default: 12 },
  price: { type: Number, default: 0 },
  rating: { type: Number, default: 4.8 },
  students: { type: Number, default: 0 },
  image: { type: String, required: true },
  accent: { type: String, default: "violet" },
  featured: { type: Boolean, default: false },
  outcomes: [{ type: String }]
}, { timestamps: true });

export default mongoose.model("Course", courseSchema);
