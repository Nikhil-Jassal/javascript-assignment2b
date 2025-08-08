import express from "express";
import {
  getWorkouts,
  showAddForm,
  addWorkout,
  showEditForm,
  editWorkout,
  deleteWorkout,
} from "../controllers/workoutController.js";

const router = express.Router();

router.get("/", getWorkouts);
router.get("/add", showAddForm);
router.post("/add", addWorkout);
router.get("/edit/:id", showEditForm);
router.post("/edit/:id", editWorkout);
router.post("/delete/:id", deleteWorkout);

export default router;
