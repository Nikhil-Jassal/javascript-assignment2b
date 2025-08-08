import mongoose from "mongoose";

const workoutSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  sets: { type: Number, default: 0 },
  reps: { type: Number, default: 0 },
  duration: { type: String, trim: true },
  notes: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now },
});

const Workout = mongoose.model("Workout", workoutSchema);
export default Workout;
