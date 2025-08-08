import Workout from "../models/workout.js";

export const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find().sort({ createdAt: -1 });
    res.render("workouts", { workouts });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
};

export const showAddForm = (req, res) => {
  res.render("addWorkout");
};

export const addWorkout = async (req, res) => {
  const { title, sets, reps, duration, notes } = req.body;
  try {
    await Workout.create({ title, sets, reps, duration, notes });
    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
};

export const showEditForm = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);
    if (!workout) {
      return res.status(404).send("Workout not found");
    }
    res.render("editWorkout", { workout });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
};

export const editWorkout = async (req, res) => {
  const { title, sets, reps, duration, notes } = req.body;
  try {
    await Workout.findByIdAndUpdate(req.params.id, { title, sets, reps, duration, notes });
    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
};

export const deleteWorkout = async (req, res) => {
  try {
    await Workout.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
};
