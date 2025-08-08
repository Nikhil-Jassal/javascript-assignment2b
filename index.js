// index.js

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { engine } from "express-handlebars";
import workoutRoutes from "./routes/workoutRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;

// Middleware for parsing form data
app.use(express.urlencoded({ extended: true }));

// Static folder for css, images, js etc
app.use(express.static("public"));

// Set Handlebars as the templating engine
app.engine("hbs", engine({ extname: ".hbs" }));
app.set("view engine", "hbs");
app.set("views", "./views");

// Use the workout routes for all URLs starting with /
app.use("/", workoutRoutes);

// Connect to MongoDB and start server
mongoose
  .connect(MONGOURL)
  .then(() => {
    console.log("Database connected successfully.");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
