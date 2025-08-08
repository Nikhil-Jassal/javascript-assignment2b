import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { engine } from "express-handlebars";
import workoutRoutes from "./routes/workoutRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static("public"));

// Handlebars setup with json helper for debugging (optional)
app.engine("hbs", engine({
  extname: ".hbs",
  helpers: {
    json: (context) => JSON.stringify(context, null, 2),
  },
}));
app.set("view engine", "hbs");
app.set("views", "./views");

// Routes
app.use("/", workoutRoutes);

// Connect to MongoDB and start the server
mongoose.connect(MONGOURL)
  .then(() => {
    console.log("Database connected successfully.");
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
