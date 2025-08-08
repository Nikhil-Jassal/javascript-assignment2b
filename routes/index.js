// routes/workoutRoutes.js

import express from "express";
import Workout from "../models/workout.js";

const router = express.Router();

// Home - show all workouts
router.get("/", async (req, res) => {
  try {
    const workouts = await Workout.find().sort({ createdAt: -1 });
    res.render("workouts", { workouts });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// Show Add form
router.get("/add", (req, res) => {
  res.render("addWorkout");
});

// Handle Add form
router.post("/add", async (req, res) => {
  const { title, sets, reps, duration, notes } = req.body;
  try {
    await Workout.create({ title, sets, reps, duration, notes });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// Show Edit form
router.get("/edit/:id", async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);
    res.render("editWorkout", { workout });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading workout");
  }
});

// Handle Edit form
router.post("/edit/:id", async (req, res) => {
  const { title, sets, reps, duration, notes } = req.body;
  try {
    await Workout.findByIdAndUpdate(req.params.id, {
      title,
      sets,
      reps,
      duration,
      notes,
    });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating workout");
  }
});

// Handle Delete
router.post("/delete/:id", async (req, res) => {
  try {
    await Workout.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting workout");
  }
});

export default router;
